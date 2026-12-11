const photos = {
  'jackup-offshore': {
    alt: 'Jack-up drilling rig with lattice legs above blue water',
    caption: 'Jack-up structures combine drilling systems with elevating legs designed for a defined operating environment.'
  },
  'weld-inspection': {
    alt: 'Welder in protective equipment beside a heavy structural steel joint',
    caption: 'Inspection access and traceability are planned into structural fabrication.'
  },
  'drill-floor': {
    alt: 'Offshore drill floor with pipe-handling equipment and structural steelwork',
    caption: 'Drill-floor layout links equipment movement, maintenance access and deck loads.'
  },
  'wellhead-test': {
    alt: 'Technicians examining a wellhead assembly and gauges in a test bay',
    caption: 'Wellhead equipment is assessed against its interfaces and the approved operating basis.'
  },
  'processing-terminal': {
    alt: 'Industrial processing terminal with steel pipe racks and vertical equipment columns',
    caption: 'Processing facilities depend on coordinated piping, utilities and equipment interfaces.'
  },
  'engineering-review': {
    alt: 'Engineers in hard hats reviewing documents beside industrial pipework',
    caption: 'Field reviews check drawing assumptions against access, clearances and upstream connections.'
  },
  'installation-vessel': {
    alt: 'Offshore construction vessel working beside a platform jacket',
    caption: 'Vessel arrangement and offshore handling constraints shape the installation plan.'
  },
  'subsea-manifold': {
    alt: 'Subsea manifold and lifting frame staged on a vessel deck',
    caption: 'Subsea structures are prepared for handling, transport and installation as separate work stages.'
  },
  'safety-briefing': {
    alt: 'Workers in protective equipment talking on an offshore deck',
    caption: 'Pre-work briefings clarify responsibilities and confirm the controls needed for the task.'
  },
  'offshore-transit': {
    alt: 'Support vessel and offshore platform on calm water at dawn',
    caption: 'Offshore logistics connect shore bases, support vessels and field operations.'
  }
};

const editorialPhoto = {
  '/': 'processing-terminal',
  '/about': 'engineering-review',
  '/capabilities': 'jackup-offshore',
  '/rig-construction': 'weld-inspection',
  '/upstream-operations': 'wellhead-test',
  '/epc': 'processing-terminal',
  '/subsea-marine': 'subsea-manifold',
  '/projects': 'jackup-offshore',
  '/hse': 'safety-briefing',
  '/sustainability': 'offshore-transit',
  '/news': 'installation-vessel',
  '/news/events': 'processing-terminal',
  '/news/financing-power-systems-in-africa': 'engineering-review',
  '/news/iea-december-2026-oil-market-report': 'offshore-transit',
  '/news/buzios-electric-reservoir-control': 'subsea-manifold',
  '/contact': 'engineering-review',
  '/privacy-policy': 'engineering-review',
  '/terms-of-use': 'processing-terminal',
  '/cookie-policy': 'offshore-transit'
};

const projectGallery = {
  '/projects/deepwater-drilling': ['drill-floor', 'wellhead-test'],
  '/projects/modular-fabrication': ['weld-inspection', 'engineering-review'],
  '/projects/platform-installation': ['installation-vessel', 'offshore-transit']
};

export function getPageMedia(path) {
  if (projectGallery[path]) {
    return { gallery: projectGallery[path].map(name => ({ name, ...photos[name] })) };
  }
  const name = editorialPhoto[path];
  return name ? { photo: { name, ...photos[name] } } : {};
}
