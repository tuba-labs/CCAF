(function (root) {
  'use strict';

  function shuffled(items, random) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function selectQuestions(pool, domains, count, randomize, random = Math.random) {
    if (!Number.isInteger(count) || count < 1 || count > pool.length) return [];
    const candidates = randomize ? shuffled(pool, random) : pool;
    const groups = domains.map(domain => ({
      weight: domain.weight,
      questions: candidates.filter(question => question.domain === domain.id),
      selected: 0
    })).filter(group => group.questions.length > 0);
    const totalWeight = groups.reduce((sum, group) => sum + group.weight, 0);
    const picked = new Set();
    // Pick from the domain furthest below its target while it has questions left.
    for (let i = 0; i < count; i++) {
      let best = null;
      let largestDeficit = -Infinity;
      for (const group of groups) {
        if (group.selected === group.questions.length) continue;
        const deficit = count * group.weight / totalWeight - group.selected;
        if (deficit <= largestDeficit) continue;
        largestDeficit = deficit;
        best = group;
      }
      if (!best) return [];
      picked.add(best.questions[best.selected++].id);
    }
    return candidates.filter(question => picked.has(question.id)).map(question => question.id);
  }

  function cleanAnswer(question, answer) {
    if (!Array.isArray(answer)) return [];
    const choices = [...new Set(answer)].filter(choice =>
      Number.isInteger(choice) && choice >= 0 && choice < question.options.length);
    return choices.slice(0, question.correct.length).sort((a, b) => a - b);
  }

  function outcome(question, answer) {
    if (!answer?.length) return 'unanswered';
    return answer.length === question.correct.length && question.correct.every(choice => answer.includes(choice))
      ? 'correct' : 'incorrect';
  }

  function score(questions, answers, answeredOnly = false) {
    const total = { correct: 0, incorrect: 0, unanswered: 0, total: 0 };
    const domains = {};
    const objectives = {};
    function tally(group, key, result) {
      const counts = group[key] ??= { correct: 0, incorrect: 0, unanswered: 0, total: 0 };
      counts[result]++;
      counts.total++;
    }
    for (const question of questions) {
      const result = outcome(question, answers[question.id]);
      if (answeredOnly && result === 'unanswered') continue;
      total[result]++;
      total.total++;
      tally(domains, question.domain, result);
      tally(objectives, question.objective, result);
    }
    return { ...total, domains, objectives };
  }

  function start(ids, minutes, practice, now = Date.now()) {
    return {
      version: 1, ids: [...ids], index: 0, startedAt: now,
      deadline: minutes ? now + minutes * 60_000 : null, endedAt: null,
      endReason: null, practice, answers: {}, flags: [], checked: []
    };
  }

  function restore(saved, byId) {
    if (saved?.version !== 1 || !Array.isArray(saved.ids) ||
        !Number.isSafeInteger(saved.startedAt) || saved.startedAt < 0) return null;
    const ids = [...new Set(saved.ids)].filter(id => byId.has(id));
    if (!ids.length) return null;
    const state = start(ids, 0, saved.practice === true, saved.startedAt);
    const formerIndex = Number.isInteger(saved.index) ? saved.index : 0;
    const currentIndex = ids.indexOf(saved.ids[formerIndex]);
    state.index = currentIndex < 0 ? Math.max(0, Math.min(ids.length - 1, formerIndex)) : currentIndex;
    if (Number.isSafeInteger(saved.deadline) && saved.deadline > state.startedAt) state.deadline = saved.deadline;
    if (Number.isSafeInteger(saved.endedAt) && saved.endedAt >= state.startedAt) {
      state.endedAt = saved.endedAt;
      state.endReason = saved.endReason === 'expired' ? 'expired' : 'submitted';
    }
    for (const id of ids) {
      const answer = cleanAnswer(byId.get(id), saved.answers?.[id]);
      if (answer.length) state.answers[id] = answer;
    }
    state.flags = Array.isArray(saved.flags) ? ids.filter(id => saved.flags.includes(id)) : [];
    state.checked = state.practice && Array.isArray(saved.checked)
      ? ids.filter(id => saved.checked.includes(id) && state.answers[id]?.length === byId.get(id).correct.length) : [];
    return state;
  }

  function setAnswer(attempt, question, choices) {
    if (attempt.endedAt !== null) return;
    const answer = cleanAnswer(question, choices);
    if (answer.length) attempt.answers[question.id] = answer;
    else delete attempt.answers[question.id];
    attempt.checked = attempt.checked.filter(id => id !== question.id);
  }

  function remaining(attempt, now = Date.now()) {
    return attempt.deadline === null ? null : Math.max(0, Math.ceil((attempt.deadline - now) / 1000));
  }

  function finish(attempt, now = Date.now()) {
    if (attempt.endedAt !== null) return false;
    const expired = remaining(attempt, now) === 0;
    attempt.endedAt = expired ? attempt.deadline : Math.max(attempt.startedAt, now);
    attempt.endReason = expired ? 'expired' : 'submitted';
    return true;
  }

  const version = 1;
  function encodeResult(attempt) {
    if (attempt.endedAt === null) return '';
    const rows = attempt.ids.map(id => [
      id, (attempt.answers[id] || []).reduce((bits, choice) => bits | (1 << choice), 0),
      attempt.flags.includes(id) ? 1 : 0
    ]);
    return btoa(JSON.stringify([version, rows])).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
  }

  function decodeResult(token, byId) {
    if (!/^[A-Za-z0-9_-]{1,20000}$/.test(token)) return null;
    try {
      const [format, rows] = JSON.parse(atob(token.replaceAll('-', '+').replaceAll('_', '/')));
      if (format !== version || !Array.isArray(rows) || !rows.length || rows.length > byId.size) return null;
      const result = { ids: [], answers: {}, flags: [] };
      for (const row of rows) {
        if (!Array.isArray(row) || row.length !== 3) return null;
        const [id, bits, flag] = row;
        const question = byId.get(id);
        if (!question || result.ids.includes(id) || !Number.isInteger(bits) ||
            bits < 0 || bits >= 2 ** question.options.length || ![0, 1].includes(flag)) return null;
        const choices = question.options.map((_, i) => i).filter(i => bits & (1 << i));
        if (choices.length > question.correct.length) return null;
        result.ids.push(id);
        if (choices.length) result.answers[id] = choices;
        if (flag) result.flags.push(id);
      }
      return result;
    } catch { return null; }
  }

  const api = { selectQuestions, cleanAnswer, outcome, score, start, restore, setAnswer, remaining, finish, encodeResult, decodeResult };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.CCA_EXAM = api;
})(typeof globalThis === 'object' ? globalThis : this);
