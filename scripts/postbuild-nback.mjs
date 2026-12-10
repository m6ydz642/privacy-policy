import fs from 'node:fs';
import path from 'node:path';

const build = path.resolve('build');

/** GitHub Pages는 /path/ 요청에 index.html 이 필요해 flat html 을 폴더로 옮깁니다. */
const moves = [
  ['nback.html', 'nback/index.html'],
  ['nback/en.html', 'nback/en/index.html'],
  ['nback/intro.html', 'nback/intro/index.html'],
  ['nback/intro/en.html', 'nback/intro/en/index.html'],
];

for (const [from, to] of moves) {
  const src = path.join(build, from);
  const dest = path.join(build, to);
  if (!fs.existsSync(src)) {
    console.error(`postbuild: missing ${from}`);
    process.exit(1);
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.renameSync(src, dest);
  console.log(`postbuild: ${from} → ${to}`);
}