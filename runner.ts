import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, unlinkSync } from 'node:fs';
import { resolve } from 'node:path';

const projectRoot = __dirname;
const reportsDirectory = resolve(projectRoot, 'reports');
mkdirSync(reportsDirectory, { recursive: true });

const cucumberCli = resolve(projectRoot, 'node_modules', '@cucumber', 'cucumber', 'bin', 'cucumber.js');
const cucumberReport = resolve(reportsDirectory, 'cucumber-report.json');
if (existsSync(cucumberReport)) {
  unlinkSync(cucumberReport);
}

const cucumberResult = spawnSync(
  process.execPath,
  [cucumberCli, '--config', 'cucumber.js', ...process.argv.slice(2)],
  {
  cwd: projectRoot,
  stdio: 'inherit'
  }
);

if (cucumberResult.error) {
  throw cucumberResult.error;
}

if (existsSync(cucumberReport)) {
  const reportResult = spawnSync(
    process.execPath,
    ['-r', 'ts-node/register', 'scripts/generate-extent-report.ts'],
    { cwd: projectRoot, stdio: 'inherit' }
  );
  if (reportResult.error) {
    throw reportResult.error;
  }
  if (reportResult.status !== 0) {
    process.exitCode = reportResult.status ?? 1;
    process.exit();
  }
}

process.exitCode = cucumberResult.status ?? 1;
