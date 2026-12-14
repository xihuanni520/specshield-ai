import React, { useEffect, useState } from 'react';
import ForgeReconciler, {
  Button,
  DynamicTable,
  Heading,
  Inline,
  Lozenge,
  SectionMessage,
  Select,
  Spinner,
  Stack,
  Strong,
  Text,
} from '@forge/react';
import { invoke } from '@forge/bridge';

const VERDICT_APPEARANCE = {
  SHIP: 'success',
  CONDITIONAL: 'moved',
  BLOCK: 'removed',
};

const ProjectDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const loadPortfolio = async (profileOverride = null) => {
    setLoading(true);
    setError(null);
    try {
      const res = await invoke('getProjectPortfolio', profileOverride ? { profile: profileOverride } : {});
      setData(res);
    } catch (e) {
      setError(String(e && e.message ? e.message : e));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPortfolio();
  }, []);

  if (loading) {
    return (
      <Inline alignBlock="center" space="space.100">
        <Spinner size="large" />
        <Text>Scanning project traceability matrix & spec drift across recent issues...</Text>
      </Inline>
    );
  }

  if (error) {
    return (
      <SectionMessage appearance="error" title="Portfolio Audit Failed">
        <Text>{error}</Text>
      </SectionMessage>
    );
  }

  const { portfolio, profiles = [] } = data;
  const profileOptions = profiles.map((p) => ({ label: p.name, value: p.id }));

  const head = {
    cells: [
      { key: 'key', content: 'Issue Key' },
      { key: 'summary', content: 'Summary' },
      { key: 'score', content: 'Confidence' },
      { key: 'verdict', content: 'Gate Verdict' },
      { key: 'gap', content: 'Primary Release Gap' },
    ],
  };

  const rows = portfolio.topRiskIssues.map((item) => ({
    key: item.issueKey,
    cells: [
      { key: 'key', content: <Strong>{item.issueKey}</Strong> },
      { key: 'summary', content: item.summary },
      { key: 'score', content: `${item.confidenceScore}/100` },
      {
        key: 'verdict',
        content: (
          <Lozenge appearance={VERDICT_APPEARANCE[item.verdict] || 'default'} isBold>
            {item.verdict}
          </Lozenge>
        ),
      },
      { key: 'gap', content: item.topGap },
    ],
  }));

  return (
    <Stack space="space.250">
      <Inline spread="space-between" alignBlock="center">
        <Stack space="space.050">
          <Heading as="h2">SpecShield AI — Compliance & Release Confidence Hub</Heading>
          <Text>
            Project <Strong>{portfolio.projectKey}</Strong> · {portfolio.profileName} · Exposed natively to Jira, Rovo Agent & Atlassian MCP
          </Text>
        </Stack>
        <Button appearance="primary" onClick={() => loadPortfolio(portfolio.profile)}>
          Refresh Portfolio Audit
        </Button>
      </Inline>

      <Select
        label="Active Regulated Industry Profile"
        options={profileOptions}
        defaultValue={profileOptions.find((o) => o.value === portfolio.profile)}
        onChange={async (opt) => {
          const val = opt && opt.value ? opt.value : 'iso13485';
          await invoke('setProjectProfile', { profile: val });
          await loadPortfolio(val);
        }}
      />

      <SectionMessage
        appearance={portfolio.projectVerdict === 'SHIP' ? 'confirmation' : portfolio.projectVerdict === 'BLOCK' ? 'error' : 'warning'}
        title={`Release Gate: ${portfolio.projectVerdict} — Average Confidence ${portfolio.averageConfidence}/100`}
      >
        <Text>
          Audited {portfolio.totalAudited} recent issues | SHIP: {portfolio.breakdown.ship} | CONDITIONAL: {portfolio.breakdown.conditional} | BLOCK: {portfolio.breakdown.block} | Spec Traceability Coverage: {portfolio.traceabilityCoveragePct}%
        </Text>
      </SectionMessage>

      <Heading as="h3">Priority Risk & Spec-Drift Queue (Lowest Confidence First)</Heading>
      <DynamicTable head={head} rows={rows} emptyView={<Text>No Jira issues found in this project.</Text>} />
    </Stack>
  );
};

ForgeReconciler.render(<ProjectDashboard />);
