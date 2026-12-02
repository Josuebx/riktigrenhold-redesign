export const contact = {
  phone: '70 30 99 44',
  phoneHref: 'tel:+4770309944',
  email: 'post@riktigrenhold.no',
  street: 'Havnegata 10',
  city: '3040 Drammen',
  hours: 'Mandag–lørdag kl. 08–20',
  orgnr: '915 035 167',
};

export type Service = {
  id: string;
  name: string;
  group: 'bedrift' | 'privat';
  lead: string;
  includes: string[];
  incLabel?: string;
  img?: string;
  imgAlt?: string;
  audience: string[];
};

export const services: Service[] = [
  {
    id: 'kontorvask',
    name: 'Kontorvask',
    group: 'bedrift',
    lead: 'Et rent og ryddig kontor hver uke, med fast renholder og en kontaktperson som følger opp kvaliteten.',
    includes: [
      'Rengjøring av pulter og alle flater',
      'Rengjøring av fellesområder',
      'Skånsom rengjøring av PC-er, tastaturer og annet elektronisk utstyr',
      'Vask av gulv, kjøkken og toaletter',
      'Tømming av søppel',
      'Påfyll av papir, såpe og hygieneartikler',
      'Vindusvask og tepperens etter avtale',
    ],
    img: '/media/svc-kontor-900.webp',
    imgAlt: 'Renholder fra Riktig Renhold tørker støv av en arbeidsplass med tastatur og skjerm',
    audience: ['Bedrift'],
  },
  {
    id: 'daglig-renhold',
    name: 'Daglig renhold',
    group: 'bedrift',
    lead: 'Daglig renhold etter en fast plan som passer arbeidsdagen deres, med fast renholder og en kontaktperson som følger opp kvaliteten.',
    incLabel: 'Vi tar daglig renhold for',
    includes: ['Kontorer', 'Barnehager', 'Kjøpesentre', 'Treningssentre', 'Restauranter', 'Helseinstitusjoner'],
    img: '/media/svc-daglig-900.webp',
    imgAlt: 'Renholder vasker gulvet i en kontorgang med glassvegger',
    audience: ['Bedrift', 'Barnehage og skole'],
  },
  {
    id: 'trappevask',
    name: 'Trappevask',
    group: 'bedrift',
    lead: 'Trappevask for borettslag, sameier og aksjelag, som fast avtale eller engangsoppdrag. Styret eller forvalteren får ett skriftlig tilbud å ta stilling til.',
    includes: [
      'Feiing og vask av trapper og reposer',
      'Tørking av gelendere og rekkverk',
      'Inngangsdører, inngangsparti og matter',
      'Fellesarealer som kjellerganger og vaskerom etter avtale',
      'Samme renholder fra gang til gang',
      'Egen kontaktperson for styret',
    ],
    img: '/media/svc-trapp-900.webp',
    imgAlt: 'Renholder vasker en trappeoppgang i et boligbygg',
    audience: ['Borettslag og sameie'],
  },
  {
    id: 'byggvask',
    name: 'Byggvask',
    group: 'bedrift',
    lead: 'Byggvask når bygget eller boligen er ferdig, slik at lokalet er klart til bruk, innflytting eller visning.',
    includes: [
      'Vegger og tak',
      'Kjøkken og bad',
      'Vinduer og karmer',
      'Fellesarealer',
      'Fjerning av byggestøv, smuss og byggrester',
      'Rengjøringsmidler tilpasset materialene',
    ],
    img: '/media/svc-bygg-900.webp',
    imgAlt: 'Arbeider på en lift ved en murvegg på et nytt bygg',
    audience: ['Bedrift'],
  },
  {
    id: 'vindusvask',
    name: 'Vindusvask',
    group: 'bedrift',
    lead: 'Grundig vindusvask innvendig og utvendig, så lokalene får mer lys og gir et bedre inntrykk.',
    includes: [
      'Innvendig vindusvask',
      'Utvendig vindusvask',
      'Glass, rammer og karmer',
      'Moderne metoder uten striper',
      'Jevnlig vindusvask sammen med kontorvask',
    ],
    img: '/media/svc-vindu-900.webp',
    imgAlt: 'Renholder vasker vinduer i høyden med teleskopstang',
    audience: ['Bedrift', 'Borettslag og sameie'],
  },
  {
    id: 'barnehagevask',
    name: 'Barnehage og skole',
    group: 'bedrift',
    lead: 'Renhold av barnehage og skole med fast renholder og en renholdsplan som følger hverdagen, feriene og hygienerutinene deres.',
    includes: [
      'Gulv, toaletter, stellerom og kjøkken',
      'Lekerom, klasserom og garderober',
      'Dørhåndtak, håndvasker og flater i barnehøyde',
      'Jevnlig rengjøring av kosedyr, tepper og myke flater',
      'Hovedrengjøring og boning av gulv i feriene',
      'Milde, miljøvennlige produkter',
    ],
    audience: ['Barnehage og skole'],
  },
  {
    id: 'hovedrengjoring',
    name: 'Hovedrengjøring',
    group: 'bedrift',
    lead: 'Hovedrengjøring og nedvask som fjerner støvet, smusset og bakteriene som har samlet seg over tid, der det daglige renholdet ikke når.',
    includes: [
      'Tak og vegger',
      'Vinduer',
      'Ventiler og lysarmaturer',
      'Dører, karmer og fotlister',
      'Kjøkken og bad, med desinfisering',
      'Miljøvennlige produkter',
    ],
    img: '/media/gulv-900.webp',
    imgAlt: 'Renholder mopper et stort kontorgulv',
    audience: ['Bedrift', 'Barnehage og skole'],
  },
  {
    id: 'skuring-og-boning',
    name: 'Skuring og boning av gulv',
    group: 'bedrift',
    lead: 'Skuring og boning gir gulvet glansen tilbake og en beskyttende hinne mot ny slitasje. Vi avtaler tidspunktet slik at gulvet får tørke i fred.',
    includes: [
      'Grundig rengjøring og skuring av gulvet',
      'Boning, som gir en beskyttende hinne mot slitasje',
      'Gulv med mye gangtrafikk',
      'Barnehager, skoler, butikker og trappeoppganger',
      'Tidspunkt og intervall avtales på befaringen',
    ],
    img: '/media/svc-gulv-900.webp',
    imgAlt: 'Renholder skurer et tregulv med gulvmaskin',
    audience: ['Bedrift', 'Borettslag og sameie', 'Barnehage og skole'],
  },
  {
    id: 'brakkevask',
    name: 'Brakkevask',
    group: 'bedrift',
    lead: 'Rene brakker for mannskapet, fra byggestart til ferdig prosjekt: bad, kjøkken, oppholdsrom og soverom, med påfyll av hygieneartikler.',
    includes: [
      'Bad og sanitærutstyr',
      'Kjøkken og kjøkkenflater',
      'Oppholdsrom og fellesarealer',
      'Soverom',
      'Påfyll av hygieneartikler og bytte av matter etter behov',
      'Desinfiserende og miljøvennlige produkter',
    ],
    audience: ['Bedrift'],
  },
  {
    id: 'flyttevask',
    name: 'Flyttevask',
    group: 'privat',
    lead: 'Flyttevask når du flytter ut, slik at du leverer boligen ren til ny eier eller leietaker. Du får et skriftlig tilbud med pris etter en gratis befaring.',
    includes: [
      'Kjøkken med skap, skuffer og hvitevarer',
      'Bad med dusj, toalett, servant og sluk',
      'Gulv, lister, dører og karmer i alle rom',
      'Vinduer og vinduskarmer',
      'Innholdet avtales på befaringen og står i tilbudet',
    ],
    audience: ['Privat'],
  },
  {
    id: 'visningsvask',
    name: 'Visningsvask',
    group: 'privat',
    lead: 'Visningsvask før visning og salg, så boligen er ren og innbydende når kjøperne kommer.',
    includes: ['Kjøkken og bad', 'Gulv og flater i alle rom', 'Vinduer etter avtale', 'Innholdet avtales på befaringen'],
    audience: ['Privat'],
  },
];

export const bransjer = [
  'Renhold for bedrifter',
  'Renhold av barnehage og skole',
  'Renhold av legekontor og tannlegekontor',
  'Renhold for regnskapskontor og advokatkontor',
  'Trappevask for borettslag og sameie',
];

export const omrader = [
  { name: 'Oslo', towns: 'Kontorvask, byggvask og flyttevask i Oslo', img: '/media/omrade-oslo-900.webp', alt: 'Operahuset i Oslo speiler seg i vannet' },
  { name: 'Akershus', towns: 'Bærum, Asker, Lørenskog, Ski og Jessheim', img: '/media/omrade-akershus-900.webp', alt: 'Utsikt over bebyggelse i Akershus' },
  { name: 'Drammen og Buskerud', towns: 'Drammen, Lier, Kongsberg og Hønefoss', img: '/media/omrade-drammen-900.webp', alt: 'Drammenselva og Drammen sentrum sett ovenfra' },
  { name: 'Vestfold', towns: 'Tønsberg, Horten, Sandefjord og Larvik', img: '/media/omrade-vestfold-900.webp', alt: 'Seilbåter ved brygga i Tønsberg' },
  { name: 'Østfold', towns: 'Fredrikstad, Sarpsborg, Halden og Moss', img: '/media/omrade-ostfold-900.webp', alt: 'Torget i Gamlebyen i Fredrikstad' },
];
