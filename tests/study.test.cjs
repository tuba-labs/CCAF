'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');

test('every local page, script, stylesheet and static anchor resolves', () => {
  const pages = ['index.html', 'resources.html', 'practice-exam.html'];
  for (const file of pages) {
    const html = fs.readFileSync(path.join(root, file), 'utf8');
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
    assert.equal(new Set(ids).size, ids.length, file + ': duplicate IDs');
    for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      const value = match[1];
      if (/^https?:/.test(value) || value === '#') continue;
      const target = new URL(value, 'https://local.test/' + file);
      const targetFile = target.pathname.slice(1);
      assert.ok(fs.existsSync(path.join(root, targetFile)), file + ': missing ' + value);
      if (target.hash && targetFile.endsWith('.html')) {
        assert.ok(fs.readFileSync(path.join(root, targetFile), 'utf8').includes('id="' + target.hash.slice(1) + '"'), file + ': missing anchor ' + value);
      }
    }
  }
});

test('every controller ID exists and every translation key is provided in both languages', () => {
  for (const page of ['practice-exam']) {
    const html = fs.readFileSync(path.join(root, page + '.html'), 'utf8');
    const script = fs.readFileSync(path.join(root, page + '.js'), 'utf8');
    for (const match of script.matchAll(/\$\('([^']+)'\)/g)) assert.ok(html.includes('id="' + match[1] + '"'), match[1]);
    for (const language of ['en', 'nb']) {
      const context = siteContext({ language });
      for (const match of script.matchAll(/['"](exam[A-Z][a-zA-Z]+)['"]/g)) {
        assert.notEqual(context.CCA_SITE.t(match[1]), match[1], page + ': missing ' + match[1]);
      }
    }
  }
  for (const language of ['en', 'nb']) {
    const context = siteContext({ language });
    for (const file of ['index.html', 'resources.html', 'practice-exam.html']) {
      for (const match of fs.readFileSync(path.join(root, file), 'utf8').matchAll(/data-i18n(?:-placeholder|-label)?="([^"]+)"/g)) {
        assert.notEqual(context.CCA_SITE.t(match[1]), match[1], file + ': missing ' + match[1]);
      }
    }
  }
});

function siteContext(options = {}) {
  const listeners = {};
  const context = {
    window: null,
    navigator: { language: options.language || 'en-US' },
    document: { documentElement: { dataset: {} }, addEventListener: (name, fn) => { listeners[name] = fn; } },
    matchMedia: () => ({ matches: !!options.dark }),
    localStorage: {
      getItem: key => { if (options.blocked) throw new Error('Blocked'); return options.data?.[key] ?? null; },
      setItem: () => { if (options.blocked) throw new Error('Blocked'); }
    }
  };
  context.window = context;
  vm.runInNewContext(fs.readFileSync(path.join(root, 'site.js'), 'utf8'), context);
  return context;
}

test('Norwegian browser languages and system theme determine first-visit preferences', () => {
  for (const language of ['nb-NO', 'nn', 'no-NO']) {
    const context = siteContext({ language, dark: true });
    assert.equal(context.CCA_SITE.language, 'nb');
    assert.equal(context.document.documentElement.dataset.theme, 'dark');
  }
  assert.equal(siteContext({ language: 'de' }).CCA_SITE.language, 'en');
});

test('explicit preferences override browser and operating system defaults', () => {
  const context = siteContext({ language: 'nb-NO', dark: true, data: { 'cca:language': '"en"', 'cca:theme': '"light"' } });
  assert.equal(context.CCA_SITE.language, 'en');
  assert.equal(context.document.documentElement.dataset.theme, 'light');
});

test('blocked storage retains in-memory state and reports its limitation', () => {
  const context = siteContext({ blocked: true });
  context.CCA_SITE.storage.set('study', { currentId: 'd1-02' });
  assert.equal(context.CCA_SITE.storage.available, false);
  assert.equal(context.CCA_SITE.storage.get('study').currentId, 'd1-02');
});

test('malformed stored JSON falls back without declaring browser storage unavailable', () => {
  const context = siteContext({ data: { 'cca:study': '{broken json', 'cca:theme': 'not-json' } });
  assert.equal(context.CCA_SITE.storage.get('study', 'fallback'), 'fallback');
  assert.equal(context.CCA_SITE.storage.available, true);
});
