const { spawn } = require('child_process');
const path = require('path');

const isWin = process.platform === 'win32';
const npmCmd = isWin ? 'npm.cmd' : 'npm';

function runService(name, cwd, args) {
  const proc = spawn(npmCmd, args, {
    cwd: path.join(__dirname, cwd),
    stdio: 'inherit',
    shell: isWin,
  });

  proc.on('exit', (code) => {
    if (code !== null && code !== 0) {
      console.error(`[${name}] exited with code ${code}`);
    }
  });

  return proc;
}

console.log('Starting Smilix Dental Backend (port 5000) & Frontend (port 5173)...');
const backend = runService('backend', 'backend', ['start']);
const frontend = runService('frontend', 'frontend', ['run', 'dev']);

function shutdown() {
  backend.kill();
  frontend.kill();
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
