(function () {
  'use strict';
  const { t, storage } = window.CCA_SITE;
  const { domains, questions, objectives, scenarios, sources: docs } = window.CCA_EXAM_BANK;
  const core = window.CCA_EXAM;
  const byId = new Map(questions.map(question => [question.id, question]));
  const domainById = new Map(domains.map(domain => [domain.id, domain]));
  const $ = id => document.getElementById(id);
  const domainInputs = new Map();
  const attemptKey = 'practice-exam';
  const progressKey = 'practice-exam-progress';
  const optionLetters = 'ABCDE';
  let attempt = core.restore(storage.get(attemptKey), byId);
  let progress = loadProgress();
  let sharedResult = null;
  let view = 'setup';
  let mapButtons = [];
  let visibleChoices = [];
  let pool = [];

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function externalLink(label, url) {
    const link = element('a', label + ' ↗');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  }

  function loadProgress() {
    const saved = storage.get(progressKey);
    return new Set(Array.isArray(saved) ? saved.filter(id => byId.has(id)) : []);
  }

  function saveAttempt() {
    storage.set(attemptKey, attempt);
    $('exam-storage').hidden = storage.available;
  }

  function recordGrade(question) {
    const result = core.outcome(question, attempt.answers[question.id]);
    if (result === 'correct') progress.add(question.id);
    if (result === 'incorrect') progress.delete(question.id);
  }

  function saveProgress() {
    storage.set(progressKey, [...progress]);
  }

  function showView(next, heading) {
    view = next;
    $('exam-hero').hidden = next !== 'setup';
    for (const section of ['setup', 'attempt', 'results']) $('exam-' + section).hidden = section !== next;
    if (heading) $(heading).focus();
  }

  function setupDomains() {
    const requested = Number(new URLSearchParams(location.search).get('domain'));
    const narrowed = domainById.has(requested);
    for (const domain of domains) {
      const label = element('label', undefined, 'exam-domain');
      const input = element('input');
      input.type = 'checkbox';
      input.checked = !narrowed || requested === domain.id;
      input.addEventListener('change', updatePool);
      const name = element('span');
      const count = element('span', undefined, 'small exam-muted');
      domainInputs.set(domain.id, { input, name, count });
      label.append(input, name, count);
      $('exam-domains').append(label);
    }
    $('skip-correct').checked = storage.get('practice-exam-skip-correct') === true;
  }

  function updatePool() {
    const eligible = $('skip-correct').checked ? questions.filter(question => !progress.has(question.id)) : questions;
    pool = eligible.filter(question => domainInputs.get(question.domain).input.checked);
    for (const domain of domains) {
      const { name, count } = domainInputs.get(domain.id);
      name.textContent = domainName(domain.id);
      count.textContent = t('examDomainCount', {
        count: eligible.filter(question => question.domain === domain.id).length, weight: domain.weight
      });
    }
    $('exam-pool').textContent = pool.length ? t('examPool', { count: pool.length }) : t('examEmptyPool');
    const count = $('exam-count');
    count.max = Math.max(1, pool.length);
    if (pool.length && Number(count.value) > pool.length) count.value = pool.length;
    $('start-exam').disabled = $('exam-all').disabled = !pool.length;
  }

  function modeHelp() {
    $('mode-help').textContent = t($('exam-mode').value === 'practice' ? 'examStudyHelp' : 'examModeHelp');
  }

  function renderSetup(focus = false) {
    updatePool();
    modeHelp();
    $('saved-attempt').hidden = !attempt;
    if (attempt) {
      const ended = attempt.endedAt !== null;
      $('saved-attempt-summary').textContent = t(ended ? 'examSavedResult' : 'examSavedAttempt', {
        count: attempt.ids.length,
        answered: Object.keys(attempt.answers).length
      });
      $('resume-attempt').textContent = t(ended ? 'examViewResult' : 'examResume');
    }
    showView('setup', focus ? 'setup-title' : null);
  }

  function startAttempt() {
    const form = $('exam-form');
    if (!form.reportValidity() || !pool.length) return;
    const ids = core.selectQuestions(pool, domains, $('exam-count').valueAsNumber, $('exam-random').checked);
    if (!ids.length) return;
    attempt = core.start(ids, $('exam-minutes').valueAsNumber, $('exam-mode').value === 'practice');
    sharedResult = null;
    saveAttempt();
    openAttempt(true);
  }

  function domainName(id) {
    const domain = domainById.get(id);
    return domain.short[window.CCA_SITE.language];
  }

  function questionMeta(question, includeObjective = false) {
    const scenario = scenarios[question.scenario][window.CCA_SITE.language];
    const labels = [domainName(question.domain), scenario];
    if (includeObjective) labels.push(question.objective + ' · ' + objectives[question.objective]);
    return labels.map(text => element('span', text));
  }

  function current() { return byId.get(attempt.ids[attempt.index]); }
  function attemptQuestions(result = attempt) { return result.ids.map(id => byId.get(id)); }

  function updateAttemptStatus() {
    const count = Object.keys(attempt.answers).length;
    $('attempt-progress').textContent = t('examAnsweredCount', {
      answered: count, count: attempt.ids.length, flagged: attempt.flags.length
    });
    mapButtons.forEach((button, i) => {
      const id = attempt.ids[i];
      const answered = Boolean(attempt.answers[id]?.length);
      const flagged = attempt.flags.includes(id);
      const incorrect = attempt.practice && attempt.checked.includes(id)
        && core.outcome(byId.get(id), attempt.answers[id]) === 'incorrect';
      button.classList.toggle('is-answered', answered);
      button.classList.toggle('is-incorrect', incorrect);
      button.classList.toggle('is-flagged', flagged && !incorrect);
      if (i === attempt.index) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
      const label = [t('examQuestionNumber', { number: i + 1 }), t(incorrect ? 'examIncorrect' : answered ? 'examAnswered' : 'examUnanswered')];
      if (flagged) label.push(t('examFlagged'));
      button.setAttribute('aria-label', label.join(' · '));
    });
  }

  function feedbackContent(question, answer, showOptions = false) {
    const outcome = core.outcome(question, answer);
    const feedback = document.createDocumentFragment();
    if (!showOptions) feedback.append(element('h3', resultLabel(outcome), 'exam-outcome ' + outcome));
    if (showOptions) {
      const options = element('ol', undefined, 'exam-review-options');
      options.type = 'A';
      question.options.forEach((text, index) => {
        const row = element('li');
        const choice = element('span', text);
        choice.lang = 'en';
        row.append(choice);
        if (answer.includes(index)) row.append(element('span', t('examYourChoice'), 'exam-outcome'));
        if (question.correct.includes(index)) row.append(element('span', t('examRightChoice'), 'exam-outcome correct'));
        options.append(row);
      });
      feedback.append(options);
    } else {
      const answers = element('ul');
      for (const index of question.correct) answers.append(element('li', optionLetters[index] + ' · ' + question.options[index]));
      answers.lang = 'en';
      feedback.append(element('p', t('examCorrectAnswer'), 'small'), answers);
    }
    const explanation = element('p', question.explanation);
    explanation.lang = 'en';
    const links = element('div', undefined, 'small exam-links');
    for (const id of question.docs) links.append(externalLink(docs[id].title, docs[id].url));
    if (question.certprep.length) {
      const link = externalLink('CertPrep Academy', docs.certprep.url);
      link.title = question.certprep.join(', ');
      link.setAttribute('aria-label', 'CertPrep Academy · ' + link.title);
      links.append(link);
    }
    for (const number of question.paluch) links.append(externalLink('Szymon Paluch #' + number, docs.paluch.url + '#question-' + number));
    feedback.append(explanation, links);
    return feedback;
  }

  function resultLabel(outcome) {
    return t({ correct: 'examCorrect', incorrect: 'examIncorrect', unanswered: 'examUnanswered' }[outcome]);
  }

  function updateChoices() {
    const question = current();
    const answer = attempt.answers[question.id] || [];
    const complete = answer.length === question.correct.length;
    const reviewed = attempt.checked.includes(question.id);
    for (const [i, input] of visibleChoices.entries()) {
      input.checked = answer.includes(i);
      input.disabled = question.correct.length > 1 && complete && !input.checked;
    }
    $('clear-answer').disabled = !answer.length;
    $('check-answer').disabled = !complete || reviewed;
    $('exam-flag').checked = attempt.flags.includes(question.id);
    const feedback = $('exam-feedback');
    feedback.hidden = !reviewed;
    if (reviewed) {
      feedback.className = 'exam-feedback ' + core.outcome(question, answer);
      const objective = question.objective + ' · ' + objectives[question.objective];
      feedback.replaceChildren(element('p', objective, 'small exam-muted'), feedbackContent(question, answer));
    } else feedback.replaceChildren();
  }

  function renderQuestion(focus = false) {
    const question = current();
    $('question-meta').replaceChildren(...questionMeta(question));
    $('question-prompt').textContent = question.prompt;
    $('question-help').textContent = t(question.correct.length === 1 ? 'examOne' : 'examMultiple', { count: question.correct.length });
    visibleChoices = [];
    const choices = question.options.map((text, index) => {
      const label = element('label', undefined, 'exam-choice');
      const input = element('input');
      input.type = question.correct.length === 1 ? 'radio' : 'checkbox';
      input.name = 'exam-option';
      input.value = index;
      input.addEventListener('change', () => {
        if (checkDeadline()) return;
        const selected = visibleChoices.flatMap((option, i) => option.checked ? [i] : []);
        core.setAnswer(attempt, question, selected);
        saveAttempt();
        updateChoices();
        updateAttemptStatus();
      });
      visibleChoices.push(input);
      const letter = element('span', optionLetters[index] + '.', 'exam-option-letter');
      letter.setAttribute('aria-hidden', 'true');
      label.append(input, letter, element('span', text));
      return label;
    });
    $('question-options').replaceChildren(...choices);
    $('exam-prev').disabled = attempt.index === 0;
    $('exam-next').disabled = attempt.index === attempt.ids.length - 1;
    $('exam-position').textContent = t('examPosition', { number: attempt.index + 1, count: attempt.ids.length });
    updateChoices();
    updateAttemptStatus();
    if (focus) $('question-prompt').focus();
  }

  function goTo(index) {
    if (index < 0 || index >= attempt.ids.length || checkDeadline()) return;
    attempt.index = index;
    saveAttempt();
    renderQuestion(true);
  }

  function openAttempt(focus = false) {
    if (attempt.endedAt !== null) { renderResults(focus); return; }
    showView('attempt');
    if (checkDeadline()) return;
    $('attempt-title').textContent = t(attempt.practice ? 'examStudyInProgress' : 'examInProgress');
    $('check-answer').hidden = $('preview-exam').hidden = !attempt.practice;
    mapButtons = attempt.ids.map((_, i) => {
      const button = element('button', i + 1);
      button.type = 'button';
      button.addEventListener('click', () => goTo(i));
      return button;
    });
    $('exam-map').replaceChildren(...mapButtons);
    renderQuestion(focus);
    updateTimer();
  }

  function checkDeadline() {
    if (!attempt || attempt.endedAt !== null || core.remaining(attempt) !== 0) return false;
    submit();
    return true;
  }

  function updateTimer() {
    if (view !== 'attempt' || checkDeadline()) return;
    const seconds = core.remaining(attempt);
    $('exam-timer').hidden = seconds === null;
    if (seconds === null) return;
    const hours = Math.floor(seconds / 3600);
    const parts = [Math.floor(seconds / 60) % 60, seconds % 60].map(part => String(part).padStart(2, '0'));
    if (hours) parts.unshift(String(hours));
    $('exam-time').textContent = parts.join(':');
    $('exam-timer').classList.toggle('is-urgent', seconds <= 60);
  }

  function submit() {
    if (!core.finish(attempt)) return;
    for (const dialog of [$('exam-preview'), $('exam-confirm')]) if (dialog.open) dialog.close();
    for (const question of attemptQuestions()) recordGrade(question);
    saveProgress();
    saveAttempt();
    $('exam-review-filter').value = 'all';
    renderResults(true);
  }

  function renderStats(node, score) {
    const values = [
      [score.total ? Math.round(100 * score.correct / score.total) + '%' : '—', 'examScoreLabel'],
      [score.correct, 'examCorrect'], [score.incorrect, 'examIncorrect'], [score.unanswered, 'examUnanswered']
    ];
    node.replaceChildren(...values.map(([value, label]) => {
      const cell = element('div');
      cell.append(element('strong', value), element('span', t(label)));
      return cell;
    }));
  }

  function renderBreakdown(node, entries, groups) {
    node.replaceChildren(...entries.map(([id, name]) => {
      const row = element('div', undefined, 'exam-breakdown-row');
      const heading = element('span', name);
      const group = groups[id];
      const meter = element('progress');
      meter.max = group?.total ?? 1;
      meter.value = group?.correct ?? 0;
      meter.setAttribute('aria-label', name);
      const count = group ? group.correct + '/' + group.total : '—';
      row.append(heading, meter, element('span', count, 'small exam-muted'));
      return row;
    }));
  }

  function renderDomainScores(node, groups) {
    renderBreakdown(node, domains.map(domain => [domain.id, domainName(domain.id)]), groups);
  }

  function renderPreview() {
    const score = core.score(attemptQuestions(), attempt.answers, true);
    renderStats($('preview-stats'), score);
    renderDomainScores($('preview-domains'), score.domains);
  }

  function renderReview(result) {
    const filter = $('exam-review-filter').value;
    const list = [];
    for (const [index, question] of attemptQuestions(result).entries()) {
      const answer = result.answers[question.id] || [];
      const outcome = core.outcome(question, answer);
      const flagged = result.flags.includes(question.id);
      if ((filter === 'missed' && outcome === 'correct') || (filter === 'flags' && !flagged)) continue;
      const details = element('details', undefined, 'exam-card');
      details.dataset.question = question.id;
      const summary = element('summary');
      const prompt = element('span', (index + 1) + '. ' + question.prompt);
      prompt.lang = 'en';
      summary.append(prompt, element('span', resultLabel(outcome), 'exam-outcome ' + outcome));
      if (flagged) summary.append(element('span', t('examFlagged'), 'exam-outcome'));
      const meta = element('div', undefined, 'exam-question-meta');
      meta.append(...questionMeta(question, true));
      details.append(summary, meta, feedbackContent(question, answer, true));
      list.push(details);
    }
    const review = $('exam-review-list');
    const expanded = new Set([...review.querySelectorAll('details[open]')].map(item => item.dataset.question));
    for (const item of list) item.open = expanded.has(item.dataset.question);
    review.replaceChildren(...(list.length ? list : [element('p', t('examEmptyReview'), 'exam-notice')]));
  }

  function renderResults(focus = false) {
    const result = sharedResult || attempt;
    const score = core.score(attemptQuestions(result), result.answers);
    const status = sharedResult ? 'examSharedView' : result.endReason === 'expired' ? 'examExpired' : 'examRawScore';
    $('results-status').textContent = t(status);
    $('share-exam').hidden = Boolean(sharedResult);
    renderStats($('results-stats'), score);
    renderDomainScores($('domain-results'), score.domains);
    renderBreakdown($('objective-results'), Object.entries(objectives).map(([id, label]) => [id, id + ' · ' + label]), score.objectives);
    renderReview(result);
    showView('results', focus ? 'results-title' : null);
  }

  function loadResultLink(focus = false) {
    const prefix = '#result=';
    $('invalid-result').hidden = true;
    if (!location.hash.startsWith(prefix)) return false;
    sharedResult = core.decodeResult(location.hash.slice(prefix.length), byId);
    $('invalid-result').hidden = Boolean(sharedResult);
    if (sharedResult) renderResults(focus);
    return Boolean(sharedResult);
  }

  function shareResults() {
    const url = new URL(location.href);
    url.search = '';
    url.hash = 'result=' + core.encodeResult(attempt);
    $('result-link').value = url.href;
    $('share-local').hidden = /^https?:$/.test(url.protocol) && !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
    $('share-status').textContent = '';
    $('exam-share').showModal();
    $('result-link').focus();
    $('result-link').select();
  }

  async function copyResult() {
    try {
      await navigator.clipboard.writeText($('result-link').value);
      $('share-status').textContent = t('examCopied');
    } catch {
      $('result-link').focus();
      $('result-link').select();
      $('share-status').textContent = t('examCopyFallback');
    }
  }

  function confirmText() {
    const missing = attempt.ids.length - Object.keys(attempt.answers).length;
    $('confirm-summary').textContent = missing ? t('examConfirmMissing', { count: missing }) : t('examConfirmReady');
  }

  setupDomains();
  $('exam-mode').addEventListener('change', () => {
    const practice = $('exam-mode').value === 'practice';
    const time = $('exam-minutes');
    if (practice && time.value === '120') time.value = 0;
    if (!practice && time.value === '0') time.value = 120;
    modeHelp();
  });
  $('skip-correct').addEventListener('change', () => {
    storage.set('practice-exam-skip-correct', $('skip-correct').checked);
    $('exam-storage').hidden = storage.available;
    updatePool();
  });
  $('exam-all').addEventListener('click', () => { $('exam-count').value = pool.length; });
  $('exam-form').addEventListener('submit', event => {
    event.preventDefault();
    if (attempt?.endedAt === null && core.remaining(attempt) !== 0) $('exam-replace').showModal();
    else startAttempt();
  });
  $('replace-exam').addEventListener('click', () => { $('exam-replace').close(); startAttempt(); });
  $('resume-attempt').addEventListener('click', () => openAttempt(true));
  $('exam-prev').addEventListener('click', () => goTo(attempt.index - 1));
  $('exam-next').addEventListener('click', () => goTo(attempt.index + 1));
  $('exam-flag').addEventListener('change', event => {
    if (checkDeadline()) return;
    const id = current().id;
    attempt.flags = attempt.flags.filter(flag => flag !== id);
    if (event.target.checked) attempt.flags.push(id);
    saveAttempt();
    updateAttemptStatus();
  });
  $('clear-answer').addEventListener('click', () => {
    if (checkDeadline()) return;
    core.setAnswer(attempt, current(), []);
    saveAttempt();
    updateChoices();
    updateAttemptStatus();
    visibleChoices[0]?.focus();
  });
  $('check-answer').addEventListener('click', () => {
    if (checkDeadline() || !attempt.practice) return;
    const question = current();
    if (attempt.answers[question.id]?.length !== question.correct.length || attempt.checked.includes(question.id)) return;
    attempt.checked.push(question.id);
    if (core.outcome(question, attempt.answers[question.id]) === 'incorrect' && !attempt.flags.includes(question.id)) {
      attempt.flags.push(question.id);
    }
    recordGrade(question);
    saveProgress();
    saveAttempt();
    updateChoices();
    updateAttemptStatus();
    const feedbackHeading = $('exam-feedback').querySelector('h3');
    feedbackHeading.tabIndex = -1;
    feedbackHeading.focus();
  });
  $('preview-exam').addEventListener('click', () => {
    if (checkDeadline() || !attempt.practice) return;
    renderPreview();
    $('exam-preview').showModal();
  });
  $('finish-exam').addEventListener('click', () => {
    if (checkDeadline()) return;
    confirmText();
    $('exam-confirm').showModal();
  });
  $('submit-exam').addEventListener('click', submit);
  $('exam-review-filter').addEventListener('change', () => renderReview(sharedResult || attempt));
  $('share-exam').addEventListener('click', shareResults);
  $('copy-result').addEventListener('click', copyResult);
  $('new-exam').addEventListener('click', () => {
    sharedResult = null;
    if (location.hash.startsWith('#result=')) {
      const url = new URL(location.href);
      url.hash = '';
      history.replaceState(null, '', url.href);
    }
    $('invalid-result').hidden = true;
    renderSetup(true);
  });
  document.addEventListener('cca:language', () => {
    if (view === 'setup') renderSetup();
    if (view === 'results') renderResults();
    if (view === 'attempt') {
      $('attempt-title').textContent = t(attempt.practice ? 'examStudyInProgress' : 'examInProgress');
      renderQuestion();
      if ($('exam-confirm').open) confirmText();
      if ($('exam-preview').open) renderPreview();
    }
  });
  document.addEventListener('visibilitychange', updateTimer);
  window.addEventListener('hashchange', () => {
    if (loadResultLink(true)) return;
    sharedResult = null;
    if (attempt) openAttempt();
    else renderSetup();
  });
  window.addEventListener('storage', event => {
    if (event.key === 'cca:' + progressKey) {
      progress = loadProgress();
      if (view === 'setup') updatePool();
    }
    if (event.key === 'cca:' + attemptKey) {
      attempt = core.restore(storage.get(attemptKey), byId);
      if (!sharedResult) {
        if (view !== 'setup' && attempt) openAttempt();
        else renderSetup();
      }
    }
  });
  $('exam-storage').hidden = storage.available;
  if (!loadResultLink()) {
    if (attempt) openAttempt();
    else renderSetup();
  }
  setInterval(updateTimer, 500);
})();
