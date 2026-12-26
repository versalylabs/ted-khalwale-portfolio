import { execFileSync } from 'node:child_process';
import { mkdtempDisposableSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { build } from 'vite';

// Publish only Vite's output. The repository with the API stays on Vercel.
const site = 'https://tedkhalwale.github.io/';
const remote = 'https://github.com/TedKhalwale/tedkhalwale.github.io.git';
const dist = resolve('dist');
await build();
if (!readFileSync(join(dist, 'index.html'), 'utf8').includes(`rel="canonical" href="${site}"`)) {
  throw new Error('Unexpected canonical URL. Refusing to publish.');
}
writeFileSync(join(dist, '.nojekyll'), '');

const run = (cmd, args, options = {}) =>
  execFileSync(cmd, args, { encoding: 'utf8', ...options }).trim();
const env = {
  ...process.env,
  GH_TOKEN: run('gh', ['auth', 'token', '--user', 'TedKhalwale']),
  GIT_TERMINAL_PROMPT: '0',
};
if (run('gh', ['api', 'user', '--jq', '.login'], { env }) !== 'TedKhalwale') {
  throw new Error('Sign in to GitHub CLI as TedKhalwale first.');
}
const checkout = mkdtempDisposableSync(join(tmpdir(), 'ted-pages-'));
const repo = checkout.path;
process.once('exit', () => checkout.remove());
const git = (...args) => run('git', [
  '-c', 'credential.helper=', '-c', 'credential.helper=!gh auth git-credential',
  '-c', 'core.autocrlf=false', '-c', 'user.name=TedKhalwale',
  '-c', 'user.email=158460704+TedKhalwale@users.noreply.github.com',
  ...args,
], { cwd: dist, env });
git('clone', '--bare', '--depth=1', remote, repo);
const pages = (...args) => git(`--git-dir=${repo}`, `--work-tree=${dist}`, ...args);
pages('add', '--all', '--force', '--', '.');
if (pages('diff', '--cached', '--name-only')) {
  pages('commit', '-m', 'Publish portfolio to GitHub Pages');
  pages('push', 'origin', 'HEAD:refs/heads/main');
  console.log(`Published ${pages('rev-parse', '--short', 'HEAD')} to ${site}`);
} else {
  console.log('Pages already has the current build.');
}
