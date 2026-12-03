(function () {
  'use strict';
  const { domains, questions, sources } = window.CCA_EXAM_BANK;
  const site = window.CCA_SITE;
  const node = (tag, className, text) => {
    const result = document.createElement(tag);
    if (className) result.className = className;
    if (text !== undefined) result.textContent = text;
    return result;
  };
  function render() {
    const grid = document.getElementById('domain-grid');
    if (grid) {
      document.getElementById('question-total').textContent = questions.length;
      const panels = domains.map(domain => {
        const panel = node('article', 'domain-panel');
        const top = node('div', 'domain-top');
        top.append(node('span', '', site.t('domain') + ' ' + String(domain.id).padStart(2, '0')), node('span', 'weight', domain.weight + '%'));
        const title = node('h3', '', domain.name);
        title.lang = 'en'; title.translate = false;
        const topics = node('ul', 'topic-list');
        topics.lang = 'en'; topics.translate = false;
        for (const topic of domain.topics) topics.append(node('li', '', topic));
        const bottom = node('div', 'domain-bottom');
        const count = questions.filter(question => question.domain === domain.id).length;
        const link = node('a', '', site.t('studyDomain') + ' →');
        link.href = './practice-exam.html?domain=' + domain.id;
        bottom.append(node('span', '', count + ' ' + site.t('questions')), link);
        panel.append(top, title, node('p', '', domain.description[site.language]), topics, bottom);
        return panel;
      });
      grid.replaceChildren(...panels);
    }
    const catalog = document.getElementById('source-catalog');
    if (catalog && !catalog.children.length) {
      for (const [id, source] of Object.entries(sources).filter(([id]) => !['guide', 'certprep', 'paluch'].includes(id))) {
        const item = node('li'); item.id = 'source-' + id;
        const link = node('a', '', source.title + ' ↗');
        link.href = source.url; link.target = '_blank'; link.rel = 'noopener noreferrer'; link.lang = 'en';
        item.append(link, node('span', '', source.publisher));
        catalog.append(item);
      }
    }
  }
  render();
  document.addEventListener('cca:language', render);
})();
