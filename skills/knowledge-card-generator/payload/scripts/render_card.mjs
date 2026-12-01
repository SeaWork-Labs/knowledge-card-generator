#!/usr/bin/env node
/**
 * 知识卡片渲染脚本（Knowledge Card Renderer）
 *
 * 用法:
 *   node render_card.mjs <input.html> [output.png]
 *
 * 依赖: Node.js + Playwright（含 Chromium）
 *   - 自动解析 playwright 模块（标准路径 + WorkBuddy 托管路径回退）
 *   - 自动定位已安装的 Chromium（Windows / macOS / Linux）
 *   - 若 playwright 版本与浏览器不匹配，回退扫描 ms-playwright 目录
 *   - 若完全无浏览器，提示: npx playwright install chromium
 *
 * 输出: 1080px 宽竖版长图，deviceScaleFactor=3（高清，适合微信分享）
 */
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const fs = require('fs');
const path = require('path');
const os = require('os');

function loadPlaywright() {
  const candidates = [
    'playwright',
    path.join(os.homedir(), '.workbuddy', 'binaries', 'node', 'workspace', 'node_modules', 'playwright'),
  ];
  for (const c of candidates) {
    try { return require(c); } catch (e) { /* try next */ }
  }
  return null;
}

function findChromium() {
  const roots = [
    path.join(os.homedir(), 'AppData', 'Local', 'ms-playwright'),
    path.join(os.homedir(), 'Library', 'Caches', 'ms-playwright'),
    path.join(os.homedir(), '.cache', 'ms-playwright'),
  ];
  let best = null, bestVer = -1;
  for (const root of roots) {
    if (!fs.existsSync(root)) continue;
    for (const d of fs.readdirSync(root)) {
      const m = /^chromium-(\d+)$/.exec(d);
      if (!m) continue;
      const ver = parseInt(m[1], 10);
      const exe = [
        path.join(root, d, 'chrome-win64', 'chrome.exe'),
        path.join(root, d, 'chrome-linux', 'chrome'),
        path.join(root, d, 'chrome-macos', 'Chrome for Testing.app', 'Contents', 'MacOS', 'Chrome for Testing'),
      ].find(x => fs.existsSync(x));
      if (exe && ver > bestVer) { best = exe; bestVer = ver; }
    }
  }
  return best;
}

(async () => {
  const input = process.argv[2];
  if (!input) {
    console.error('用法: node render_card.mjs <input.html> [output.png]');
    process.exit(1);
  }
  if (!fs.existsSync(input)) {
    console.error('找不到输入文件:', input);
    process.exit(1);
  }
  const html = fs.readFileSync(input, 'utf8');
  const out = process.argv[3] || path.join(path.dirname(input), path.basename(input, '.html') + '.png');

  const pw = loadPlaywright();
  if (!pw) {
    console.error('未找到 Playwright。请先安装：npm i playwright  或  npx playwright install chromium');
    process.exit(2);
  }
  const { chromium } = pw;

  let browser;
  try {
    browser = await chromium.launch();
  } catch (e) {
    const exe = findChromium();
    if (exe) {
      console.log('标准启动失败，回退到自动定位的 Chromium:', exe);
      browser = await chromium.launch({ executablePath: exe });
    } else {
      console.error('无法启动 Chromium。请运行：npx playwright install chromium');
      process.exit(3);
    }
  }

  const page = await browser.newPage({ viewport: { width: 1080, height: 2400 }, deviceScaleFactor: 3 });
  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  await page.screenshot({ path: out, fullPage: true });
  await browser.close();
  console.log('OK ->', out);
})().catch(e => { console.error('ERR:', e.message); process.exit(1); });
