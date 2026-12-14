const test = require('node:test');
const assert = require('node:assert/strict');
const { evaluateIssueContext, evaluateProjectPortfolio } = require('./complianceEngine');

test('Fully compliant MedTech ISO 13485 issue achieves 100 and SHIP verdict', () => {
  const issue = {
    key: 'MED-101',
    fields: {
      summary: 'Infusion pump alarm firmware v2.4 verification & hazard mitigation',
      description: 'Updated DHF risk matrix and completed IEC 62304 verification test suite.',
      status: { name: 'Ready for Release' },
      labels: ['iso13485', 'verification'],
      reporter: { accountId: 'qa-lead-1' },
      assignee: { accountId: 'dev-eng-2' },
      updated: '2026-12-13T10:00:00.000Z',
      issuelinks: [],
      subtasks: [
        { key: 'MED-102', fields: { status: { statusCategory: { key: 'done' } } } },
      ],
      comment: {
        comments: [
          { author: { accountId: 'qa-lead-1' }, body: 'QA sign-off approved after HIL test review.' },
        ],
      },
    },
  };
  const remoteLinks = [
    { object: { url: 'https://demo.atlassian.net/wiki/spaces/DHF/pages/12345' }, application: { type: 'com.atlassian.confluence' } },
  ];
  const res = evaluateIssueContext({
    issue,
    remoteLinks,
    profileId: 'iso13485',
    nowIso: '2026-12-14T00:00:00.000Z',
  });
  assert.equal(res.confidenceScore, 100);
  assert.equal(res.verdict, 'SHIP');
  assert.equal(res.gaps.length, 0);
});

test('Issue missing Confluence spec and having unresolved blocker is BLOCKED', () => {
  const issue = {
    key: 'FIN-42',
    fields: {
      summary: 'Hotfix ledger settlement rounding',
      description: 'Quick patch to rounding logic.',
      status: { name: 'In Progress' },
      labels: [],
      reporter: { accountId: 'dev-1' },
      assignee: { accountId: 'dev-1' },
      updated: '2026-11-01T00:00:00.000Z',
      issuelinks: [
        {
          type: { inward: 'is blocked by' },
          inwardIssue: {
            key: 'FIN-19',
            fields: { status: { statusCategory: { key: 'indeterminate' } } },
          },
        },
      ],
      subtasks: [
        { key: 'FIN-43', fields: { status: { statusCategory: { key: 'new' } } } },
      ],
      comment: { comments: [] },
    },
  };
  const res = evaluateIssueContext({
    issue,
    remoteLinks: [],
    profileId: 'soc2',
    nowIso: '2026-12-14T00:00:00.000Z',
  });
  assert.equal(res.verdict, 'BLOCK');
  assert.equal(res.hasCriticalFail, true);
  assert.equal(res.confidenceScore, 0);
  assert.ok(res.gaps.some((g) => g.includes('FIN-19')));
});

test('Project portfolio aggregates traceability coverage and worst-first risk queue', () => {
  const portfolio = evaluateProjectPortfolio({
    projectKey: 'MED',
    profileId: 'iso13485',
    nowIso: '2026-12-14T00:00:00.000Z',
    issuesWithLinks: [
      {
        issue: {
          key: 'MED-1',
          fields: {
            summary: 'Compliant hazard check',
            description: 'DHF risk verification complete',
            updated: '2026-12-13T00:00:00.000Z',
            assignee: { accountId: 'a1' },
            comment: { comments: [{ author: { accountId: 'qa1' }, body: 'Approved' }] },
          },
        },
        remoteLinks: [{ object: { url: 'https://x.atlassian.net/wiki/pages/1' } }],
      },
      {
        issue: {
          key: 'MED-2',
          fields: {
            summary: 'Missing spec & review',
            description: 'WIP',
            updated: '2026-12-13T00:00:00.000Z',
            assignee: { accountId: 'a1' },
          },
        },
        remoteLinks: [],
      },
    ],
  });
  assert.equal(portfolio.totalAudited, 2);
  assert.equal(portfolio.traceabilityCoveragePct, 50);
  assert.equal(portfolio.projectVerdict, 'BLOCK');
  assert.equal(portfolio.topRiskIssues[0].issueKey, 'MED-2');
});
