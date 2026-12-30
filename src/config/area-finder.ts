/**
 * /areas/ finder tabs from the Southside Master Brief.
 * Every linked suburb must already exist in site-data.json.
 */
export type AreaFinderTab = {
  key: string;
  label: string;
  /** Suburb slugs with live pages */
  slugs: string[];
  /** Nearby places we clean without a dedicated page (plain-text chips, not links) */
  alsoClean: string[];
};

export const areaFinderTabs: AreaFinderTab[] = [
  {
    key: 'southside',
    label: 'Southside',
    slugs: ['parkinson', 'calamvale', 'algester', 'drewvale', 'sunnybank-hills', 'pallara'],
    alsoClean: ['Stretton', 'Kuraby', 'Runcorn', 'Robertson', 'Macgregor'],
  },
  {
    key: 'logan',
    label: 'Logan',
    slugs: ['browns-plains', 'regents-park', 'park-ridge'],
    alsoClean: ['Hillcrest', 'Crestmead', 'Marsden', 'Boronia Heights', 'Heritage Park'],
  },
  {
    key: 'south-west',
    label: 'South-West',
    slugs: ['acacia-ridge', 'durack', 'forest-lake'],
    alsoClean: ['Heathwood', 'Doolandella', 'Inala', 'Willawong', 'Oxley'],
  },
  {
    key: 'northside',
    label: 'Northside & Moreton Bay',
    slugs: [
      'brisbane-city',
      'fortitude-valley',
      'new-farm',
      'newstead',
      'bowen-hills',
      'windsor',
      'albion',
      'ascot',
      'hamilton',
      'nundah',
      'wavell-heights',
      'kedron',
      'chermside',
      'aspley',
      'carseldine',
      'bracken-ridge',
      'north-lakes',
      'stafford',
      'everton-park',
      'mitchelton',
      'arana-hills',
      'kallangur',
      'petrie',
      'strathpine',
      'murrumba-downs',
      'albany-creek',
    ],
    alsoClean: ['Sandgate', 'Deagon', 'Zillmere', 'Geebung', 'Clayfield'],
  },
  {
    key: 'other',
    label: 'Other areas',
    slugs: ['redbank-plains', 'goodna', 'springfield-lakes', 'ripley'],
    alsoClean: ['Springfield', 'Brookwater', 'Augustine Heights', 'Camira'],
  },
];

/** All 12 Southside suburb cards for the homepage areas block. */
export const homeSouthsideSlugs = [
  'parkinson',
  'calamvale',
  'algester',
  'drewvale',
  'sunnybank-hills',
  'pallara',
  'browns-plains',
  'regents-park',
  'park-ridge',
  'acacia-ridge',
  'durack',
  'forest-lake',
] as const;

/** Cards visible before "Show all [region] suburbs". */
export const areaFinderVisibleCount = 6;
