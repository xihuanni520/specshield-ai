/**
 * SpecShield AI — Deterministic Multi-Industry Compliance & Spec-Drift Engine
 * 100% Runs-on-Atlassian (zero external LLM billing, zero data egress).
 *
 * Evaluates live Jira + Confluence remote-link context across 3 regulated industry profiles:
 *   - iso13485 : MedTech / Healthcare Device Software (FDA 21 CFR 820 / IEC 62304)
 *   - soc2     : FinTech / Regulated Cloud Services (SOC 2 Type II / PCI-DSS)
 *   - iso26262 : Automotive / Safety-Critical Embedded Systems (ASIL Compliance)
 */

const PROFILES = {
  iso13485: {
    id: 'iso13485',
    name: 'MedTech (ISO 13485 / IEC 62304)',
    shipThreshold: 85,
    conditionalThreshold: 65,
    requiredKeywords: ['risk', 'hazard', 'verification', 'validation', 'dhf', 'sop', 'test'],
    requireConfluenceSpec: true,
    requireIndependentReviewer: true,
    maxStaleDays: 14,
  },
  soc2: {
    id: 'soc2',
    name: 'FinTech (SOC 2 Type II / PCI-DSS)',
    shipThreshold: 80,
    conditionalThreshold: 60,
    requiredKeywords: ['security', 'review', 'rollback', 'test', 'audit', 'change'],
    requireConfluenceSpec: true,
    requireIndependentReviewer: true,
    maxStaleDays: 21,
  },
  iso26262: {
    id: 'iso26262',
    name: 'Safety-Critical (ISO 26262 / ASIL)',
    shipThreshold: 90,
    conditionalThreshold: 70,
    requiredKeywords: ['asil', 'fmea', 'safety', 'hil', 'verification', 'trace'],
    requireConfluenceSpec: true,
    requireIndependentReviewer: true,
    maxStaleDays: 10,
  },
};

function getProfile(profileId) {
  const key = String(profileId || 'iso13485').toLowerCase().trim();
  return PROFILES[key] || PROFILES.iso13485;
}

function extractPlainText(adfOrString) {
  if (!adfOrString) return '';
  if (typeof adfOrString === 'string') return adfOrString;
  const parts = [];
  const walk = (node) => {
    if (!node || typeof node !== 'object') return;
    if (typeof node.text === 'string') parts.push(node.text);
    if (Array.isArray(node.content)) node.content.forEach(walk);
  };
  walk(adfOrString);
  return parts.join(' ');
}

function daysBetween(isoA, isoB) {
  const tA = Date.parse(isoA);
  const tB = Date.parse(isoB);
  if (Number.isNaN(tA) || Number.isNaN(tB)) return 0;
  return Math.abs(tA - tB) / (1000 * 60 * 60 * 24);
}

/**
 * Evaluate a single Jira issue + remote links (Confluence specs) + comments.
 * Returns structured confidence score (0..100), gate verdict, check list, and remediation items.
 */
function evaluateIssueContext({ issue, remoteLinks = [], profileId = 'iso13485', nowIso = null }) {
  const profile = getProfile(profileId);
  const fields = (issue && issue.fields) || {};
  const key = (issue && issue.key) || 'UNKNOWN';
  const summary = fields.summary || '';
  const descriptionText = extractPlainText(fields.description);
  const commentsArr = (fields.comment && fields.comment.comments) || [];
  const commentsText = commentsArr.map((c) => extractPlainText(c.body)).join(' ');
  const fullText = `${summary} ${descriptionText} ${commentsText}`.toLowerCase();

  const labels = (fields.labels || []).map((l) => String(l).toLowerCase());
  const issueLinks = fields.issuelinks || [];
  const subtasks = fields.subtasks || [];
  const statusName = (fields.status && fields.status.name) || 'Unknown';
  const reporterId = fields.reporter && (fields.reporter.accountId || fields.reporter.displayName);
  const assigneeId = fields.assignee && (fields.assignee.accountId || fields.assignee.displayName);
  const updatedIso = fields.updated || nowIso || new Date().toISOString();
  const refNowIso = nowIso || new Date().toISOString();

  const checks = [];
  const gaps = [];

  // Gate 1 (25 pts): Linked Confluence / External Specification Traceability
  const confluenceLinks = (remoteLinks || []).filter((rl) => {
    const url = String((rl.object && rl.object.url) || '').toLowerCase();
    const app = String((rl.application && rl.application.type) || '').toLowerCase();
    return url.includes('wiki') || url.includes('confluence') || app.includes('confluence') || url.includes('spec') || url.includes('doc');
  });
  const hasSpecLink = confluenceLinks.length > 0 || /https?:\/\/\S+(confluence|wiki|spec|sop)/i.test(fullText);
  checks.push({
    id: 'SPEC_TRACEABILITY',
    title: 'Linked Regulatory / Technical Specification',
    weight: 25,
    passed: hasSpecLink,
    severity: 'CRITICAL',
    detail: hasSpecLink
      ? `Found ${Math.max(1, confluenceLinks.length)} linked specification/Confluence reference(s).`
      : 'No linked Confluence SOP, requirement spec, or design control document detected.',
  });
  if (!hasSpecLink) {
    gaps.push('Link the governing Confluence SOP / Design Specification before approving release.');
  }

  // Gate 2 (20 pts): Zero Unresolved Blocking Dependencies (locale-agnostic: EN + ZH + type.name)
  const unresolvedBlockers = issueLinks.filter((lk) => {
    const inwardType = String((lk.type && lk.type.inward) || '').toLowerCase();
    const linkName = String((lk.type && lk.type.name) || '').toLowerCase();
    const inwardIssue = lk.inwardIssue;
    if (!inwardIssue) return false;
    const isBlockerType = /block|阻塞|阻断/.test(inwardType) || /block|阻塞|阻断/.test(linkName);
    if (!isBlockerType) return false;
    const cat = String((inwardIssue.fields && inwardIssue.fields.status && inwardIssue.fields.status.statusCategory && inwardIssue.fields.status.statusCategory.key) || '').toLowerCase();
    return cat !== 'done';
  });
  const noBlockers = unresolvedBlockers.length === 0;
  checks.push({
    id: 'ZERO_BLOCKERS',
    title: 'Zero Unresolved Blocker Chain',
    weight: 20,
    passed: noBlockers,
    severity: 'CRITICAL',
    detail: noBlockers
      ? 'No open blocking issues in upstream dependency graph.'
      : `Blocked by ${unresolvedBlockers.length} unresolved issue(s): ${unresolvedBlockers.map((b) => b.inwardIssue.key).join(', ')}.`,
  });
  if (!noBlockers) {
    gaps.push(`Resolve upstream blocker(s): ${unresolvedBlockers.map((b) => b.inwardIssue.key).join(', ')}.`);
  }

  // Gate 3 (20 pts): Verification & Risk/Compliance Evidence Coverage
  const matchedKeywords = profile.requiredKeywords.filter((kw) => fullText.includes(kw) || labels.some((lb) => lb.includes(kw)));
  const doneSubtasks = subtasks.filter((st) => {
    const cat = String((st.fields && st.fields.status && st.fields.status.statusCategory && st.fields.status.statusCategory.key) || '').toLowerCase();
    return cat === 'done';
  });
  const hasVerificationEvidence = matchedKeywords.length >= 2 || (matchedKeywords.length >= 1 && doneSubtasks.length > 0);
  checks.push({
    id: 'VERIFICATION_EVIDENCE',
    title: 'Verification, Test & Risk Mitigation Evidence',
    weight: 20,
    passed: hasVerificationEvidence,
    severity: 'HIGH',
    detail: hasVerificationEvidence
      ? `Detected ${matchedKeywords.length} compliance evidence signals (${matchedKeywords.slice(0, 4).join(', ')}) and ${doneSubtasks.length}/${subtasks.length} completed subtasks.`
      : `Insufficient compliance evidence (matched: ${matchedKeywords.join(', ') || 'none'}). Required signals for ${profile.name}.`,
  });
  if (!hasVerificationEvidence) {
    gaps.push(`Attach concrete verification/test evidence and risk mitigation notes matching ${profile.name}.`);
  }

  // Gate 4 (20 pts): Separation of Duties (Independent Reviewer / QA Sign-Off)
  const commentAuthors = new Set(
    commentsArr
      .map((c) => c.author && (c.author.accountId || c.author.displayName))
      .filter(Boolean)
  );
  const independentCommenters = [...commentAuthors].filter((a) => a && a !== assigneeId);
  const distinctReporterAssignee = Boolean(reporterId && assigneeId && reporterId !== assigneeId);
  const hasIndependentReview = independentCommenters.length > 0 || (distinctReporterAssignee && /approv|sign.?off|verified|lgtm|qa pass/i.test(fullText));
  checks.push({
    id: 'SEPARATION_OF_DUTIES',
    title: 'Separation of Duties (Independent QA/Peer Review)',
    weight: 20,
    passed: hasIndependentReview,
    severity: 'HIGH',
    detail: hasIndependentReview
      ? `Independent reviewer activity confirmed (${independentCommenters.length} non-assignee participant(s)).`
      : 'No independent reviewer comment or QA sign-off distinct from the assignee detected.',
  });
  if (!hasIndependentReview) {
    gaps.push('Obtain documented review/sign-off from an independent reviewer (distinct from assignee).');
  }

  // Gate 5 (15 pts): Spec & Context Freshness (Anti-Drift Check)
  const ageDays = daysBetween(updatedIso, refNowIso);
  const openSubtasks = subtasks.length - doneSubtasks.length;
  const freshAndAligned = ageDays <= profile.maxStaleDays && openSubtasks === 0;
  checks.push({
    id: 'SPEC_FRESHNESS',
    title: 'Context Freshness & Subtask Closure (Anti-Drift)',
    weight: 15,
    passed: freshAndAligned,
    severity: 'MEDIUM',
    detail: freshAndAligned
      ? `Updated ${ageDays.toFixed(1)}d ago (within ${profile.maxStaleDays}d SLA) with 0 open subtasks.`
      : `Drift risk: last updated ${ageDays.toFixed(1)}d ago (SLA ${profile.maxStaleDays}d), ${openSubtasks} open subtask(s) remaining.`,
  });
  if (!freshAndAligned) {
    gaps.push(`Close ${openSubtasks} remaining subtask(s) and re-confirm alignment against latest specification (updated ${ageDays.toFixed(1)}d ago).`);
  }

  const score = checks.reduce((acc, ch) => acc + (ch.passed ? ch.weight : 0), 0);
  const hasCriticalFail = checks.some((ch) => ch.severity === 'CRITICAL' && !ch.passed);

  let verdict = 'BLOCK';
  if (score >= profile.shipThreshold && !hasCriticalFail) {
    verdict = 'SHIP';
  } else if (score >= profile.conditionalThreshold && !hasCriticalFail) {
    verdict = 'CONDITIONAL';
  }

  return {
    issueKey: key,
    summary,
    status: statusName,
    profile: profile.id,
    profileName: profile.name,
    confidenceScore: score,
    verdict,
    hasCriticalFail,
    passedCount: checks.filter((c) => c.passed).length,
    totalChecks: checks.length,
    checks,
    gaps,
    driftMetrics: {
      daysSinceUpdate: Number(ageDays.toFixed(1)),
      slaMaxDays: profile.maxStaleDays,
      linkedSpecsCount: confluenceLinks.length,
      openSubtasks,
      unresolvedBlockers: unresolvedBlockers.length,
    },
    auditedAt: refNowIso,
  };
}

/**
 * Aggregate project-level release confidence & compliance traceability report.
 */
function evaluateProjectPortfolio({ projectKey, issuesWithLinks = [], profileId = 'iso13485', nowIso = null }) {
  const profile = getProfile(profileId);
  const results = issuesWithLinks.map(({ issue, remoteLinks }) =>
    evaluateIssueContext({ issue, remoteLinks, profileId: profile.id, nowIso })
  );

  const total = results.length;
  const avgScore = total ? Math.round(results.reduce((s, r) => s + r.confidenceScore, 0) / total) : 100;
  const shipCount = results.filter((r) => r.verdict === 'SHIP').length;
  const condCount = results.filter((r) => r.verdict === 'CONDITIONAL').length;
  const blockCount = results.filter((r) => r.verdict === 'BLOCK').length;
  const specCovered = results.filter((r) => r.checks.find((c) => c.id === 'SPEC_TRACEABILITY' && c.passed)).length;

  const projectVerdict =
    blockCount > 0 ? 'BLOCK' : (avgScore >= profile.shipThreshold ? 'SHIP' : 'CONDITIONAL');

  const topRiskIssues = [...results]
    .sort((a, b) => a.confidenceScore - b.confidenceScore)
    .slice(0, 8)
    .map((r) => ({
      issueKey: r.issueKey,
      summary: r.summary,
      confidenceScore: r.confidenceScore,
      verdict: r.verdict,
      topGap: r.gaps[0] || 'Ready to ship',
    }));

  return {
    projectKey,
    profile: profile.id,
    profileName: profile.name,
    projectVerdict,
    averageConfidence: avgScore,
    totalAudited: total,
    breakdown: { ship: shipCount, conditional: condCount, block: blockCount },
    traceabilityCoveragePct: total ? Math.round((100 * specCovered) / total) : 100,
    topRiskIssues,
    issues: results,
    auditedAt: nowIso || new Date().toISOString(),
  };
}

module.exports = {
  PROFILES,
  getProfile,
  extractPlainText,
  evaluateIssueContext,
  evaluateProjectPortfolio,
};
