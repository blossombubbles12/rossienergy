export const defaultSiteOrigin = 'https://rossienergy.vercel.app';

export const searchPages = new Map([
  ['/', ['Oil & Gas Infrastructure and Rig Engineering | Rossi Energy', 'Rossi Energy provides offshore and onshore rig construction, upstream field operations, EPC delivery, and subsea engineering for energy infrastructure projects.']],
  ['/about', ['About Rossi Energy and Founder Robert Rossi', 'Meet Robert Rossi, Founder and CEO of Rossi Energy, and learn how the Brooklyn-based company coordinates oil and gas engineering, fabrication and field operations.']],
  ['/services', ['Oil & Gas Engineering Services | Rossi Energy', 'Compare Rossi Energy’s oil and gas engineering services for rig fabrication, upstream drilling support, EPC delivery, subsea systems and marine installation.']],
  ['/rig-construction', ['Offshore & Onshore Rig Construction | Rossi Energy', 'Explore offshore and onshore rig construction, heavy steel fabrication, jack-up and semi-submersible rig integration, and modular drilling packages.']],
  ['/upstream-operations', ['Upstream Drilling & Field Operations | Rossi Energy', 'Review upstream drilling and field operations support for wellhead interfaces, rig mobilization, equipment readiness and production surveillance.']],
  ['/epc', ['Oil & Gas EPC Engineering & Construction | Rossi Energy', 'Explore engineering, procurement and construction services for refineries, pipelines and processing terminals, including vendor coordination and commissioning support.']],
  ['/subsea-marine', ['Subsea Engineering & Marine Installation | Rossi Energy', 'Explore subsea and marine engineering for deepwater risers, subsea manifolds, offshore platform installation, vessel interfaces and survey coordination.']],
  ['/projects', ['Oil & Gas Projects and Rig Case Studies | Rossi Energy', 'Explore illustrative oil and gas engineering case studies on deepwater drilling packages, offshore module fabrication and platform installation campaigns.']],
  ['/projects/deepwater-drilling', ['Deepwater Drilling Package Case Study | Rossi Energy', 'An illustrative deepwater drilling package case study covering drill-floor layout, equipment and utilities, and system testing and commissioning interfaces.']],
  ['/projects/modular-fabrication', ['Offshore Modular Steel Fabrication Case Study | Rossi Energy', 'An illustrative offshore module fabrication case study covering structural steel traceability, weld inspection, dimensional surveys and loadout readiness.']],
  ['/projects/platform-installation', ['Offshore Platform Installation Case Study | Rossi Energy', 'An illustrative offshore jacket installation case study covering vessel selection, marine transport, lifting constraints, offshore placement and survey handover.']],
  ['/hse', ['Oil & Gas Health, Safety & Environment | Rossi Energy', 'Review Rossi Energy’s HSE approach for oil and gas projects, including permit-to-work controls, barrier verification, contractor coordination and operational assurance.']],
  ['/sustainability', ['Oil & Gas Sustainability and Environmental Planning | Rossi Energy', 'Explore how Rossi Energy approaches environmental project planning for offshore campaigns, including fuel use, emissions accounting, waste and resource efficiency.']],
  ['/news', ['Oil & Gas Industry News and Events | Rossi Energy', 'Read oil and gas industry news, offshore technology coverage, energy infrastructure events and automatically refreshed headlines from the EIA.']],
  ['/news/events', ['Energy Infrastructure Events and Briefings | Rossi Energy', 'Find energy infrastructure events, oil market report releases and industry workshops with organizer links for agendas, access information and updates.']],
  ['/news/financing-power-systems-in-africa', ['IEA Workshop on Financing African Power Systems | Rossi Energy', 'Read about the IEA’s December 2026 workshop on financing African power systems, including transmission investment, grid planning and electricity access.']],
  ['/news/iea-december-2026-oil-market-report', ['December 2026 IEA Oil Market Report | Rossi Energy', 'Read about the December 2026 IEA Oil Market Report release and its treatment of global oil supply, demand, inventories and refining activity.']],
  ['/news/buzios-electric-reservoir-control', ['Búzios Electric Subsea Reservoir Control | Rossi Energy', 'See what SLB and Petrobras reported about electrically controlled subsea completions at Brazil’s Búzios field, including interval control valves and downhole gauges.']],
  ['/contact', ['Contact Rossi Energy | Rig Chartering & EPC Inquiries', 'Find Rossi Energy’s Brooklyn, New York headquarters and see what to prepare for rig chartering, EPC tenders, joint ventures and other commercial inquiries.']],
  ['/privacy-policy', ['Website Privacy Policy | Rossi Energy', 'Learn how Rossi Energy handles information submitted through its website and commercial inquiry form, and how to make a privacy request.']],
  ['/terms-of-use', ['Website Terms of Use | Rossi Energy', 'Read Rossi Energy’s website terms for using site materials, technical examples and external links, and submitting commercial inquiries.']],
  ['/cookie-policy', ['Cookie Policy and Browser Storage | Rossi Energy', 'See how the Rossi Energy website stores your cookie preference, when the notice reappears, and how to reset your settings.']]
]);

const pageTypes = {
  '/about': 'AboutPage',
  '/contact': 'ContactPage',
  '/services': 'CollectionPage',
  '/projects': 'CollectionPage',
  '/news': 'CollectionPage',
  '/news/events': 'CollectionPage'
};

export function buildStructuredData({ origin, path, title, description, photo, breadcrumbs, address, service, article }) {
  const url = origin + path;
  const websiteId = origin + '/#website';
  const business = { '@id': origin + '/#organization' };
  const founder = { '@id': origin + '/about#leadership' };
  const webPageId = url + '#webpage';
  const webPage = {
    '@type': pageTypes[path] || 'WebPage',
    '@id': webPageId,
    url,
    name: title,
    description,
    inLanguage: 'en',
    isPartOf: { '@id': websiteId },
    primaryImageOfPage: { '@type': 'ImageObject', url: photo.url, caption: photo.alt }
  };
  const graph = [webPage];

  if (path === '/' || path === '/about') {
    graph.push(
      { '@type': 'WebSite', '@id': websiteId, url: origin + '/', name: 'Rossi Energy', publisher: business, inLanguage: 'en' },
      {
        '@type': 'Organization', ...business, name: 'Rossi Energy', url: origin + '/',
        logo: { '@type': 'ImageObject', url: origin + '/mark.svg', width: 256, height: 256 },
        address: { '@type': 'PostalAddress', ...address },
        founder
      },
      {
        '@type': 'Person', ...founder, name: 'Robert Rossi', jobTitle: 'Founder & CEO',
        url: origin + '/about#leadership', image: origin + '/assets/robert-rossi.jpg', worksFor: business
      }
    );
    webPage.about = business;
  }
  if (breadcrumbs.length > 1) {
    const breadcrumbId = url + '#breadcrumbs';
    webPage.breadcrumb = { '@id': breadcrumbId };
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': breadcrumbId,
      itemListElement: breadcrumbs.map(([target, name], index) => ({
        '@type': 'ListItem', position: index + 1, name, item: origin + target
      }))
    });
  }
  if (service) {
    const serviceId = url + '#service';
    webPage.mainEntity = { '@id': serviceId };
    graph.push({
      '@type': 'Service', '@id': serviceId, url, name: service.title,
      description, serviceType: service.title, provider: business
    });
  }
  if (article) {
    const articleId = url + '#article';
    webPage.mainEntity = { '@id': articleId };
    graph.push({
      '@type': 'Article', '@id': articleId, url, headline: article.title, description,
      articleSection: article.category, image: photo.url, inLanguage: 'en',
      publisher: business, citation: article.url, mainEntityOfPage: { '@id': webPageId }
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
