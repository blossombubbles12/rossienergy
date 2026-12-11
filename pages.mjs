import { readFileSync } from 'node:fs';
import { pageContent } from './page-content.mjs';
import { getPageMedia } from './page-media.mjs';
import { additionalPhotos } from './site-assets.mjs';
import { buildStructuredData, defaultSiteOrigin, searchPages } from './seo.mjs';

const home = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const sections = new Map([...home.matchAll(/<section\b[^>]*\bid="([^"]+)"[^>]*>[\s\S]*?<\/section>/g)].map(match => [match[1], match[0]]));
const commonImage = 'offshore-hero';
const headquarters = {
  streetAddress: '71 Hamilton Ave',
  addressLocality: 'Brooklyn',
  addressRegion: 'NY',
  postalCode: '11231',
  addressCountry: 'US'
};
const links = {
  company: [['/about', 'About Rossi Energy'], ['/hse', 'Health, safety & environment'], ['/sustainability', 'Sustainability'], ['/news', 'News & events'], ['/news/events', 'Industry events']],
  services: [['/rig-construction', 'Rig construction'], ['/upstream-operations', 'Upstream operations'], ['/epc', 'EPC delivery'], ['/subsea-marine', 'Subsea & marine']],
  work: [['/projects', 'Fleet & projects'], ['/contact', 'Contact us'], ['/contact#rfq', 'Request a quote']],
  legal: [['/privacy-policy', 'Privacy policy'], ['/terms-of-use', 'Terms of use'], ['/cookie-policy', 'Cookie policy']]
};

export const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));

const link = ([url, label]) => `<a href="${url}">${escapeHtml(label)}</a>`;
const button = (url, label) => `<a class="button gold" href="${url}">${label} <span aria-hidden="true">↗</span></a>`;
const officeAddress = () => `<address class="office-address">${headquarters.streetAddress}<br>${headquarters.addressLocality}, ${headquarters.addressRegion} ${headquarters.postalCode}</address>`;
const guide = (items, title = 'Explore related pages') => `<!-- PAGE_CONTENT --><section class="section frame route-guide"><h2>${title}</h2><div>${items.map(link).join('')}</div></section>`;
const textSection = (blocks, className = '') => `<section class="frame section reading ${className}">${blocks.map(([title, description]) => `<div><h2>${title}</h2><p>${description}</p></div>`).join('')}</section>`;

const services = [
  {
    path: '/rig-construction', id: 'rig-construction', title: 'Offshore & onshore rig construction', photo: 'fabrication',
    description: 'Heavy steel fabrication, modular drilling systems and structural integration for offshore and onshore assets.',
    blocks: [
      ['Basis of design', 'Define the operating envelope, deck loads, utilities and lifting constraints early. Jack-up, semi-submersible and land packages each have different installation and operating interfaces.'],
      ['Fabrication and quality', 'Track material identification from receipt through assembly. Agree weld acceptance criteria, inspection hold points and dimensional tolerances before fabrication starts.'],
      ['Completion and turnover', 'Plan module weighing and loadout with the installation team. Assemble completion records and outstanding-work lists by system so commissioning teams can verify what is ready.']
    ]
  },
  {
    path: '/upstream-operations', id: 'upstream', title: 'Upstream drilling & field operations', photo: 'drilling',
    description: 'Drilling program support, wellhead interfaces and field operations planned around equipment readiness and well integrity.',
    blocks: [
      ['Well and rig interfaces', 'Align equipment ratings, mechanical interfaces and rig capabilities with the approved well program before mobilization.'],
      ['Field operations', 'Coordinate service contractors, equipment readiness and logistics around the operating sequence. Record field changes so the teams responsible for approval and handover can review them.'],
      ['Reservoir and production surveillance', 'Review pressure, flow and equipment condition data together to assess production constraints and prioritize further investigation.']
    ]
  },
  {
    path: '/epc', id: 'epc', title: 'Engineering, procurement & construction', photo: 'engineers',
    description: 'Integrated EPC delivery for refineries, pipelines and processing terminals, from design coordination through turnover.',
    blocks: [
      ['Engineering and scope definition', 'Define battery limits, multidisciplinary interfaces and acceptance criteria. Track design decisions and approved changes against the agreed scope.'],
      ['Procurement and vendor surveillance', 'Translate specifications into procurement packages, inspect critical equipment as agreed and track data and delivery milestones against construction needs.'],
      ['Construction and commissioning', 'Sequence construction by workfront and plan turnover by system. Link inspection records and punch-list closure to commissioning readiness.']
    ]
  },
  {
    path: '/subsea-marine', id: 'subsea', title: 'Subsea & marine infrastructure', photo: 'marine',
    description: 'Engineering coordination for subsea manifolds, deepwater risers, platform installation and offshore logistics.',
    blocks: [
      ['Subsea interfaces', 'Coordinate tie-in geometry, handling requirements and inspection access between equipment suppliers and the installation contractor.'],
      ['Marine readiness', 'Evaluate vessel capability, lift interfaces, transport restraints and weather limits against the planned offshore sequence.'],
      ['Installation and handover', 'Confirm construction records and equipment readiness before sailing. Carry installation and precommissioning records into the operating handover.']
    ]
  }
];

const cases = [
  ['/projects/deepwater-drilling', 'Deepwater drilling package', 'drilling', 'Gulf of Mexico', 'Illustrative operating envelope of 2,400 m water depth and 9,000 m drilling depth.', 'The engineering scope connects the drill floor, utilities and support systems. Interface reviews cover equipment weights, access for maintenance and the points where equipment packages connect.'],
  ['/projects/modular-fabrication', 'Modular steel fabrication', 'fabrication', 'West Africa', 'Illustrative scope of 1,800 t of module steelwork.', 'The delivery sequence covers material traceability, assembly tolerances at tie-ins, weld inspection and release of the completed module for loadout.'],
  ['/projects/platform-installation', 'Platform installation campaign', 'marine', 'North Sea', 'Illustrative scope of a 3,200 t jacket in 125 m water depth.', 'The installation scope connects vessel readiness, transportation and lifting with placement and survey activities. The offshore sequence is planned against equipment limits and allowable weather conditions.']
];

export const newsArticles = [
  {
    path: '/news/financing-power-systems-in-africa',
    title: 'IEA workshop on financing African power systems',
    date: '2026-12-15', category: 'Industry event', source: 'International Energy Agency',
    url: 'https://www.iea.org/events/iea-workshop-financing-power-systems-in-africa',
    description: 'The IEA has scheduled a 15–16 December workshop in Paris for regulators, network operators and development partners.',
    detail: 'Sessions cover transmission investment, grid planning and financing electricity access. The event includes the launch of the IEA report Financing Transmission Networks in Africa. Check the organizer’s page for venue details and the agenda.'
  },
  {
    path: '/news/iea-december-2026-oil-market-report',
    title: 'IEA launches its December 2026 Oil Market Report',
    date: '2026-12-11', category: 'Industry event', source: 'International Energy Agency',
    url: 'https://www.iea.org/events/oil-market-report-december-2026',
    description: 'The IEA scheduled its monthly assessment of global oil supply, demand, inventories and refining for release on 11 December.',
    detail: 'The monthly report combines historical statistics and forecasts. Visit the official event page to access the report and publisher materials.'
  },
  {
    path: '/news/buzios-electric-reservoir-control', title: 'Electric reservoir control deployed at Búzios',
    date: '2026-12-09', category: 'Offshore technology', source: 'SLB',
    url: 'https://www.slb.com/newsroom/press-release/2026/pr-2026-1209-slb-petrobras',
    description: 'SLB and Petrobras reported the deployment of an electrically controlled subsea completion in Brazil’s Búzios field.',
    detail: 'The design uses one electric control line to operate multiple interval control valves. This gives operators a means to manage individual reservoir zones while reducing the number of control lines in the completion.'
  }
];
const readableDate = date => new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date));
const newsCards = (articles = newsArticles) => `<div class="news-list">${articles.map(article => `<article><p class="article-meta"><time datetime="${article.date}">${readableDate(article.date)}</time> · ${article.category} · ${article.source}</p><h3>${link([article.path, article.title])}</h3><p>${article.description}</p><a class="text-link" href="${article.path}">Read update <span aria-hidden="true">↗</span></a></article>`).join('')}</div>`;

const projectCards = sections.get('projects').replace(/(<h3>)([^<]+)(<\/h3>)/g, (match, open, label, close) => {
  const project = cases.find(([, title]) => title === label);
  return project ? open + link([project[0], label]) + close : match;
});

const serviceNav = `<div class="cap-actions">${services.map(({id, path}) => `<a class="text-link" data-service="${id}" href="${path}">View ${links.services.find(([url]) => url === path)[1].toLowerCase()} services <span aria-hidden="true">↗</span></a>`).join('')}</div>`;
const capabilities = sections.get('capabilities').replace(/\n      <\/div>\n    <\/section>$/, '\n        ' + serviceNav + '\n      </div>\n    </section>');

const contact = sections.get('contact')
  .replace('Let’s discuss your project.', 'Contact the commercial team.')
  .replace('<p>Headquarters details pending confirmation. Use the inquiry form to share your project brief.</p>', officeAddress())
  .replace('<option>Other commercial inquiry</option>', '<option>Other commercial inquiry</option><option>Privacy request</option>')
  .replace('<button class="button gold" type="submit">', '<p class="form-note">We use the details you submit to review and respond to your inquiry. See our <a href="/privacy-policy">Privacy Policy</a>.</p><button class="button gold" type="submit">');

function founderProfile(compact = false) {
  const profile = compact
    ? `<p>Meet the founder and chief executive of Rossi Energy.</p><a class="text-link" href="/about#leadership">Read Robert’s profile <span aria-hidden="true">↗</span></a>`
    : `<p>Robert Rossi founded Rossi Energy and serves as its Chief Executive Officer. He leads a company focused on offshore and onshore rig construction, upstream field operations, and the engineering and delivery of energy infrastructure.</p>
       <p>Rossi Energy brings design, fabrication, installation and operations into the same project scope. Its approach gives asset owners and contractors a shared view of engineering responsibilities, safety requirements and the records needed at handover.</p>`;
  return `<section class="founder-profile${compact ? ' founder-compact' : ''}" id="leadership" aria-labelledby="founder-name"><div class="frame founder-layout">
    <img class="founder-photo" src="/assets/robert-rossi.jpg" alt="Corporate portrait of Robert Rossi" width="800" height="1000" loading="lazy" decoding="async">
    <div class="founder-copy"><h2 id="founder-name">Robert Rossi</h2><p class="founder-role">Founder &amp; CEO</p>${profile}</div>
  </div></section>`;
}

const managementExamples = [
  ['Elena Mercer', 'Chief Operating Officer', 'Oversees project delivery across rig construction, fabrication and field operations. Coordinates work between engineering teams, yards and site contractors, with a focus on resolving schedule constraints early and preparing each package for handover.'],
  ['Adrian Vale', 'Chief Technical Officer', 'Leads engineering across rig systems, subsea infrastructure and EPC projects. Brings structural, mechanical and marine teams together to review design decisions, resolve equipment interfaces and consider how assets will be built, inspected and maintained.'],
  ['Naomi Calder', 'Director of Health, Safety & Environment', 'Leads HSE planning and assurance across fabrication and offshore operations. Focuses on contractor coordination, verification of critical controls and follow-through on corrective actions across projects.']
];

const illustrativeManagement = `<section class="management-examples" id="management-examples" aria-labelledby="management-examples-title"><div class="frame section">
  <div class="section-head"><h2 id="management-examples-title">Illustrative management profiles</h2><p>These are fictional people and role examples showing how management responsibilities could be organized at Rossi Energy.</p></div>
  <div class="management-grid">${managementExamples.map(([name, role, description]) => `<article><h3>${escapeHtml(name)}</h3><p class="management-role">${escapeHtml(role)}</p><p>${escapeHtml(description)}</p></article>`).join('')}</div>
</div></section>`;

const privacy = [
  ['Who this policy covers', 'This policy describes how Rossi Energy handles information collected through this website, including the commercial inquiry form. Questions and privacy requests can be submitted through <a href="/contact#rfq">Contact us</a> by selecting Privacy request.'],
  ['Information you provide', 'The inquiry form requests your name, organization, work email, inquiry type and project brief. Please include only information needed for the inquiry and avoid adding credentials, sensitive personal data or confidential engineering documents.'],
  ['How information is used', 'We use inquiry information to route and respond to messages, evaluate commercial requests and maintain correspondence about the matter. The form creates a reference to help identify the submission. The server processes connection information to deliver the site and limit form abuse.'],
  ['Storage, access and retention', 'Submitted details are stored in the site’s inquiry system. Authorized personnel and service providers may handle information as needed to operate the site and deal with the request. Retention depends on the purpose of the correspondence and applicable legal or recordkeeping obligations.'],
  ['Your choices and rights', 'Applicable law may give you rights to access, correct or delete information, restrict or object to processing, or complain to a data protection authority. Include your submission reference when available so we can locate your request. We may need to verify your identity before responding.'],
  ['Browser storage and external links', 'Our <a href="/cookie-policy">Cookie Policy</a> explains the storage used to remember your cookie notice preference. External publishers linked from the news pages operate their own sites and privacy practices.']
];
const terms = [
  ['Scope of these terms', 'These terms cover use of the public Rossi Energy website. Commercial services, tenders, chartering and joint ventures are governed by the terms agreed separately in writing.'],
  ['Information and project examples', 'Site content is for general information. Illustrative specifications and images cannot be relied on for engineering design, procurement decisions or asset availability. Confirm project requirements, technical specifications and certifications directly before making commercial or engineering decisions.'],
  ['Acceptable use', 'Use the website lawfully. Do not interfere with its operation, attempt to access private data or systems, impersonate another party, or submit malicious, unsolicited or unauthorized material through the inquiry form.'],
  ['Intellectual property', 'Rossi Energy branding and site materials are protected by applicable intellectual property rights. Third-party names and materials remain the property of their respective rights holders. Contact us for requests to reproduce website content.'],
  ['External sources and submissions', 'News links are provided for reference. External publishers control the material on their websites. Submitting an inquiry starts a review of your request and creates no obligation to tender, supply services or enter an agreement.'],
  ['Applicable rights and changes', 'These terms apply subject to mandatory rights under applicable law. The public site and these terms may be updated as services or operating circumstances change. Send website questions through <a href="/contact">Contact us</a>.']
];
const cookies = [
  ['Browser storage used on this site', 'The site uses browser local storage to remember that you dismissed the cookie notice. It records the preference version and date on the device. The notice can appear again after 180 days. This site currently sets no analytics or advertising cookies.'],
  ['Change your preference', 'Open Cookie settings in the footer at any time. You can also remove the site’s stored preference through your browser settings. If browser storage is unavailable, the notice may reappear when you open another page.'],
  ['External sites', 'Following a link to an external publisher takes you to a separate site. Its cookie and privacy settings apply there. See our <a href="/privacy-policy">Privacy Policy</a> for the information handled on this site.']
];

const page = (title, description, body, photo = '') => ({ title, description, body, photo });
export const pages = new Map([
  ['/', page('Oil, Gas & Rig Engineering', 'Rig construction, upstream operations, EPC and subsea engineering for demanding energy infrastructure projects.',
    [sections.get('top').replace(/href="#capabilities"/g, 'href="/services"').replace(/href="#projects"/g, 'href="/projects"'),
      sections.get('about').replace('</p>', ' <a class="text-link" href="/about">About Rossi Energy ↗</a></p>'), capabilities,
      projectCards, sections.get('hse'), `<section class="section frame"><div class="section-head"><h2>News &amp; events</h2><p>Energy sector developments, publisher briefings and live headlines in the newsroom.</p></div>${newsCards()}<p class="section-action"><a class="text-link" href="/news">Visit the newsroom ↗</a></p></section>`,
      founderProfile(true), `<!-- PAGE_CONTENT --><section class="site-cta"><div class="frame"><h2>Discuss your next energy project.</h2>${button('/contact', 'Request a Consultation')}</div></section>`].join(''))],
  ['/about', page('About Rossi Energy', 'Integrated engineering, fabrication and field operations for energy infrastructure. Meet Robert Rossi, Founder and CEO.', sections.get('about') + founderProfile() + illustrativeManagement + textSection([
    ['An integrated delivery approach', 'Fabrication, installation and operations teams need a shared view of scope boundaries and handover requirements. We bring those interfaces into front-end planning and keep them visible through procurement, construction and commissioning.'],
    ['How we engage', 'We work with operators, asset owners, engineering contractors and marine partners. Early discussions establish the operating environment, contractual responsibilities, acceptance criteria and procurement constraints.']
  ]) + guide([['/services', 'Explore services'], ...links.company.slice(1)]), 'jackup-offshore')],
  ['/services', page('Oil & gas engineering services', 'Explore rig fabrication, upstream operations, EPC and subsea engineering services.', capabilities + guide(links.services, 'Explore all services'), 'fabrication')],
  ...services.map(service => [service.path, page(service.title, service.description,
    textSection(service.blocks) + guide([['/services', 'Services overview'], ...links.services.filter(([path]) => path !== service.path), ['/contact#rfq', 'Request a quote']]), service.photo)]),
  ['/projects', page('Fleet & projects', 'Browse illustrative engineering cases from deepwater drilling, fabrication and marine installation.', projectCards + guide(cases.map(([path, title]) => [path, title]), 'Engineering case studies'), 'installation-vessel')],
  ...cases.map(([path, title, photo, location, spec, scope]) => [path, page(title, 'Illustrative engineering case study · ' + location,
    textSection([['Project parameters', spec], ['Engineering scope', scope], ['Qualification for a live project', 'Confirm the asset configuration, operating conditions and contractual acceptance criteria with the project team. This example illustrates a delivery scope and does not establish fleet availability.']]) + guide([['/projects', 'All projects'], ['/contact#rfq', 'Discuss a similar scope']]), photo)]),
  ['/hse', page('Health, safety & environment', 'Work planning, barrier verification and operational controls for demanding energy projects.', sections.get('hse') + textSection([
    ['Operational assurance', 'Identify high-risk activities during planning and verify that accountable personnel understand the permit conditions, critical barriers and emergency response arrangements before work begins.'],
    ['Reporting and learning', 'Record observations, incidents and corrective actions so recurring issues can be identified and communicated across work groups. Close the loop by checking the effectiveness of corrective actions.']
  ]) + guide([['/sustainability', 'Sustainability'], ['/contact', 'Contact our team']]), 'engineers')],
  ['/sustainability', page('Sustainability', 'Environmental performance measures for fabrication, marine campaigns and field operations.', textSection([
    ['Efficient marine operations', 'Use vessel schedules, weather windows and fuel data to assess opportunities to avoid idle time and unnecessary movements. Set operating boundaries and work with vessel providers to gather comparable data.'],
    ['Emissions and energy', 'Define the project boundary and the data needed to track fuel, electricity and material movements. Compare options against the same baseline and document the assumptions behind estimates.'],
    ['Materials and waste', 'Plan material take-offs, segregate recoverable scrap and identify any wastes that require specialist handling. Track waste transfers through site and contractor records.'],
    ['Monitoring and maintenance', 'Use equipment condition and operating data to help target maintenance and detect changes in performance. Discuss site-specific environmental reporting and mitigation requirements during project scoping.']
  ]) + guide([['/hse', 'Health, safety & environment'], ['/contact#rfq', 'Discuss project requirements']]), 'marine')],
  ['/news', page('News & events', 'Dated industry coverage, publisher briefings and automatically refreshed updates from the U.S. Energy Information Administration.',
    `<section class="section frame"><div class="section-head"><h2>Industry coverage</h2><a class="text-link" href="/news/events">View industry events ↗</a></div>${newsCards()}</section><section class="news-feed"><div class="section frame"><h2>Latest from EIA</h2><p>Headlines from the U.S. Energy Information Administration’s Today in Energy feed.</p><!-- INDUSTRY_FEED --><p><a class="text-link" href="https://www.eia.gov/todayinenergy/">Visit Today in Energy ↗</a></p></div></section>`, 'drilling')],
  ['/news/events', page('Industry events', 'Report releases and energy infrastructure events from industry publishers.',
    `<section class="section frame"><h2>Event listings</h2>${newsCards(newsArticles.filter(article => article.category === 'Industry event'))}<p class="section-action"><a class="text-link" href="https://www.iea.org/events">Check the IEA’s current events calendar ↗</a></p></section>`, 'engineers')],
  ...newsArticles.map(article => [article.path, page(article.title, article.description,
    `<article class="frame section news-detail"><p class="article-meta"><time datetime="${article.date}">${readableDate(article.date)}</time> · ${article.category} · ${article.source}</p><p>${article.detail}</p><a class="text-link" href="${article.url}">View publisher source ↗</a></article>` + guide([['/news', 'All news & events']]), '')]),
  ['/contact', page('Contact us', 'Commercial inquiries, joint ventures, rig chartering and EPC requests for quote.', contact, 'offshore-hero')],
  ['/privacy-policy', page('Privacy policy', 'How Rossi Energy handles information submitted through this website.', textSection(privacy, 'legal-copy'))],
  ['/terms-of-use', page('Terms of use', 'Terms for using the public Rossi Energy website.', textSection(terms, 'legal-copy'))],
  ['/cookie-policy', page('Cookie policy', 'Browser storage and cookie preferences on the Rossi Energy website.', textSection(cookies, 'legal-copy') + '<div class="frame legal-settings"><button type="button" class="button gold" data-cookie-settings hidden>Open cookie settings</button></div>')]
]);

const cookieNotice = `<aside class="cookie-notice" aria-labelledby="cookie-title" hidden>
  <div><h2 id="cookie-title">Cookie preferences</h2><p>We use browser storage to remember this choice. The site uses no analytics or advertising cookies. <a href="/cookie-policy">Read the cookie policy</a>.</p></div>
  <button class="button gold" type="button" data-cookie-close>Keep essential only</button>
</aside>`;

function footer() {
  return `<footer><div class="frame enterprise-footer">
    <div class="footer-brand"><a class="brand" href="/"><img src="/logo.svg" width="252" height="49" alt="Rossi Energy — Home"></a><p>Rig construction, upstream operations and infrastructure engineering for global energy projects.</p>${officeAddress()}</div>
    ${[['Company', links.company], ['Services', [['/services', 'Services overview'], ...links.services]], ['Projects & inquiries', links.work], ['Site information', links.legal]].map(([title, group]) =>
      `<div><h2>${escapeHtml(title)}</h2>${group.map(link).join('')}${group === links.legal ? '<button type="button" data-cookie-settings hidden>Cookie settings</button>' : ''}</div>`).join('')}
  </div><div class="frame enterprise-compliance"><span>Management standards referenced</span><div class="standards"><span>ISO 9001</span><span>ISO 14001</span><span>ISO 45001</span></div></div>
  <div class="frame footer-bottom"><span>© ${new Date().getUTCFullYear()} Rossi Energy</span><span>Industrial imagery and project examples are illustrative.</span><a href="#top">Back to top ↑</a></div></footer>`;
}

const mainNavigation = [
  ['/about', 'About'],
  ['/services', 'Services', links.services],
  ['/sustainability', 'Sustainability', [['/hse', 'Health, safety & environment']]],
  ['/projects', 'Projects', cases.map(([url, title]) => [url, title])],
  ['/news', 'News', [['/news/events', 'Industry events'], ...newsArticles.map(({ path, title }) => [path, title])]],
  ['/contact', 'Contact']
];

function header(path) {
  const navLink = (url, label) => `<a href="${url}"${path === url ? ' aria-current="page"' : ''}>${escapeHtml(label)}</a>`;
  const items = mainNavigation.map(([url, label, children]) => {
    if (!children) return navLink(url, label);
    const panelId = 'nav-' + url.slice(1);
    const current = path === url || children.some(([target]) => target === path);
    return `<div class="nav-group"${current ? ' data-current' : ''}>
      ${navLink(url, label)}
      <button class="nav-toggle" type="button" aria-label="${label} submenu" aria-expanded="false" aria-controls="${panelId}"><span aria-hidden="true"></span></button>
      <ul class="nav-panel" id="${panelId}">${children.map(([childUrl, title]) => `<li>${navLink(childUrl, title)}</li>`).join('')}</ul>
    </div>`;
  }).join('');
  return `<a class="skip" href="#main">Skip to content</a><header class="site-header"><div class="frame header-inner">
    <a class="brand" href="/"><img src="/logo.svg" width="252" height="49" alt="Rossi Energy — Oil, Gas &amp; Rig Engineering"></a>
    <button class="menu" type="button" aria-controls="navigation" aria-expanded="false">Menu <span class="menu-icon" aria-hidden="true"></span></button>
    <nav id="navigation" aria-label="Main navigation">${items}
    <a class="button gold nav-cta" href="/contact#rfq">Request a Consultation <span aria-hidden="true">↗</span></a></nav>
  </div></header>`;
}

function renderPhoto({ name, alt, caption }) {
  return `<figure class="editorial-photo"><img src="/assets/${name}.jpg" alt="${escapeHtml(alt)}" width="1024" height="768" loading="lazy" decoding="async"><figcaption>${escapeHtml(caption)}</figcaption></figure>`;
}

function renderSupportingContent(path) {
  const content = pageContent.get(path);
  if (!content) return '';
  const topics = content.topics.map(([heading, text]) =>
    `<div><h3>${escapeHtml(heading)}</h3><p>${escapeHtml(text)}</p></div>`).join('');
  const questions = content.questions?.map(([question, answer]) =>
    `<details><summary>${escapeHtml(question)}</summary><p>${escapeHtml(answer)}</p></details>`).join('');
  const references = content.links?.map(link).join('');
  const { photo, gallery } = getPageMedia(path);
  return `<section class="supporting-content" aria-labelledby="supporting-title"><div class="frame section">
    <div class="supporting-layout">
      <div class="supporting-intro"><h2 id="supporting-title">${escapeHtml(content.title)}</h2><p>${escapeHtml(content.intro)}</p>${photo ? renderPhoto(photo) : ''}</div>
      <div class="supporting-topics">${topics}</div>
    </div>
    ${gallery ? `<div class="project-gallery"><h3>Illustrative project imagery</h3><div class="project-gallery-grid">${gallery.map(renderPhoto).join('')}</div></div>` : ''}
    ${questions ? `<div class="supporting-faq"><h3>Frequently asked questions</h3><div>${questions}</div></div>` : ''}
    ${references ? `<div class="supporting-references">${references}</div>` : ''}
    </div></section>`;
}

const photoSize = name => name === commonImage ? [1536, 1024]
  : additionalPhotos.includes(name) ? [1024, 768] : [764, 508];

const coverDescriptions = {
  'offshore-hero': 'Illustrative offshore oil platform at twilight',
  fabrication: 'Illustrative structural steel fabrication yard',
  drilling: 'Illustrative offshore drilling floor',
  marine: 'Illustrative vessel alongside offshore infrastructure',
  engineers: 'Illustrative engineers inspecting offshore equipment',
  'jackup-offshore': 'Illustrative offshore jack-up drilling rig',
  'installation-vessel': 'Illustrative construction vessel and offshore platform jacket'
};

function getBreadcrumbs(path, data, service) {
  if (path === '/') return [['/', 'Home']];
  const parents = [['/', 'Home']];
  if (service) parents.push(['/services', 'Services']);
  if (path.startsWith('/news/')) parents.push(['/news', 'News & events']);
  if (path.startsWith('/projects/')) parents.push(['/projects', 'Projects']);
  if (path === '/hse') parents.push(['/sustainability', 'Sustainability']);
  return [...parents, [path, data.title]];
}

function searchHead(path, title, description, { origin, data, breadcrumbs, service, article }) {
  if (path === '/404') return '<meta name="robots" content="noindex">';
  const canonical = origin + path;
  const editorialImage = getPageMedia(path).photo;
  const name = data.photo || editorialImage?.name || commonImage;
  const [width, height] = photoSize(name);
  const photo = {
    url: origin + '/assets/' + name + '.jpg',
    alt: data.photo ? coverDescriptions[name] : editorialImage?.alt || coverDescriptions[name]
  };
  const tags = {
    'og:type': article ? 'article' : 'website',
    'og:site_name': 'Rossi Energy',
    'og:locale': 'en_US',
    'og:url': canonical,
    'og:title': title,
    'og:description': description,
    'og:image': photo.url,
    'og:image:type': 'image/jpeg',
    'og:image:width': width,
    'og:image:height': height,
    'og:image:alt': photo.alt
  };
  const card = {
    'twitter:card': 'summary_large_image',
    'twitter:title': title,
    'twitter:description': description,
    'twitter:image': photo.url,
    'twitter:image:alt': photo.alt
  };
  const meta = (entries, attribute) => Object.entries(entries).map(([field, value]) =>
    `<meta ${attribute}="${field}" content="${escapeHtml(value)}">`).join('\n    ');
  const schema = buildStructuredData({ origin, path, title: data.title, description, photo, breadcrumbs, address: headquarters, service, article });
  return `<link rel="canonical" href="${escapeHtml(canonical)}">
    ${meta(tags, 'property')}
    ${meta(card, 'name')}
    <script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`;
}

export function renderPage(path, data, { origin = defaultSiteOrigin, feed = '', inquiryAvailable = true } = {}) {
  const [title, description] = searchPages.get(path) || [data.title + ' | Rossi Energy', data.description];
  const service = services.find(item => item.path === path);
  const article = newsArticles.find(item => item.path === path);
  const breadcrumbs = getBreadcrumbs(path, data, service);
  const crumbLinks = breadcrumbs.slice(0, -1).map(link).join('');
  const heroSize = photoSize(data.photo);
  const heroImage = data.photo ? `<img src="/assets/${data.photo}.jpg" alt="" width="${heroSize[0]}" height="${heroSize[1]}" fetchpriority="high">` : '';
  const heading = path === '/' ? '' : `<section class="page-hero${data.photo ? ' page-hero-photo' : ''}">${heroImage}<div class="frame"><nav class="breadcrumb" aria-label="Breadcrumb">${crumbLinks}<span aria-current="page">${escapeHtml(data.title)}</span></nav><h1>${escapeHtml(data.title)}</h1><p>${escapeHtml(data.description)}</p></div></section>`;
  const content = renderSupportingContent(path);
  const withContent = data.body.includes('<!-- PAGE_CONTENT -->')
    ? data.body.replace('<!-- PAGE_CONTENT -->', content)
    : data.body + content;
  const body = withContent.replace('<!-- INDUSTRY_FEED -->', feed)
    .replace('<form id="rfq" action="/api/inquiries" method="post">', match => inquiryAvailable
      ? match
      : match + '<p class="inquiry-notice" role="note">Online inquiry delivery is temporarily unavailable.</p>')
    .replace(/\bsrc="assets\//g, 'src="/assets/').replace('class="hero" id="top"', 'class="hero"');
  const seoHead = searchHead(path, title, description, { origin, data, breadcrumbs, service, article });
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="${escapeHtml(description)}"><meta name="theme-color" content="#0a192f"><title>${escapeHtml(title)}</title>
    ${seoHead}
    <link rel="icon" href="/mark.svg" type="image/svg+xml"><link rel="stylesheet" href="/styles.css"><script src="/site.js" defer></script>
    </head><body id="top">${header(path)}<main id="main">${heading}${body}</main>${footer()}${cookieNotice}</body></html>`;
}

export const notFound = page('Page not found', 'The page you requested may have moved.', guide([['/', 'Return to the homepage'], ['/contact', 'Contact us']], 'Find your way back'));
