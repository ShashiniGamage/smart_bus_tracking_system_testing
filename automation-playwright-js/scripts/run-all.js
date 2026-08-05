const { spawnSync } = require('child_process');

const browsers = ['chromium', 'firefox'];
let exitCode = 0;

for (const b of browsers) {
  console.log(`\n================  ${b.toUpperCase()}  ================\n`);
  const r = spawnSync('npx', ['playwright', 'test', `--project=${b}`, ...process.argv.slice(2)], {
    stdio: 'inherit',
    shell: true,
    env: { ...process.env, REPORT_NAME: b },
  });
  if (r.status) exitCode = r.status;
}
process.exit(exitCode);
