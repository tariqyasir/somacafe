/* eslint-disable no-console */
// Copies browser assets that ship inside npm packages into public/, so the
// app serves them itself and never reaches out to a CDN:
//   - TinyMCE (self-hosted editor)      -> public/tinymce/
//   - Twemoji SVGs (emoji picker images) -> public/emoji/
// Runs on `npm install` (postinstall). Both targets are git-ignored.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const publicDir = path.join(root, 'public');

function packageDir(name) {
  return path.dirname(
    require.resolve(`${name}/package.json`, { paths: [root] })
  );
}

function copyTinymce() {
  const src = packageDir('tinymce');
  const dest = path.join(publicDir, 'tinymce');
  fs.rmSync(dest, { recursive: true, force: true });
  fs.cpSync(src, dest, { recursive: true });
  console.log(`copied TinyMCE to ${path.relative(root, dest)}`);
}

function copyTwemoji() {
  const src = packageDir('@twemoji/svg');
  const dest = path.join(publicDir, 'emoji');
  fs.rmSync(dest, { recursive: true, force: true });
  fs.mkdirSync(dest, { recursive: true });
  const svgs = fs.readdirSync(src).filter((f) => f.endsWith('.svg'));
  svgs.forEach((f) => fs.copyFileSync(path.join(src, f), path.join(dest, f)));
  fs.readdirSync(src)
    .filter((f) => /^LICENSE/i.test(f))
    .forEach((f) => fs.copyFileSync(path.join(src, f), path.join(dest, f)));
  console.log(`copied ${svgs.length} Twemoji SVGs to ${path.relative(root, dest)}`);
}

copyTinymce();
copyTwemoji();
