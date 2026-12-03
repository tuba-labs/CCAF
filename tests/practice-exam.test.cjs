'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const bank = require('../practice-exam-data.js');
const core = require('../practice-exam-core.js');
const { domains, objectives, questions, scenarios, sources } = bank;
const byId = new Map(questions.map(question => [question.id, question]));

test('the exam bank covers the full blueprint and has stable IDs and unique source mappings', () => {
  assert.equal(questions.length, 130);
  assert.equal(byId.size, questions.length);
  assert.deepEqual(new Set(questions.map(q => q.objective)), new Set(Object.keys(objectives)));
  assert.equal(Object.keys(objectives).length, 30);
  assert.deepEqual(new Set(questions.map(q => q.scenario)), new Set(Object.keys(scenarios)));
  const certprep = questions.flatMap(q => q.certprep);
  assert.equal(certprep.length, 167);
  assert.equal(new Set(certprep).size, certprep.length);
  assert.equal(certprep.filter(id => /^OS-/.test(id)).length, 12);
  const paluch = questions.flatMap(q => q.paluch);
  assert.equal(paluch.length, 58);
  assert.equal(new Set(paluch).size, paluch.length);
  assert.ok(paluch.every(id => Number.isInteger(id) && id >= 1 && id <= 60));
  const prompts = new Set();
  for (const q of questions) {
    assert.match(q.id, new RegExp('^' + q.domain + '-[0-9]{2}$'));
    assert.equal(q.domain, Number(q.objective[0]));
    assert.ok(q.prompt.length > 50 && q.explanation.length > 50, q.id);
    const normalized = q.prompt.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    assert.ok(!prompts.has(normalized), q.id + ': duplicate prompt');
    prompts.add(normalized);
    assert.ok(q.options.length >= 4 && q.options.length <= 5);
    assert.equal(new Set(q.options).size, q.options.length, q.id);
    assert.ok(q.correct.length === 1 || q.correct.length === 2);
    assert.deepEqual(core.cleanAnswer(q, q.correct), q.correct, q.id);
    assert.ok(q.docs.length && q.docs.every(id => sources[id]?.url.startsWith('https://')), q.id);
  }
});

test('default selection follows the weights and can fill depleted domains without repeats', () => {
  const ids = core.selectQuestions(questions, domains, 60, false);
  assert.equal(new Set(ids).size, 60);
  const counts = domains.map(domain => ids.filter(id => byId.get(id).domain === domain.id).length);
  assert.deepEqual(counts, [16, 11, 12, 12, 9]);
  const depleted = questions.filter(q => q.domain !== 1 || q.id === '1-01');
  const selected = core.selectQuestions(depleted, domains, 60, true, () => 0.25);
  assert.equal(new Set(selected).size, 60);
  assert.ok(selected.every(id => id !== '1-02' && byId.has(id)));
  assert.deepEqual(core.selectQuestions(depleted, domains, depleted.length, false), depleted.map(q => q.id));
  assert.deepEqual(core.selectQuestions(depleted, domains, depleted.length + 1, true), []);
});

test('scoring accepts the full set in any order and counts partial and empty answers appropriately', () => {
  const selected = ['1-01', '1-05', '2-01'].map(id => byId.get(id));
  const answers = { '1-01': selected[0].correct, '1-05': [selected[1].correct[0]] };
  const final = core.score(selected, answers);
  assert.equal(final.correct, 1);
  assert.equal(final.incorrect, 1);
  assert.equal(final.unanswered, 1);
  assert.equal(final.total, 3);
  assert.equal(final.objectives['1.1'].total, 2);
  assert.equal(final.domains[2].unanswered, 1);
  assert.equal(core.score(selected, answers, true).total, 2);
  assert.equal(core.outcome(selected[1], [...selected[1].correct].reverse()), 'correct');
  assert.equal(core.outcome(selected[1], Array(2).fill(selected[1].correct[0])), 'incorrect');
});

test('restored answers and review marks survive reload and the timer uses an absolute deadline', () => {
  const attempt = core.start(['1-01', '1-05'], 1, true, 1000);
  attempt.flags = ['1-05'];
  attempt.index = 1;
  core.setAnswer(attempt, byId.get('1-05'), [3, 0]);
  attempt.checked.push('1-05');
  const restored = core.restore(JSON.parse(JSON.stringify(attempt)), byId);
  assert.deepEqual(restored, attempt);
  assert.equal(core.remaining(restored, 60_999), 1);
  assert.equal(core.remaining(restored, 61_000), 0);
  core.setAnswer(restored, byId.get('1-05'), [0]);
  assert.deepEqual(restored.checked, []);
  assert.ok(core.finish(restored, 61_500));
  assert.equal(restored.endReason, 'expired');
  assert.equal(restored.endedAt, 61_000);
  assert.ok(!core.finish(restored, 70_000));
});

test('shared results retain answer order and marks and reject unknown, duplicate, and invalid rows', () => {
  const attempt = core.start(['1-05', '2-02', '1-01'], 0, false, 1000);
  core.setAnswer(attempt, byId.get('1-05'), [3, 0]);
  attempt.flags.push('2-02');
  assert.equal(core.encodeResult(attempt), '');
  core.finish(attempt, 2000);
  assert.deepEqual(core.decodeResult(core.encodeResult(attempt), byId), {
    ids: attempt.ids, answers: attempt.answers, flags: attempt.flags
  });
  for (const rows of [[['missing', 1, 0]], [['1-01', 1, 0], ['1-01', 0, 0]], [['1-01', 15, 0]], [['1-01', 0, 4]]]) {
    const token = Buffer.from(JSON.stringify([1, rows])).toString('base64url');
    assert.equal(core.decodeResult(token, byId), null);
  }
  assert.equal(core.decodeResult('invalid!', byId), null);
});
