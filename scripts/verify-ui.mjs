import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const base = 'http://127.0.0.1:5175';
const executablePath = process.env.BROWSER_PATH || [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
].find(existsSync);
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', '--host', '127.0.0.1', '--port', '5175', '--strictPort'], { windowsHide: true, stdio: 'pipe', env: { ...process.env, VITE_CONTACT_ENDPOINT: '' } });
let serverOutput = '';
server.stdout.on('data', data => { serverOutput += data; });
server.stderr.on('data', data => { serverOutput += data; });
let browser;
const errors = [];
const failedAssets = [];
const checks = [];
const ok = name => { checks.push(name); console.log('PASS ' + name); };
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function reveal(page) {
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; });
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 650) {
    await page.evaluate(y => window.scrollTo(0, y), y);
    await page.waitForTimeout(120);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(900);
}

async function fillForm(page) {
  await page.locator('input[name="name"]').fill('UI Verification');
  await page.locator('input[name="email"]').fill('qa@example.com');
  await page.locator('input[name="company"]').fill('Local preview');
  await page.locator('textarea[name="message"]').fill('Local UI verification only; this message must not be sent.');
}

async function verifyLocalForm(page, label) {
  let posts = 0;
  const listener = request => { if (request.method() === 'POST') posts++; };
  page.on('request', listener);
  assert.equal(await page.locator('form').evaluate(form => form.checkValidity()), false);
  await fillForm(page);
  assert.equal(await page.locator('form').evaluate(form => form.checkValidity()), true);
  await page.locator('form button[type="submit"]').click();
  await page.getByRole('alert').waitFor({ state: 'visible' });
  assert.match(await page.getByRole('alert').innerText(), /not configured/);
  assert.equal(await page.locator('input[name="email"]').inputValue(), 'qa@example.com');
  assert.equal(posts, 0);
  page.off('request', listener);
  ok(label + ': validation, honest local status, values retained, no POST');
}

try {
  for (let i = 0; i < 100; i++) {
    try { if ((await fetch(base)).ok) break; } catch {}
    if (server.exitCode !== null) throw new Error(serverOutput);
    if (i === 99) throw new Error('Vite did not start: ' + serverOutput);
    await sleep(200);
  }
  browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });
  await fs.mkdir('artifacts', { recursive: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => { if (response.status() >= 400 && response.url().startsWith(base)) failedAssets.push(response.status() + ' ' + response.url()); });

  await page.goto(base);
  await page.getByRole('heading', { level: 1, name: 'Intelligent Automation for the Modern Enterprise' }).waitFor();
  await reveal(page);
  assert.equal(await page.locator('canvas').count(), 1);
  assert.equal(await page.locator('canvas').evaluate(c => c.width > 0 && c.height > 0), true);
  assert.equal(await page.locator('header img').evaluate(img => img.complete && img.naturalWidth > 0), true);
  assert.equal(await page.locator('footer img').evaluate(img => img.complete && img.naturalWidth > 0), true);
  const colors = await page.locator('section').first().evaluate(e => ({ background: getComputedStyle(e).backgroundColor, font: getComputedStyle(document.querySelector('h1')).fontFamily }));
  assert.match(colors.background, /10, 22, 40/);
  assert.match(colors.font, /DM Sans/);
  await page.screenshot({ path: 'artifacts/home-desktop.png', fullPage: true });
  ok('Home: desktop content, canvas, logo assets, theme and fonts');
  await page.getByRole('alertdialog', { name: 'Cookie consent banner' }).waitFor();
  await page.getByRole('button', { name: 'Decline', exact: true }).click();
  await page.reload();
  await page.getByRole('heading', { level: 1 }).waitFor();
  assert.equal(await page.getByRole('alertdialog').count(), 0);
  ok('Cookie banner: decline dismisses and preference survives reload');
  await verifyLocalForm(page, 'Home form');

  await page.locator('header').getByRole('link', { name: 'Solutions', exact: true }).click();
  await page.getByRole('heading', { level: 1, name: 'Enterprise AI built for real operations' }).waitFor();
  await reveal(page);
  assert.equal(await page.getByRole('heading', { level: 2 }).count(), 4);
  await page.screenshot({ path: 'artifacts/solutions-desktop.png', fullPage: true });
  ok('Solutions: client navigation, all three solutions and CTA');

  await page.locator('header').getByRole('link', { name: 'Request a Demo' }).click();
  await page.getByRole('heading', { level: 1, name: "Let's talk about your automation goals" }).waitFor();
  await reveal(page);
  await page.screenshot({ path: 'artifacts/contact-desktop.png', fullPage: true });
  await verifyLocalForm(page, 'Contact form');

  await page.locator('header').getByRole('link', { name: 'How It Works' }).click();
  await page.waitForURL('**/#how-it-works');
  await page.waitForTimeout(700);
  assert.ok(await page.locator('#how-it-works').evaluate(e => Math.abs(e.getBoundingClientRect().top) < 200));
  ok('Cross-page How It Works anchor');

  for (const route of ['/solutions', '/contact']) {
    await page.goto(base + route);
    await page.getByRole('heading', { level: 1 }).waitFor();
    ok('Direct route load ' + route);
  }
  await page.goto(base + '/missing-page');
  await page.getByRole('heading', { level: 1 }).waitFor();
  assert.match(await page.locator('body').innerText(), /404|not found/i);
  ok('Unknown route renders 404');

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  mobile.on('pageerror', error => errors.push(error.message));
  for (const route of ['/', '/solutions', '/contact']) {
    await mobile.goto(base + route);
    await mobile.getByRole('heading', { level: 1 }).waitFor();
    await reveal(mobile);
    assert.ok(await mobile.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'Mobile overflow on ' + route);
    await mobile.screenshot({ path: 'artifacts/' + (route === '/' ? 'home' : route.slice(1)) + '-mobile.png', fullPage: true });
  }
  await mobile.goto(base);
  await mobile.getByRole('button', { name: 'Accept', exact: true }).click();
  await mobile.getByRole('button', { name: 'Open menu' }).click();
  await mobile.locator('header').getByRole('link', { name: 'Solutions', exact: true }).click();
  await mobile.getByRole('heading', { level: 1, name: 'Enterprise AI built for real operations' }).waitFor();
  await mobile.getByRole('button', { name: 'Open menu' }).waitFor();
  ok('Mobile: all routes without overflow; menu opens, navigates and closes');
  assert.deepEqual(errors, [], 'Browser errors');
  assert.deepEqual(failedAssets, [], 'Missing local assets');
  ok('No browser errors or failed local assets');
  await fs.writeFile('artifacts/verification.json', JSON.stringify({ checks, errors, failedAssets }, null, 2));
  console.log('Verified ' + checks.length + ' checks. Screenshots: artifacts/');
} finally {
  await browser?.close();
  server.kill();
}
