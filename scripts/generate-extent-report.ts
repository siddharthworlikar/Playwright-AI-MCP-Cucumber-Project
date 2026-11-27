import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

interface CucumberStep {
  keyword?: string;
  name?: string;
  result?: { status?: string; duration?: number; error_message?: string };
}

interface CucumberScenario {
  keyword?: string;
  name?: string;
  steps?: CucumberStep[];
}

interface CucumberFeature {
  name?: string;
  uri?: string;
  elements?: CucumberScenario[];
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    switch (character) {
      case '&':
        return '&amp;';
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '"':
        return '&quot;';
      default:
        return '&#39;';
    }
  });
}

const jsonPath = resolve(process.cwd(), 'reports', 'cucumber-report.json');
const htmlPath = resolve(process.cwd(), 'reports', 'extent-report.html');
if (!existsSync(jsonPath)) {
  throw new Error('Cucumber JSON report was not found at ' + jsonPath);
}

const parsedReport: unknown = JSON.parse(readFileSync(jsonPath, 'utf8'));
if (!Array.isArray(parsedReport)) {
  throw new Error('Cucumber JSON report has an unexpected format.');
}
const features = parsedReport as CucumberFeature[];
const scenarios = features.flatMap((feature) =>
  (feature.elements ?? []).map((scenario) => ({ feature, scenario }))
);
const passed = scenarios.filter(({ scenario }) =>
  (scenario.steps ?? []).every((step) => step.result?.status === 'passed')
).length;
const failed = scenarios.length - passed;
const rows = scenarios
  .map(({ feature, scenario }) => {
    const steps = (scenario.steps ?? [])
      .map((step) => {
        const status = step.result?.status ?? 'unknown';
        const detail = step.result?.error_message
          ? '<pre>' + escapeHtml(step.result.error_message) + '</pre>'
          : '';
        const label = (step.keyword ?? '') + (step.name ?? '');
        return (
          '<tr><td>' +
          escapeHtml(label) +
          '</td><td class="' +
          escapeHtml(status) +
          '">' +
          escapeHtml(status) +
          '</td><td>' +
          detail +
          '</td></tr>'
        );
      })
      .join('');
    const scenarioStatus = (scenario.steps ?? []).every((step) => step.result?.status === 'passed')
      ? 'passed'
      : 'failed';
    return (
      '<section><h2>' +
      escapeHtml(feature.name ?? 'Feature') +
      ' / ' +
      escapeHtml(scenario.name ?? 'Scenario') +
      ' <span class="' +
      scenarioStatus +
      '">' +
      scenarioStatus +
      '</span></h2><table><thead><tr><th>Step</th><th>Status</th><th>Details</th></tr></thead><tbody>' +
      steps +
      '</tbody></table><p class="source">' +
      escapeHtml(feature.uri ?? '') +
      '</p></section>'
    );
  })
  .join('');

const html =
  '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Extent Report - Scripted QA</title><style>body{font:15px Arial,sans-serif;background:#f3f5f8;color:#182230;margin:0;padding:32px}main{max-width:1100px;margin:auto}.summary,section{background:#fff;border-radius:8px;padding:20px;margin:16px 0;box-shadow:0 1px 5px #0001}h1{margin-top:0}.stats{display:flex;gap:12px}.stats b{padding:10px 16px;border-radius:6px;background:#eef2f6}.passed{color:#16803c}.failed{color:#b42318}table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:10px;border-bottom:1px solid #e5e7eb;vertical-align:top}pre{white-space:pre-wrap;color:#b42318}.source{color:#667085;font-size:12px}</style></head><body><main><div class="summary"><h1>Extent Report</h1><p>Scripted QA - Cucumber Test Suite</p><div class="stats"><b>Scenarios: ' +
  scenarios.length +
  '</b><b class="passed">Passed: ' +
  passed +
  '</b><b class="failed">Failed: ' +
  failed +
  '</b></div></div>' +
  (rows || '<section>No scenarios were reported.</section>') +
  '</main></body></html>';

writeFileSync(htmlPath, html, 'utf8');
console.log('Extent-style HTML report written to ' + htmlPath);
