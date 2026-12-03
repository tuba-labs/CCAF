(function () {
  'use strict';
  const memory = new Map();
  let available = true;
  const storage = {
    get(key, fallback = null) {
      let value;
      try { value = localStorage.getItem('cca:' + key); }
      catch { available = false; return memory.get(key) ?? fallback; }
      if (value === null) return memory.get(key) ?? fallback;
      try { return JSON.parse(value); } catch { return memory.get(key) ?? fallback; }
    },
    set(key, value) {
      memory.set(key, value);
      try { localStorage.setItem('cca:' + key, JSON.stringify(value)); }
      catch { available = false; }
    },
    get available() { return available; }
  };
  const dictionary = {
    en: {
      skip: 'Skip to content', group: 'Study group', overview: 'Overview', resources: 'Resources', practicalNav: 'Practical information',
      language: 'Bytt til norsk', themeLight: 'Switch to light theme', themeDark: 'Switch to dark theme',
      footer: 'Independent study material. Not affiliated with or endorsed by Anthropic.', footerNote: 'Your progress stays in this browser.',
      heroEyebrow: 'ANTHROPIC · CERTIFICATION STUDY GROUP', heroTitle: 'Build the knowledge.\nThink like an architect.',
      heroDescription: 'Prepare for Claude Certified Architect – Foundations with a timed practice exam with source-linked explanations.',
      explore: 'Explore the domains', foundations: 'FOUNDATIONS · CCAR-F', studyFocus: 'The architecture around Claude',
      studyFocusBody: 'Agent loops. Well-designed tools. Reliable workflows. Practice the decisions behind production systems.',
      totalQuestions: 'Practice questions', fiveDomains: 'Study domains', cited: 'Questions with sources', noAccount: 'Account needed to study',
      curriculum: 'THE STUDY MAP', domainsTitle: 'Five domains. One connected system.', domainsDescription: 'Focus your practice on the five Foundations domains and check the official guide before your exam.',
      blueprint: 'Official exam guide ↗', domain: 'Domain', questions: 'questions', studyDomain: 'Practice this domain',
      practicalTitle: 'Praktisk informasjon · Webstep', practicalIntro: 'Kort oppsummering av informasjonen for dette kursløpet. Les det interne info + FAQ-dokumentet før du spør i kanalen.',
      resourcesEyebrow: 'READ, BUILD, PRACTICE', resourcesTitle: 'Start with the source.', resourcesDescription: 'Official documentation for the practice exam, plus courses, study guides, and additional mock exams.',
      officialTitle: 'Official starting points', officialLabel: 'OFFICIAL', communityLabel: 'SUPPLEMENTARY · THIRD PARTY',
      guideTitle: 'Foundations exam guide', guideDescription: 'Anthropic’s exam guide covers the blueprint, sample questions, and exam format.',
      academyTitle: 'Anthropic Academy', academyDescription: 'Official courses covering the API, agent skills, MCP, and Claude Code. For this Webstep course path, use your @webstep.no address.',
      registrationTitle: 'Certification & registration', registrationDescription: 'Find Architect – Foundations in the official partner catalog. Registration and eligibility are managed by Anthropic.',
      communityTitle: 'More ways to prepare', learnTitle: 'Claude Certification Guide · Learn', learnDescription: 'An independent Foundations curriculum, organized by the same five study domains.',
      mockTitle: 'Claude Certification Guide · Mock exam', mockDescription: 'External practice exams. Sign-in and payment are required according to the provider. These are not official Anthropic exam questions.',
      githubTitle: 'Community study guide', githubDescription: 'The GitHub guide shared with the group. Use as supplementary reading and verify technical details against current official documentation.',
      openResource: 'Open resource ↗', sourceCatalog: 'Practice exam sources', sourceIntro: 'The answer explanations link to documentation from Anthropic and the Model Context Protocol.',
      storageBlocked: 'Browser storage is unavailable. You can study, but progress may be lost when this page closes.', cancel: 'Cancel', navLabel: 'Main navigation', themeLabel: 'Theme', languageLabel: 'Language'
    },
    nb: {
      skip: 'Hopp til innhold', group: 'Studiegruppe', overview: 'Oversikt', resources: 'Lærestoff', practicalNav: 'Praktisk informasjon',
      language: 'Switch to English', themeLight: 'Bytt til lyst tema', themeDark: 'Bytt til mørkt tema',
      footer: 'Uoffisielt studiemateriell. Ikke tilknyttet eller godkjent av Anthropic.', footerNote: 'Fremdriften din blir i denne nettleseren.',
      heroEyebrow: 'ANTHROPIC · STUDIEGRUPPE FOR SERTIFISERING', heroTitle: 'Bygg kunnskapen.\nTenk som en arkitekt.',
      heroDescription: 'Forbered deg til Claude Certified Architect – Foundations med prøveeksamen med kildebelagte svarforklaringer.',
      explore: 'Utforsk domenene', foundations: 'FOUNDATIONS · CCAR-F', studyFocus: 'Arkitekturen rundt Claude',
      studyFocusBody: 'Agentløkker. Gode verktøy. Pålitelige arbeidsflyter. Øv på valgene bak systemer i produksjon.',
      totalQuestions: 'Øvingsspørsmål', fiveDomains: 'Fagdomener', cited: 'Spørsmål med kilder', noAccount: 'Konto nødvendig for å øve',
      curriculum: 'PENSUMOVERSIKTEN', domainsTitle: 'Fem domener. Ett sammenhengende system.', domainsDescription: 'Velg et av de fem domenene for å øve målrettet. Sjekk den offisielle eksamensguiden før eksamen.',
      blueprint: 'Offisiell eksamensguide ↗', domain: 'Domene', questions: 'spørsmål', studyDomain: 'Øv på dette domenet',
      practicalTitle: 'Praktisk informasjon · Webstep', practicalIntro: 'Kort oppsummering av informasjonen for dette kursløpet. Les det interne info + FAQ-dokumentet før du spør i kanalen.',
      resourcesEyebrow: 'LES, BYGG, ØV', resourcesTitle: 'Start med kilden.', resourcesDescription: 'Offisiell dokumentasjon for prøveeksamenen, samt kurs, studieguider og flere prøveeksamener.',
      officialTitle: 'Offisielle utgangspunkt', officialLabel: 'OFFISIELT', communityLabel: 'SUPPLERENDE · TREDJEPART',
      guideTitle: 'Eksamensguide for Foundations', guideDescription: 'Anthropics eksamensguide dekker pensum, eksempeloppgaver og eksamensformat.',
      academyTitle: 'Anthropic Academy', academyDescription: 'Offisielle kurs om API-et, agent skills, MCP og Claude Code. Bruk @webstep.no-adressen din for dette kursløpet.',
      registrationTitle: 'Sertifisering og oppmelding', registrationDescription: 'Finn Architect – Foundations i den offisielle partnerkatalogen. Anthropic håndterer oppmelding og tilgangskrav.',
      communityTitle: 'Flere måter å forberede seg på', learnTitle: 'Claude Certification Guide · Learn', learnDescription: 'En uoffisiell læreplan for Foundations, organisert etter de samme fem domenene.',
      mockTitle: 'Claude Certification Guide · Mock exam', mockDescription: 'Eksterne prøveeksamener. Leverandøren krever innlogging og betaling. Dette er ikke offisielle eksamensspørsmål fra Anthropic.',
      githubTitle: 'Studieguide fra fagmiljøet', githubDescription: 'GitHub-guiden som er delt med gruppen. Bruk den som supplerende lesing, og kontroller tekniske detaljer mot oppdatert offisiell dokumentasjon.',
      openResource: 'Åpne ressurs ↗', sourceCatalog: 'Kilder til prøveeksamenen', sourceIntro: 'Svarforklaringene lenker til dokumentasjon fra Anthropic og Model Context Protocol.',
      storageBlocked: 'Nettleserlagring er utilgjengelig. Du kan øve, men fremdriften kan forsvinne når siden lukkes.', cancel: 'Avbryt', navLabel: 'Hovednavigasjon', themeLabel: 'Tema', languageLabel: 'Språk'
    }
  };
  Object.assign(dictionary.en, {
    examNav: 'Practice exam', examIntro: 'Work through production scenarios in a timed exam or get feedback as you go in study mode.',
    examCalibration: 'These are independent practice questions for the published objectives. Difficulty may differ from the certification exam.',
    examOfficialSamples: 'Official sample questions ↗',
    examSetup: 'Set up your attempt', examDomains: 'Domains to include', examSkipCorrect: 'Skip questions I’ve answered correctly',
    examPool: '{count} questions available', examEmptyPool: 'No questions match. Include more domains or turn off the correct-answer filter.',
    examDomainCount: '{count} available · {weight}%',
    examSettings: 'Exam settings', examMode: 'Mode', examTimedMode: 'Exam · feedback after submitting', examStudyMode: 'Study · check each answer',
    examModeHelp: 'See explanations and your score after you submit.', examStudyHelp: 'Check answers, read explanations, and preview your score during the attempt.',
    examCount: 'Questions', examMinutes: 'Time limit (min)', examUseAll: 'Use all available', examNoLimit: '0 for untimed',
    examRandom: 'Random selection and order', examStart: 'Start exam', examBasis: 'Question coverage and further practice',
    examSavedAttempt: 'Saved attempt · {answered} of {count} answered', examSavedResult: 'Latest result · {count} questions',
    examResume: 'Resume attempt', examViewResult: 'View result', examInProgress: 'Exam in progress', examStudyInProgress: 'Study in progress',
    examAnsweredCount: '{answered} of {count} answered · {flagged} marked', examTimeRemaining: 'Time remaining',
    examPreview: 'Preview score', examFinish: 'Finish', examAnswers: 'Answer choices', examOne: 'Choose one answer.', examMultiple: 'Choose {count} answers.',
    examFlag: 'Mark for review', examClear: 'Clear', examCheck: 'Check answer', examPrevious: 'Previous', examNext: 'Next',
    examPosition: '{number} of {count}', examQuestionNumber: 'Question {number}', examAnswered: 'Answered', examUnanswered: 'Unanswered',
    examMapHint: 'Filled means answered. Red means checked and incorrect. A dot marks other questions for review.', examMapLabel: 'Question navigation',
    examAutosave: 'Answers save in this browser. A timed attempt keeps counting when you leave.',
    examResults: 'Exam results', examRawScore: 'Raw practice score. Unanswered questions count toward the total.',
    examExpired: 'Time expired. Your saved answers were submitted automatically.', examSharedView: 'Shared result · raw practice score',
    examNew: 'New attempt', examShare: 'Share results', examScoreLabel: 'Raw score', examCorrect: 'Correct', examIncorrect: 'Incorrect',
    examByDomain: 'Results by domain', examByObjective: 'Results by learning objective', examReview: 'Review your answers', examShow: 'Show',
    examAllAnswers: 'All questions', examMissed: 'Incorrect and unanswered', examFlagged: 'Marked for review', examEmptyReview: 'No answers match this filter.',
    examYourChoice: 'Your choice', examRightChoice: 'Correct option', examCorrectAnswer: 'Correct response',
    examPreviewNote: 'Only answered questions count in this preview.',
    examConfirmTitle: 'Submit this attempt?', examConfirmMissing: 'You have {count} unanswered. Submitting opens the answer review.',
    examConfirmReady: 'Submitting opens the answer review.', examContinue: 'Keep working', examSubmit: 'Submit exam',
    examReplaceTitle: 'Start a new attempt?', examReplaceNote: 'Starting over replaces the in-progress attempt saved in this browser.',
    examShareNote: 'Anyone with the link can view these answers and review marks.', examShareLocal: 'Open the published site to create a link others can use.',
    examLink: 'Result link', examClose: 'Close', examCopy: 'Copy link', examCopied: 'Result link copied.', examCopyFallback: 'Select and copy the result link.',
    examBadShare: 'This result link is invalid or uses a different question bank.', examNoScript: 'Enable JavaScript to take the practice exam.',
    examResourceDescription: 'Take a timed or untimed practice session and review the source-linked answers.',
    certprepDescription: 'Public CCAR-F practice questions and explanations, organized by exam topic.',
    paluchDescription: 'A public 60-question CCAR-F practice set with answer explanations.'
  });
  Object.assign(dictionary.nb, {
    examNav: 'Prøveeksamen', examIntro: 'Jobb med realistiske scenarier i en tidsbegrenset prøve, eller sjekk svarene underveis i øvingsmodus.',
    examCalibration: 'Dette er uoffisielle øvingsspørsmål basert på de publiserte læringsmålene. Vanskelighetsgraden kan avvike fra sertifiseringseksamenen.',
    examOfficialSamples: 'Offisielle eksempelspørsmål ↗',
    examSetup: 'Sett opp prøven', examDomains: 'Domener å ta med', examSkipCorrect: 'Hopp over spørsmål jeg har svart riktig på',
    examPool: '{count} tilgjengelige spørsmål', examEmptyPool: 'Ingen spørsmål passer. Ta med flere domener eller slå av filteret for riktige svar.',
    examDomainCount: '{count} tilgjengelige · {weight}%',
    examSettings: 'Prøveinnstillinger', examMode: 'Modus', examTimedMode: 'Prøve · tilbakemelding etter levering', examStudyMode: 'Øving · sjekk hvert svar',
    examModeHelp: 'Se forklaringer og poengsum etter levering.', examStudyHelp: 'Sjekk svar, les forklaringer og forhåndsvis resultatet mens du øver.',
    examCount: 'Spørsmål', examMinutes: 'Tidsgrense (min)', examUseAll: 'Bruk alle tilgjengelige', examNoLimit: '0 for ubegrenset tid',
    examRandom: 'Tilfeldig utvalg og rekkefølge', examStart: 'Start prøve', examBasis: 'Spørsmålsgrunnlag og mer øving',
    examSavedAttempt: 'Lagret prøve · {answered} av {count} besvart', examSavedResult: 'Siste resultat · {count} spørsmål',
    examResume: 'Fortsett prøven', examViewResult: 'Se resultat', examInProgress: 'Prøve pågår', examStudyInProgress: 'Øving pågår',
    examAnsweredCount: '{answered} av {count} besvart · {flagged} merket', examTimeRemaining: 'Tid igjen',
    examPreview: 'Forhåndsvis resultat', examFinish: 'Avslutt', examAnswers: 'Svaralternativer', examOne: 'Velg ett svar.', examMultiple: 'Velg {count} svar.',
    examFlag: 'Merk for gjennomgang', examClear: 'Tøm', examCheck: 'Sjekk svar', examPrevious: 'Forrige', examNext: 'Neste',
    examPosition: '{number} av {count}', examQuestionNumber: 'Spørsmål {number}', examAnswered: 'Besvart', examUnanswered: 'Ubesvart',
    examMapHint: 'Fylte ruter er besvart. Rødt viser kontrollerte, feil svar. Prikker viser andre spørsmål som er merket for gjennomgang.', examMapLabel: 'Navigasjon mellom spørsmål',
    examAutosave: 'Svar lagres i nettleseren. Tiden går videre når du forlater en tidsbegrenset prøve.',
    examResults: 'Prøveresultat', examRawScore: 'Råscore for øvingsprøven. Ubesvarte spørsmål teller med i totalen.',
    examExpired: 'Tiden er ute. De lagrede svarene ble levert automatisk.', examSharedView: 'Delt resultat · råscore',
    examNew: 'Ny prøve', examShare: 'Del resultat', examScoreLabel: 'Råscore', examCorrect: 'Riktig', examIncorrect: 'Feil',
    examByDomain: 'Resultat per domene', examByObjective: 'Resultat per læringsmål', examReview: 'Gjennomgå svarene', examShow: 'Vis',
    examAllAnswers: 'Alle spørsmål', examMissed: 'Feil og ubesvarte', examFlagged: 'Merket for gjennomgang', examEmptyReview: 'Ingen svar passer til dette filteret.',
    examYourChoice: 'Ditt valg', examRightChoice: 'Riktig alternativ', examCorrectAnswer: 'Riktig svar',
    examPreviewNote: 'Forhåndsvisningen regner bare med besvarte spørsmål.',
    examConfirmTitle: 'Levere denne prøven?', examConfirmMissing: 'Du har {count} ubesvart. Ved levering åpnes svaroversikten.',
    examConfirmReady: 'Ved levering åpnes svaroversikten.', examContinue: 'Fortsett prøven', examSubmit: 'Lever prøve',
    examReplaceTitle: 'Starte en ny prøve?', examReplaceNote: 'En ny prøve erstatter den pågående prøven som er lagret i denne nettleseren.',
    examShareNote: 'Alle med lenken kan se svarene og gjennomgangsmerkene.', examShareLocal: 'Åpne den publiserte studiesiden for å lage en lenke andre kan bruke.',
    examLink: 'Resultatlenke', examClose: 'Lukk', examCopy: 'Kopier lenke', examCopied: 'Resultatlenken er kopiert.', examCopyFallback: 'Merk og kopier resultatlenken.',
    examBadShare: 'Resultatlenken er ugyldig eller bruker en annen spørsmålsbank.', examNoScript: 'Aktiver JavaScript for å ta prøveeksamen.',
    examResourceDescription: 'Ta en prøve med eller uten tidsgrense og gjennomgå svarene med kildelenker.',
    certprepDescription: 'Offentlige CCAR-F-oppgaver med forklaringer, sortert etter eksamensemne.',
    paluchDescription: 'En offentlig CCAR-F-prøve med 60 spørsmål og forklaringer.'
  });
  const savedLanguage = storage.get('language');
  let language = ['en', 'nb'].includes(savedLanguage) ? savedLanguage : (/^(nb|nn|no)(-|$)/i.test(navigator.language) ? 'nb' : 'en');
  const savedTheme = storage.get('theme');
  let theme = ['light', 'dark'].includes(savedTheme) ? savedTheme : (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.documentElement.dataset.theme = theme;
  document.documentElement.lang = language;
  function t(key, variables = {}) {
    let value = dictionary[language][key] ?? dictionary.en[key] ?? key;
    for (const [name, replacement] of Object.entries(variables)) value = value.replaceAll('{' + name + '}', String(replacement));
    return value;
  }
  function renderText() {
    document.documentElement.lang = language;
    for (const node of document.querySelectorAll('[data-i18n]')) node.textContent = t(node.dataset.i18n);
    for (const node of document.querySelectorAll('[data-i18n-placeholder]')) node.placeholder = t(node.dataset.i18nPlaceholder);
    for (const node of document.querySelectorAll('[data-i18n-label]')) node.setAttribute('aria-label', t(node.dataset.i18nLabel));
    const langButton = document.getElementById('language-toggle');
    if (langButton) { langButton.textContent = language === 'en' ? 'NO' : 'EN'; langButton.setAttribute('aria-label', t('language')); langButton.title = t('language'); }
    const themeButton = document.getElementById('theme-toggle');
    if (themeButton) { themeButton.textContent = theme === 'dark' ? '☀' : '☾'; themeButton.setAttribute('aria-label', t(theme === 'dark' ? 'themeLight' : 'themeDark')); themeButton.title = themeButton.getAttribute('aria-label'); }
  }
  window.CCA_SITE = { t, storage, renderText, get language() { return language; } };
  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('language-toggle')?.addEventListener('click', () => {
      language = language === 'en' ? 'nb' : 'en'; storage.set('language', language); renderText(); document.dispatchEvent(new Event('cca:language'));
    });
    document.getElementById('theme-toggle')?.addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark'; storage.set('theme', theme); document.documentElement.dataset.theme = theme; renderText();
    });
    renderText();
  });
})();
