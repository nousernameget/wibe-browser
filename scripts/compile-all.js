const { spawnSync } = require('child_process');

const mode = process.argv[2] || 'all';
const availableModes = new Set(['all', 'offline', 'online']);

if (!availableModes.has(mode)) {
  console.error(`Unknown mode: ${mode}. Use one of: all | offline | online`);
  process.exit(1);
}

function run(command, args) {
  const result = spawnSync(command, args, {
    stdio: 'inherit',
    shell: process.platform === 'win32'
  });

  if (result.status !== 0) {
    process.exit(result.status || 1);
  }
}

console.log(`Wibe compile mode: ${mode}`);
run('npm', ['run', 'check']);

if (mode === 'offline' || mode === 'all') {
  run('npm', ['run', 'build:win-offline']);
}

if (mode === 'online' || mode === 'all') {
  run('npm', ['run', 'build:win-online']);
}

console.log('Compile finished successfully.');
