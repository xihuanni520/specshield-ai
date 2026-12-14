import React, { useEffect, useState } from 'react';
import ForgeReconciler, {
  Badge,
  Box,
  Button,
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

const App = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [busyMsg, setBusyMsg] = useState('');

  const loadAudit = async (profileOverride = null) => {
    setLoading(true);
    setError(null);
    try {
      const res = await invoke('getIssueAudit', profileOverride ? { profile: profileOverride } : {});
      setData(res);
    } catch (e) {
      setError(String(e && e.message ? e.message : e));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAudit();
  }, []);

  const handleProfileChange = async (option) => {
    const val = option && option.value ? option.value : 'iso13485';
    setBusyMsg('Switching compliance rule pack...');
    await invoke('setProjectProfile', { profile: val });
    await loadAudit(val);
    setBusyMsg('');
  };

  const handleCreateRemediation = async () => {
    if (!data || !data.audit || !data.audit.gaps.length) return;
    setBusyMsg('Creating linked compliance remediation task...');
    try {
      const res = await invoke('createRemediation', {
        issueKey: data.audit.issueKey,
        gapSummary: data.audit.gaps[0],
        profileName: data.audit.profileName,
      });
      setBusyMsg(`Created linked remediation task: ${res.createdKey}`);
      await loadAudit(data.audit.profile);
    } catch (e) {
      setBusyMsg(`Failed: ${e.message || e}`);
    }
  };

  const handleAttest = async () => {
    if (!data || !data.audit) return;
    setBusyMsg('Recording immutable compliance attestation...');
    const res = await invoke('logAttestation', {
      issueKey: data.audit.issueKey,
      score: data.audit.confidenceScore,
      verdict: data.audit.verdict,
      note: `Verified under ${data.audit.profileName} (${data.audit.passedCount}/${data.audit.totalChecks} gates)`,
    });
    setData({ ...data, attestations: res.attestations });
    setBusyMsg('Audit attestation recorded in Forge KVS.');
  };

  if (loading) {
    return (
      <Inline alignBlock="center" space="space.100">
        <Spinner size="medium" />
        <Text>Auditing issue compliance & specification context...</Text>
      </Inline>
    );
  }

  if (error) {
    return (
      <SectionMessage appearance="error" title="SpecShield Audit Error">
        <Text>{error}</Text>
      </SectionMessage>
    );
  }

  const { audit, profiles = [], attestations = [] } = data;
  const profileOptions = profiles.map((p) => ({ label: p.name, value: p.id }));

  return (
    <Stack space="space.200">
      <Inline spread="space-between" alignBlock="center">
        <Inline space="space.100" alignBlock="center">
          <Heading as="h3">Release Confidence: {audit.confidenceScore}/100</Heading>
          <Lozenge appearance={VERDICT_APPEARANCE[audit.verdict] || 'default'} isBold>
            {audit.verdict}
          </Lozenge>
          <Badge appearance="primary">{`${audit.passedCount}/${audit.totalChecks} Gates`}</Badge>
        </Inline>
        <Button appearance="subtle" onClick={() => loadAudit(audit.profile)}>
          Re-Scan
        </Button>
      </Inline>

      <Select
        label="Industry Compliance Rule Pack"
        options={profileOptions}
        defaultValue={profileOptions.find((o) => o.value === audit.profile)}
        onChange={handleProfileChange}
      />

      <Stack space="space.100">
        {audit.checks.map((ch) => (
          <Box key={ch.id} padding="space.100">
            <Inline spread="space-between" alignBlock="center">
              <Text>
                <Strong>{ch.title}</Strong> ({ch.weight} pts)
              </Text>
              <Lozenge appearance={ch.passed ? 'success' : ch.severity === 'CRITICAL' ? 'removed' : 'moved'}>
                {ch.passed ? 'PASS' : ch.severity}
              </Lozenge>
            </Inline>
            <Text>{ch.detail}</Text>
          </Box>
        ))}
      </Stack>

      {audit.gaps.length > 0 && (
        <SectionMessage appearance="warning" title="Actionable Gaps Before Shipping">
          <Stack space="space.050">
            {audit.gaps.map((g, idx) => (
              <Text key={idx}>{`${idx + 1}. ${g}`}</Text>
            ))}
          </Stack>
        </SectionMessage>
      )}

      <Inline space="space.100">
        {audit.gaps.length > 0 && (
          <Button appearance="primary" onClick={handleCreateRemediation}>
            Create Remediation Task
          </Button>
        )}
        <Button appearance="default" onClick={handleAttest}>
          Record Audit Attestation
        </Button>
      </Inline>

      {busyMsg ? <Text>{busyMsg}</Text> : null}

      {attestations.length > 0 && (
        <Text>
          <Strong>Latest Attestation:</Strong> {attestations[0].at} — {attestations[0].verdict} ({attestations[0].score}/100)
        </Text>
      )}
    </Stack>
  );
};

ForgeReconciler.render(<App />);
