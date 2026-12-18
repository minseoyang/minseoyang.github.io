const profile = window.profileData;
const displayName = profile.nameKo || profile.nameEn || profile.handle;
document.querySelectorAll('[data-profile-name]').forEach(element => { element.textContent = displayName; });
document.title = `${displayName}${profile.nameKo && profile.nameEn ? ` (${profile.nameEn})` : ''} — AI Researcher`;
document.querySelector('#profile-name-en').textContent = profile.nameEn || profile.handle;
if (profile.status) document.querySelector('#profile-role').textContent = profile.status;

function validUrl(value) {
  if (!value) return null;
  try {
    const url = new URL(value, window.location.href);
    return ['https:', 'http:'].includes(url.protocol) ? url.href : null;
  } catch { return null; }
}

const githubUrl = validUrl(profile.github);
if (githubUrl) document.querySelectorAll('.github-link').forEach(link => { link.href = githubUrl; });
const email = profile.email?.trim();
if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  const emailLink = document.querySelector('#email-link');
  emailLink.href = `mailto:${email}`;
  emailLink.setAttribute('aria-label', `${email}로 이메일 보내기`);
}
const portraitUrl = validUrl(profile.portraitUrl);
if (portraitUrl) {
  const photo = document.querySelector('#profile-photo');
  photo.src = portraitUrl;
  photo.alt = `${displayName} 프로필 사진`;
  photo.hidden = false;
  document.querySelector('#photo-placeholder').hidden = true;
}
const cvUrl = validUrl(profile.cvUrl);
if (cvUrl) {
  const download = document.querySelector('#cv-download');
  download.href = cvUrl;
  download.download = profile.cvFilename || 'CV.pdf';
  download.hidden = false;
  document.querySelector('#cv-pending').hidden = true;
}

function textElement(tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  return element;
}
function externalLink(label, value) {
  const url = validUrl(value);
  if (!url) return null;
  const link = textElement('a', label);
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.setAttribute('aria-label', `${label} 새 탭에서 열기`);
  return link;
}
function renderList(key, entries, createEntry) {
  const list = document.querySelector(`#${key}-list`);
  const records = entries.filter(entry => entry.title);
  records.forEach(entry => { list.append(createEntry(entry)); });
  const empty = document.querySelector(`#${key}-empty`);
  if (empty) empty.hidden = records.length > 0;
  return records.length;
}
renderList('news', profile.news, entry => {
  const article = textElement('article', '', 'entry news-entry');
  const metadata = textElement('div', '', 'news-meta');
  if (entry.date || entry.dateLabel) {
    const date = textElement(entry.date ? 'time' : 'span', entry.dateLabel || entry.date, 'news-date-label');
    if (/^\d{4}-\d{2}-\d{2}$/.test(entry.date)) {
      date.dateTime = entry.date;
      const parsed = new Date(`${entry.date}T00:00:00`);
      if (!entry.dateLabel && !Number.isNaN(parsed.getTime())) date.textContent = new Intl.DateTimeFormat('ko-KR', {year:'numeric',month:'long',day:'numeric'}).format(parsed);
    }
    if (!entry.dateLabel && /^\d{4}$/.test(entry.date)) {
      date.dateTime = entry.date;
      date.textContent = `${entry.date}년`;
    }
    metadata.append(date);
  }
  if (entry.category) metadata.append(textElement('span', entry.category, 'news-category'));
  article.append(metadata);
  const title = textElement('h3', '');
  title.append(externalLink(entry.title, entry.url) || document.createTextNode(entry.title));
  article.append(title);
  if (entry.description) article.append(textElement('p', entry.description));
  return article;
});
renderList('publications', profile.publications, entry => {
  const article = textElement('article', '', 'entry publication-entry');
  const heading = textElement('h4', entry.title);
  heading.lang = 'en';
  article.append(heading);
  if (entry.authors) {
    const authors = textElement('p', '', 'publication-authors');
    authors.lang = 'en';
    const names = Array.isArray(entry.authors) ? entry.authors : entry.authors.split(',').map(name => name.trim());
    names.forEach((name, index) => {
      if (index) authors.append(document.createTextNode(', '));
      authors.append(name === entry.ownAuthorName ? textElement('strong', name) : document.createTextNode(name));
    });
    article.append(authors);
  }
  const venue = [entry.venue, entry.volume && `${entry.volume}권`, entry.issue && `${entry.issue}호`, entry.articleNumber && `논문 번호 ${entry.articleNumber}`].filter(Boolean).join(' · ');
  if (venue) article.append(textElement('p', venue, 'publication-venue'));
  const metadata = textElement('p', '', 'publication-meta');
  if (entry.date) {
    const date = textElement('time', entry.date);
    const parsed = new Date(`${entry.date}T00:00:00`);
    if (/^\d{4}-\d{2}-\d{2}$/.test(entry.date) && !Number.isNaN(parsed.getTime())) {
      date.dateTime = entry.date;
      date.textContent = new Intl.DateTimeFormat('ko-KR', {year:'numeric',month:'long',day:'numeric'}).format(parsed);
    }
    metadata.append(date);
  } else if (entry.year) metadata.append(document.createTextNode(entry.year));
  if (entry.publisher) metadata.append(document.createTextNode(`${metadata.childNodes.length ? ' · ' : ''}${entry.publisher}`));
  if (entry.status) {
    if (metadata.childNodes.length) metadata.append(document.createTextNode(' · '));
    metadata.append(textElement('span', entry.status, 'publication-status'));
  }
  if (metadata.childNodes.length) article.append(metadata);
  if (entry.description) article.append(textElement('p', entry.description, 'publication-summary'));
  if (entry.figure?.src) {
    const figureUrl = validUrl(entry.figure.src);
    if (figureUrl) {
      const figure = textElement('figure', '', 'publication-figure');
      const figureLink = externalLink('', figureUrl);
      figureLink.className = 'publication-figure-link';
      figureLink.setAttribute('aria-label', `${entry.figure.caption || entry.title} 그림 크게 보기 (새 탭)`);
      const image = document.createElement('img');
      image.src = figureUrl;
      image.alt = entry.figure.alt || `${entry.title} 연구 구조`;
      image.loading = 'lazy';
      image.decoding = 'async';
      if (entry.figure.width) image.width = entry.figure.width;
      if (entry.figure.height) image.height = entry.figure.height;
      figureLink.append(image);
      figure.append(figureLink);
      if (entry.figure.caption) figure.append(textElement('figcaption', entry.figure.caption));
      article.append(figure);
    }
  }
  const links = textElement('div', '', 'entry-links');
  (entry.links || []).forEach(item => {
    const link = externalLink(`${item.label} ↗`, item.url);
    if (link) links.append(link);
  });
  if (links.childElementCount) article.append(links);
  return article;
});
renderList('patents', profile.patents || [], entry => {
  const article = textElement('article', '', 'entry patent-entry');
  article.append(textElement('h4', entry.title));
  const metadata = textElement('p', '', 'patent-meta');
  metadata.append(textElement('span', `국내 특허 ${entry.status || '출원'}`, 'patent-status'));
  if (entry.applicationNumber) metadata.append(document.createTextNode(` · 출원번호 ${entry.applicationNumber}`));
  article.append(metadata);
  if (entry.applicationDate) {
    const dateLine = textElement('p', '출원일 ', 'patent-date');
    const date = textElement('time', entry.applicationDate.replaceAll('-', '.'));
    date.dateTime = entry.applicationDate;
    dateLine.append(date);
    article.append(dateLine);
  }
  if (entry.registrationNumber || entry.registrationDate) {
    article.append(textElement('p', [entry.registrationNumber && `등록번호 ${entry.registrationNumber}`, entry.registrationDate && `등록일 ${entry.registrationDate.replaceAll('-', '.')}`].filter(Boolean).join(' · '), 'patent-date'));
  }
  if (entry.inventors?.length) {
    const inventors = textElement('p', '발명자: ', 'patent-inventors');
    entry.inventors.forEach((name, index) => {
      if (index) inventors.append(document.createTextNode(', '));
      inventors.append(name === entry.ownInventorName ? textElement('strong', name) : document.createTextNode(name));
    });
    article.append(inventors);
  }
  return article;
});
renderList('research-projects', profile.researchProjects || [], entry => {
  const article = textElement('article', '', 'entry research-project-entry');
  if (entry.date) {
    const date = textElement('time', entry.dateLabel || entry.date, 'research-project-period');
    date.dateTime = entry.date;
    article.append(date);
  }
  article.append(textElement('h4', entry.title));
  const metadata = textElement('p', '', 'research-project-meta');
  if (entry.status) metadata.append(textElement('span', entry.status, 'project-status'));
  if (entry.program) metadata.append(document.createTextNode(`${metadata.childNodes.length ? ' · ' : ''}${entry.program}`));
  article.append(metadata);
  if (entry.description) article.append(textElement('p', entry.description));
  return article;
});
const projectCount = renderList('projects', profile.projects, entry => {
  const article = textElement('article', '', 'entry');
  const title = textElement('h3', '');
  title.append(externalLink(entry.title, entry.url) || document.createTextNode(entry.title));
  article.append(title);
  if (entry.description) article.append(textElement('p', entry.description));
  return article;
});
document.querySelector('#projects-block').hidden = projectCount === 0;

const dialog = document.querySelector('#detail-dialog');
const content = document.querySelector('#dialog-content');
let previousFocus;
document.querySelectorAll('[data-interest]').forEach(button => {
  button.addEventListener('click', () => {
    const interest = profile.interests.find(item => item.id === button.dataset.interest);
    if (!interest) return;
    previousFocus = button;
    content.replaceChildren();
    const title = textElement('h2', interest.title);
    title.id = 'dialog-title';
    content.append(title, textElement('p', interest.description));
    const tags = textElement('div', '', 'topic-tags');
    interest.tags.forEach(tag => tags.append(textElement('span', tag)));
    content.append(tags);
    dialog.showModal();
    document.body.style.overflow = 'hidden';
  });
});
dialog.querySelector('.close-button').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  const bounds = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
});
dialog.addEventListener('close', () => {
  document.body.style.overflow = '';
  previousFocus?.focus({preventScroll:true});
});

const navigation = [...document.querySelectorAll('.main-nav a')];
const sections = navigation.map(link => document.querySelector(link.getAttribute('href')));
let scrollScheduled = false;
function updateNavigation() {
  let active = 0;
  sections.forEach((section, index) => { if (section.getBoundingClientRect().top <= 150) active = index; });
  navigation.forEach((link, index) => {
    if (index === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  scrollScheduled = false;
}
window.addEventListener('scroll', () => {
  if (!scrollScheduled) { scrollScheduled = true; requestAnimationFrame(updateNavigation); }
}, {passive:true});
window.addEventListener('resize', updateNavigation);
updateNavigation();
