// GENERATED FILE. Do not edit by hand.
// Source: data/plants.raw.json. Regenerate with `npm run build:data`.

export type CategorySlug =
  | "palms"
  | "trees"
  | "shrubs"
  | "ground-covers"
  | "climbers"
  | "fruit-trees"
  | "succulents"
  | "grasses"
  | "herbs"
  | "shaped-plants"
  | "aquatics"
  | "seasonal"
  | "indigenous-plants-of-uae";

export type SpecType = "palm" | "tree" | "shrub" | "groundcover" | "other";

export type Plant = {
  id: string;
  code: string;
  name: string;
  botanical: string;
  commonName?: string;
  variant?: string;
  swatch?: string;
  category: CategorySlug;
  isNative: boolean;
  specType: SpecType;
  groupKey: string;
  synonyms: string[];
};

export type Category = {
  slug: CategorySlug;
  name: string;
  description: string;
  code: string;
  specType: SpecType;
  count: number;
};

export type PlantGroup = {
  key: string;
  category: CategorySlug;
  groupKey: string;
  botanical: string;
  commonName?: string;
  plantIds: string[];
};

export const PLANTS: Plant[] = [
  {
    "id": "palms-archontophoenix-alexandrae-1",
    "code": "PAL-001",
    "name": "Archontophoenix alexandrae",
    "botanical": "Archontophoenix alexandrae",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "archontophoenix alexandrae",
    "synonyms": []
  },
  {
    "id": "palms-bismarckia-nobilis-2",
    "code": "PAL-002",
    "name": "Bismarckia nobilis",
    "botanical": "Bismarckia nobilis",
    "commonName": "Bismarck palm",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "bismarckia nobilis",
    "synonyms": [
      "bismarck palm"
    ]
  },
  {
    "id": "palms-brahea-armata-3",
    "code": "PAL-003",
    "name": "Brahea armata",
    "botanical": "Brahea armata",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "brahea armata",
    "synonyms": []
  },
  {
    "id": "palms-butia-capitata-4",
    "code": "PAL-004",
    "name": "Butia capitata",
    "botanical": "Butia capitata",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "butia capitata",
    "synonyms": []
  },
  {
    "id": "palms-carpentaria-acuminata-5",
    "code": "PAL-005",
    "name": "Carpentaria acuminata",
    "botanical": "Carpentaria acuminata",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "carpentaria acuminata",
    "synonyms": []
  },
  {
    "id": "palms-caryota-mitis-6",
    "code": "PAL-006",
    "name": "Caryota mitis",
    "botanical": "Caryota mitis",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "caryota mitis",
    "synonyms": []
  },
  {
    "id": "palms-chamaedorea-elegans-7",
    "code": "PAL-007",
    "name": "Chamaedorea elegans",
    "botanical": "Chamaedorea elegans",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "chamaedorea elegans",
    "synonyms": []
  },
  {
    "id": "palms-chamaerops-humilis-8",
    "code": "PAL-008",
    "name": "Chamaerops humilis",
    "botanical": "Chamaerops humilis",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "chamaerops humilis",
    "synonyms": []
  },
  {
    "id": "palms-chrysalidocarpus-lucubensis-9",
    "code": "PAL-009",
    "name": "Chrysalidocarpus lucubensis",
    "botanical": "Chrysalidocarpus lucubensis",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "chrysalidocarpus lucubensis",
    "synonyms": []
  },
  {
    "id": "palms-chrysalidocarpus-lutescens-10",
    "code": "PAL-010",
    "name": "Chrysalidocarpus lutescens",
    "botanical": "Chrysalidocarpus lutescens",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "chrysalidocarpus lutescens",
    "synonyms": []
  },
  {
    "id": "palms-cocos-nucifera-11",
    "code": "PAL-011",
    "name": "Cocos nucifera",
    "botanical": "Cocos nucifera",
    "commonName": "Coconut palm",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "cocos nucifera",
    "synonyms": [
      "coconut palm"
    ]
  },
  {
    "id": "palms-copernicia-alba-12",
    "code": "PAL-012",
    "name": "Copernicia alba",
    "botanical": "Copernicia alba",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "copernicia alba",
    "synonyms": []
  },
  {
    "id": "palms-copernicia-prunifera-13",
    "code": "PAL-013",
    "name": "Copernicia prunifera",
    "botanical": "Copernicia prunifera",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "copernicia prunifera",
    "synonyms": []
  },
  {
    "id": "palms-cycas-revoluta-14",
    "code": "PAL-014",
    "name": "Cycas revoluta",
    "botanical": "Cycas revoluta",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "cycas revoluta",
    "synonyms": []
  },
  {
    "id": "palms-cycas-circinalis-15",
    "code": "PAL-015",
    "name": "Cycas circinalis",
    "botanical": "Cycas circinalis",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "cycas circinalis",
    "synonyms": []
  },
  {
    "id": "palms-date-palm-16",
    "code": "PAL-016",
    "name": "Date Palm 'Barhee'",
    "botanical": "Date Palm",
    "variant": "Barhee",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "date palm",
    "synonyms": []
  },
  {
    "id": "palms-date-palm-17",
    "code": "PAL-017",
    "name": "Date Palm 'Khalas'",
    "botanical": "Date Palm",
    "variant": "Khalas",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "date palm",
    "synonyms": []
  },
  {
    "id": "palms-date-palm-18",
    "code": "PAL-018",
    "name": "Date Palm 'Khanezi'",
    "botanical": "Date Palm",
    "variant": "Khanezi",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "date palm",
    "synonyms": []
  },
  {
    "id": "palms-date-palm-19",
    "code": "PAL-019",
    "name": "Date Palm 'Lulu'",
    "botanical": "Date Palm",
    "variant": "Lulu",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "date palm",
    "synonyms": []
  },
  {
    "id": "palms-dypsis-cabadae-20",
    "code": "PAL-020",
    "name": "Dypsis cabadae",
    "botanical": "Dypsis cabadae",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "dypsis cabadae",
    "synonyms": []
  },
  {
    "id": "palms-dypsis-deranii-21",
    "code": "PAL-021",
    "name": "Dypsis deranii",
    "botanical": "Dypsis deranii",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "dypsis deranii",
    "synonyms": []
  },
  {
    "id": "palms-hyophorbe-lagenicaulis-22",
    "code": "PAL-022",
    "name": "Hyophorbe lagenicaulis",
    "botanical": "Hyophorbe lagenicaulis",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "hyophorbe lagenicaulis",
    "synonyms": []
  },
  {
    "id": "palms-latania-loddigesii-23",
    "code": "PAL-023",
    "name": "Latania loddigesii",
    "botanical": "Latania loddigesii",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "latania loddigesii",
    "synonyms": []
  },
  {
    "id": "palms-latania-lontaroides-24",
    "code": "PAL-024",
    "name": "Latania lontaroides",
    "botanical": "Latania lontaroides",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "latania lontaroides",
    "synonyms": []
  },
  {
    "id": "palms-latania-verschaffeltii-25",
    "code": "PAL-025",
    "name": "Latania verschaffeltii",
    "botanical": "Latania verschaffeltii",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "latania verschaffeltii",
    "synonyms": []
  },
  {
    "id": "palms-livistona-chinensis-26",
    "code": "PAL-026",
    "name": "Livistona chinensis",
    "botanical": "Livistona chinensis",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "livistona chinensis",
    "synonyms": []
  },
  {
    "id": "palms-livistona-decipiens-27",
    "code": "PAL-027",
    "name": "Livistona decipiens",
    "botanical": "Livistona decipiens",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "livistona decipiens",
    "synonyms": []
  },
  {
    "id": "palms-livistona-rotundifolia-28",
    "code": "PAL-028",
    "name": "Livistona rotundifolia",
    "botanical": "Livistona rotundifolia",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "livistona rotundifolia",
    "synonyms": []
  },
  {
    "id": "palms-neodypsis-decaryi-29",
    "code": "PAL-029",
    "name": "Neodypsis decaryi",
    "botanical": "Neodypsis decaryi",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "neodypsis decaryi",
    "synonyms": []
  },
  {
    "id": "palms-paurotis-wrightii-30",
    "code": "PAL-030",
    "name": "Paurotis wrightii",
    "botanical": "Paurotis wrightii",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "paurotis wrightii",
    "synonyms": []
  },
  {
    "id": "palms-phoenix-canariensis-31",
    "code": "PAL-031",
    "name": "Phoenix canariensis",
    "botanical": "Phoenix canariensis",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "phoenix canariensis",
    "synonyms": []
  },
  {
    "id": "palms-phoenix-dactylifera-32",
    "code": "PAL-032",
    "name": "Phoenix dactylifera",
    "botanical": "Phoenix dactylifera",
    "commonName": "Date palm",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "phoenix dactylifera",
    "synonyms": [
      "date palm",
      "date palms",
      "nakhl",
      "nakhla"
    ]
  },
  {
    "id": "palms-phoenix-reclinata-33",
    "code": "PAL-033",
    "name": "Phoenix reclinata",
    "botanical": "Phoenix reclinata",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "phoenix reclinata",
    "synonyms": []
  },
  {
    "id": "palms-phoenix-roebelenii-34",
    "code": "PAL-034",
    "name": "Phoenix roebelenii",
    "botanical": "Phoenix roebelenii",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "phoenix roebelenii",
    "synonyms": []
  },
  {
    "id": "palms-pritchardia-pacifica-35",
    "code": "PAL-035",
    "name": "Pritchardia pacifica",
    "botanical": "Pritchardia pacifica",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "pritchardia pacifica",
    "synonyms": []
  },
  {
    "id": "palms-ptychosperma-macarthurii-36",
    "code": "PAL-036",
    "name": "Ptychosperma macarthurii",
    "botanical": "Ptychosperma macarthurii",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "ptychosperma macarthurii",
    "synonyms": []
  },
  {
    "id": "palms-ravenala-madagascariensis-37",
    "code": "PAL-037",
    "name": "Ravenala madagascariensis",
    "botanical": "Ravenala madagascariensis",
    "commonName": "Traveller's palm",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "ravenala madagascariensis",
    "synonyms": [
      "travelers palm",
      "travellers palm"
    ]
  },
  {
    "id": "palms-ravenea-rivularis-38",
    "code": "PAL-038",
    "name": "Ravenea rivularis",
    "botanical": "Ravenea rivularis",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "ravenea rivularis",
    "synonyms": []
  },
  {
    "id": "palms-rhapis-excelsa-39",
    "code": "PAL-039",
    "name": "Rhapis excelsa",
    "botanical": "Rhapis excelsa",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "rhapis excelsa",
    "synonyms": []
  },
  {
    "id": "palms-rhapis-humilis-40",
    "code": "PAL-040",
    "name": "Rhapis humilis",
    "botanical": "Rhapis humilis",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "rhapis humilis",
    "synonyms": []
  },
  {
    "id": "palms-roystonea-regia-41",
    "code": "PAL-041",
    "name": "Roystonea regia",
    "botanical": "Roystonea regia",
    "commonName": "Royal palm",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "roystonea regia",
    "synonyms": [
      "royal palm"
    ]
  },
  {
    "id": "palms-sabal-palmetto-42",
    "code": "PAL-042",
    "name": "Sabal palmetto",
    "botanical": "Sabal palmetto",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "sabal palmetto",
    "synonyms": []
  },
  {
    "id": "palms-strelitzia-nicolai-43",
    "code": "PAL-043",
    "name": "Strelitzia nicolai",
    "botanical": "Strelitzia nicolai",
    "commonName": "Giant bird of paradise",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "strelitzia nicolai",
    "synonyms": [
      "giant bird of paradise"
    ]
  },
  {
    "id": "palms-strelitzia-reginae-44",
    "code": "PAL-044",
    "name": "Strelitzia reginae",
    "botanical": "Strelitzia reginae",
    "commonName": "Bird of paradise",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "strelitzia reginae",
    "synonyms": [
      "bird of paradise"
    ]
  },
  {
    "id": "palms-syagrus-romanzoffiana-45",
    "code": "PAL-045",
    "name": "Syagrus romanzoffiana",
    "botanical": "Syagrus romanzoffiana",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "syagrus romanzoffiana",
    "synonyms": []
  },
  {
    "id": "palms-thrinax-floridiana-46",
    "code": "PAL-046",
    "name": "Thrinax floridiana",
    "botanical": "Thrinax floridiana",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "thrinax floridiana",
    "synonyms": []
  },
  {
    "id": "palms-veitchia-merrillii-47",
    "code": "PAL-047",
    "name": "Veitchia merrillii",
    "botanical": "Veitchia merrillii",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "veitchia merrillii",
    "synonyms": []
  },
  {
    "id": "palms-washingtonia-filifera-48",
    "code": "PAL-048",
    "name": "Washingtonia filifera",
    "botanical": "Washingtonia filifera",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "washingtonia filifera",
    "synonyms": []
  },
  {
    "id": "palms-washingtonia-robusta-49",
    "code": "PAL-049",
    "name": "Washingtonia robusta",
    "botanical": "Washingtonia robusta",
    "commonName": "Mexican fan palm",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "washingtonia robusta",
    "synonyms": [
      "mexican fan palm"
    ]
  },
  {
    "id": "palms-wodyetia-bifurcata-50",
    "code": "PAL-050",
    "name": "Wodyetia bifurcata",
    "botanical": "Wodyetia bifurcata",
    "commonName": "Foxtail palm",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "wodyetia bifurcata",
    "synonyms": [
      "foxtail palm"
    ]
  },
  {
    "id": "palms-zamia-furfuracea-51",
    "code": "PAL-051",
    "name": "Zamia furfuracea",
    "botanical": "Zamia furfuracea",
    "category": "palms",
    "isNative": false,
    "specType": "palm",
    "groupKey": "zamia furfuracea",
    "synonyms": []
  },
  {
    "id": "trees-acacia-arabica-1",
    "code": "TRE-001",
    "name": "Acacia arabica",
    "botanical": "Acacia arabica",
    "category": "trees",
    "isNative": true,
    "specType": "tree",
    "groupKey": "acacia arabica",
    "synonyms": []
  },
  {
    "id": "trees-acacia-farnesiana-2",
    "code": "TRE-002",
    "name": "Acacia farnesiana",
    "botanical": "Acacia farnesiana",
    "category": "trees",
    "isNative": true,
    "specType": "tree",
    "groupKey": "acacia farnesiana",
    "synonyms": []
  },
  {
    "id": "trees-acacia-stenophylla-3",
    "code": "TRE-003",
    "name": "Acacia stenophylla",
    "botanical": "Acacia stenophylla",
    "category": "trees",
    "isNative": true,
    "specType": "tree",
    "groupKey": "acacia stenophylla",
    "synonyms": []
  },
  {
    "id": "trees-acacia-tortilis-4",
    "code": "TRE-004",
    "name": "Acacia tortilis",
    "botanical": "Acacia tortilis",
    "commonName": "Samr",
    "category": "trees",
    "isNative": true,
    "specType": "tree",
    "groupKey": "acacia tortilis",
    "synonyms": [
      "samr"
    ]
  },
  {
    "id": "trees-albizia-5",
    "code": "TRE-005",
    "name": "Albizia \"Pink Flower\"",
    "botanical": "Albizia",
    "variant": "Pink Flower",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "albizia",
    "synonyms": []
  },
  {
    "id": "trees-albizia-julibrissin-6",
    "code": "TRE-006",
    "name": "Albizia julibrissin",
    "botanical": "Albizia julibrissin",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "albizia julibrissin",
    "synonyms": []
  },
  {
    "id": "trees-albizia-lebbeck-7",
    "code": "TRE-007",
    "name": "Albizia lebbeck",
    "botanical": "Albizia lebbeck",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "albizia lebbeck",
    "synonyms": []
  },
  {
    "id": "trees-alstonia-scholaris-8",
    "code": "TRE-008",
    "name": "Alstonia scholaris",
    "botanical": "Alstonia scholaris",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "alstonia scholaris",
    "synonyms": []
  },
  {
    "id": "trees-araucaria-heterophylla-9",
    "code": "TRE-009",
    "name": "Araucaria heterophylla",
    "botanical": "Araucaria heterophylla",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "araucaria heterophylla",
    "synonyms": []
  },
  {
    "id": "trees-azadirachta-indica-10",
    "code": "TRE-010",
    "name": "Azadirachta indica",
    "botanical": "Azadirachta indica",
    "commonName": "Neem",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "azadirachta indica",
    "synonyms": [
      "neem"
    ]
  },
  {
    "id": "trees-bombax-malabaricum-11",
    "code": "TRE-011",
    "name": "Bombax malabaricum",
    "botanical": "Bombax malabaricum",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "bombax malabaricum",
    "synonyms": []
  },
  {
    "id": "trees-barringtonia-acutangula-12",
    "code": "TRE-012",
    "name": "Barringtonia acutangula",
    "botanical": "Barringtonia acutangula",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "barringtonia acutangula",
    "synonyms": []
  },
  {
    "id": "trees-barringtonia-asiatica-13",
    "code": "TRE-013",
    "name": "Barringtonia asiatica",
    "botanical": "Barringtonia asiatica",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "barringtonia asiatica",
    "synonyms": []
  },
  {
    "id": "trees-bauhinia-blakeana-14",
    "code": "TRE-014",
    "name": "Bauhinia blakeana",
    "botanical": "Bauhinia blakeana",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "bauhinia blakeana",
    "synonyms": []
  },
  {
    "id": "trees-bauhinia-variegata-15",
    "code": "TRE-015",
    "name": "Bauhinia variegata",
    "botanical": "Bauhinia variegata",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "bauhinia variegata",
    "synonyms": []
  },
  {
    "id": "trees-bucida-buceras-16",
    "code": "TRE-016",
    "name": "Bucida buceras",
    "botanical": "Bucida buceras",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "bucida buceras",
    "synonyms": []
  },
  {
    "id": "trees-bursera-simaruba-17",
    "code": "TRE-017",
    "name": "Bursera simaruba",
    "botanical": "Bursera simaruba",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "bursera simaruba",
    "synonyms": []
  },
  {
    "id": "trees-callistemon-viminalis-18",
    "code": "TRE-018",
    "name": "Callistemon viminalis",
    "botanical": "Callistemon viminalis",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "callistemon viminalis",
    "synonyms": []
  },
  {
    "id": "trees-callistemon-viminalis-19",
    "code": "TRE-019",
    "name": "Callistemon viminalis 'Captain Cook'",
    "botanical": "Callistemon viminalis",
    "variant": "Captain Cook",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "callistemon viminalis",
    "synonyms": []
  },
  {
    "id": "trees-callistemon-viminalis-20",
    "code": "TRE-020",
    "name": "Callistemon viminalis 'King Special'",
    "botanical": "Callistemon viminalis",
    "variant": "King Special",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "callistemon viminalis",
    "synonyms": []
  },
  {
    "id": "trees-callistemon-viminalis-21",
    "code": "TRE-021",
    "name": "Callistemon viminalis 'Pink Champagne'",
    "botanical": "Callistemon viminalis",
    "variant": "Pink Champagne",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "callistemon viminalis",
    "synonyms": []
  },
  {
    "id": "trees-calophyllum-inophyllum-22",
    "code": "TRE-022",
    "name": "Calophyllum inophyllum",
    "botanical": "Calophyllum inophyllum",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "calophyllum inophyllum",
    "synonyms": []
  },
  {
    "id": "trees-canarium-commune-23",
    "code": "TRE-023",
    "name": "Canarium commune",
    "botanical": "Canarium commune",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "canarium commune",
    "synonyms": []
  },
  {
    "id": "trees-casuarina-equisetifolia-24",
    "code": "TRE-024",
    "name": "Casuarina equisetifolia",
    "botanical": "Casuarina equisetifolia",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "casuarina equisetifolia",
    "synonyms": []
  },
  {
    "id": "trees-cassia-fistula-25",
    "code": "TRE-025",
    "name": "Cassia fistula",
    "botanical": "Cassia fistula",
    "commonName": "Golden shower",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "cassia fistula",
    "synonyms": [
      "golden shower"
    ]
  },
  {
    "id": "trees-cassia-nodosa-26",
    "code": "TRE-026",
    "name": "Cassia nodosa",
    "botanical": "Cassia nodosa",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "cassia nodosa",
    "synonyms": []
  },
  {
    "id": "trees-cassia-siamea-27",
    "code": "TRE-027",
    "name": "Cassia siamea",
    "botanical": "Cassia siamea",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "cassia siamea",
    "synonyms": []
  },
  {
    "id": "trees-casuarina-sumatrana-28",
    "code": "TRE-028",
    "name": "Casuarina sumatrana",
    "botanical": "Casuarina sumatrana",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "casuarina sumatrana",
    "synonyms": []
  },
  {
    "id": "trees-cerbera-odollam-29",
    "code": "TRE-029",
    "name": "Cerbera odollam",
    "botanical": "Cerbera odollam",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "cerbera odollam",
    "synonyms": []
  },
  {
    "id": "trees-chorisia-speciosa-30",
    "code": "TRE-030",
    "name": "Chorisia speciosa",
    "botanical": "Chorisia speciosa",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "chorisia speciosa",
    "synonyms": []
  },
  {
    "id": "trees-coccoloba-uvifera-31",
    "code": "TRE-031",
    "name": "Coccoloba uvifera",
    "botanical": "Coccoloba uvifera",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "coccoloba uvifera",
    "synonyms": []
  },
  {
    "id": "trees-conocarpus-erectus-32",
    "code": "TRE-032",
    "name": "Conocarpus erectus",
    "botanical": "Conocarpus erectus",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "conocarpus erectus",
    "synonyms": []
  },
  {
    "id": "trees-conocarpus-erectus-33",
    "code": "TRE-033",
    "name": "Conocarpus erectus 'Saudi'",
    "botanical": "Conocarpus erectus",
    "variant": "Saudi",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "conocarpus erectus",
    "synonyms": []
  },
  {
    "id": "trees-conocarpus-erectus-34",
    "code": "TRE-034",
    "name": "Conocarpus erectus 'Sericeus'",
    "botanical": "Conocarpus erectus",
    "variant": "Sericeus",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "conocarpus erectus",
    "synonyms": []
  },
  {
    "id": "trees-conocarpus-lancifolius-35",
    "code": "TRE-035",
    "name": "Conocarpus lancifolius",
    "botanical": "Conocarpus lancifolius",
    "commonName": "Damas",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "conocarpus lancifolius",
    "synonyms": [
      "damas"
    ]
  },
  {
    "id": "trees-cordia-myxa-36",
    "code": "TRE-036",
    "name": "Cordia myxa",
    "botanical": "Cordia myxa",
    "category": "trees",
    "isNative": true,
    "specType": "tree",
    "groupKey": "cordia myxa",
    "synonyms": []
  },
  {
    "id": "trees-cordia-sebestina-37",
    "code": "TRE-037",
    "name": "Cordia sebestina",
    "botanical": "Cordia sebestina",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "cordia sebestina",
    "synonyms": []
  },
  {
    "id": "trees-crescentia-cujete-38",
    "code": "TRE-038",
    "name": "Crescentia cujete",
    "botanical": "Crescentia cujete",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "crescentia cujete",
    "synonyms": []
  },
  {
    "id": "trees-cupressus-arizonica-39",
    "code": "TRE-039",
    "name": "Cupressus arizonica",
    "botanical": "Cupressus arizonica",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "cupressus arizonica",
    "synonyms": []
  },
  {
    "id": "trees-cupressus-arizonica-40",
    "code": "TRE-040",
    "name": "Cupressus arizonica 'Fastigiata'",
    "botanical": "Cupressus arizonica",
    "variant": "Fastigiata",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "cupressus arizonica",
    "synonyms": []
  },
  {
    "id": "trees-cupressus-cashmeriana-41",
    "code": "TRE-041",
    "name": "Cupressus cashmeriana",
    "botanical": "Cupressus cashmeriana",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "cupressus cashmeriana",
    "synonyms": []
  },
  {
    "id": "trees-cupressus-sempervirens-42",
    "code": "TRE-042",
    "name": "Cupressus sempervirens",
    "botanical": "Cupressus sempervirens",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "cupressus sempervirens",
    "synonyms": []
  },
  {
    "id": "trees-dalbergia-sissoo-43",
    "code": "TRE-043",
    "name": "Dalbergia sissoo",
    "botanical": "Dalbergia sissoo",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "dalbergia sissoo",
    "synonyms": []
  },
  {
    "id": "trees-delonix-regia-44",
    "code": "TRE-044",
    "name": "Delonix regia",
    "botanical": "Delonix regia",
    "commonName": "Royal poinciana",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "delonix regia",
    "synonyms": []
  },
  {
    "id": "trees-dolichandrone-spathacea-45",
    "code": "TRE-045",
    "name": "Dolichandrone spathacea",
    "botanical": "Dolichandrone spathacea",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "dolichandrone spathacea",
    "synonyms": []
  },
  {
    "id": "trees-dracaena-draco-46",
    "code": "TRE-046",
    "name": "Dracaena draco",
    "botanical": "Dracaena draco",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "dracaena draco",
    "synonyms": []
  },
  {
    "id": "trees-erythrina-caffra-47",
    "code": "TRE-047",
    "name": "Erythrina caffra",
    "botanical": "Erythrina caffra",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "erythrina caffra",
    "synonyms": []
  },
  {
    "id": "trees-erythrina-variegata-48",
    "code": "TRE-048",
    "name": "Erythrina variegata",
    "botanical": "Erythrina variegata",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "erythrina variegata",
    "synonyms": []
  },
  {
    "id": "trees-eucalyptus-camaldulensis-49",
    "code": "TRE-049",
    "name": "Eucalyptus camaldulensis",
    "botanical": "Eucalyptus camaldulensis",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "eucalyptus camaldulensis",
    "synonyms": []
  },
  {
    "id": "trees-eucalyptus-citriodora-50",
    "code": "TRE-050",
    "name": "Eucalyptus citriodora",
    "botanical": "Eucalyptus citriodora",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "eucalyptus citriodora",
    "synonyms": []
  },
  {
    "id": "trees-eucalyptus-rostrata-51",
    "code": "TRE-051",
    "name": "Eucalyptus rostrata",
    "botanical": "Eucalyptus rostrata",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "eucalyptus rostrata",
    "synonyms": []
  },
  {
    "id": "trees-eucalyptus-sideroxylon-52",
    "code": "TRE-052",
    "name": "Eucalyptus sideroxylon",
    "botanical": "Eucalyptus sideroxylon",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "eucalyptus sideroxylon",
    "synonyms": []
  },
  {
    "id": "trees-ficus-altissima-53",
    "code": "TRE-053",
    "name": "Ficus altissima",
    "botanical": "Ficus altissima",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "ficus altissima",
    "synonyms": []
  },
  {
    "id": "trees-ficus-amstel-54",
    "code": "TRE-054",
    "name": "Ficus amstel 'King'",
    "botanical": "Ficus amstel",
    "variant": "King",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "ficus amstel",
    "synonyms": []
  },
  {
    "id": "trees-ficus-amstel-55",
    "code": "TRE-055",
    "name": "Ficus amstel 'Prince'",
    "botanical": "Ficus amstel",
    "variant": "Prince",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "ficus amstel",
    "synonyms": []
  },
  {
    "id": "trees-ficus-amstel-56",
    "code": "TRE-056",
    "name": "Ficus amstel 'Queen'",
    "botanical": "Ficus amstel",
    "variant": "Queen",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "ficus amstel",
    "synonyms": []
  },
  {
    "id": "trees-ficus-benghalensis-57",
    "code": "TRE-057",
    "name": "Ficus benghalensis",
    "botanical": "Ficus benghalensis",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "ficus benghalensis",
    "synonyms": []
  },
  {
    "id": "trees-ficus-benjamina-58",
    "code": "TRE-058",
    "name": "Ficus benjamina",
    "botanical": "Ficus benjamina",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "ficus benjamina",
    "synonyms": []
  },
  {
    "id": "trees-ficus-deltoidea-59",
    "code": "TRE-059",
    "name": "Ficus deltoidea",
    "botanical": "Ficus deltoidea",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "ficus deltoidea",
    "synonyms": []
  },
  {
    "id": "trees-ficus-infectoria-60",
    "code": "TRE-060",
    "name": "Ficus infectoria",
    "botanical": "Ficus infectoria",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "ficus infectoria",
    "synonyms": []
  },
  {
    "id": "trees-ficus-nitida-61",
    "code": "TRE-061",
    "name": "Ficus nitida",
    "botanical": "Ficus nitida",
    "commonName": "Indian laurel",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "ficus nitida",
    "synonyms": [
      "indian laurel"
    ]
  },
  {
    "id": "trees-ficus-religiosa-62",
    "code": "TRE-062",
    "name": "Ficus religiosa",
    "botanical": "Ficus religiosa",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "ficus religiosa",
    "synonyms": []
  },
  {
    "id": "trees-hibiscus-tiliaceus-63",
    "code": "TRE-063",
    "name": "Hibiscus tiliaceus",
    "botanical": "Hibiscus tiliaceus",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "hibiscus tiliaceus",
    "synonyms": []
  },
  {
    "id": "trees-hibiscus-tiliaceus-64",
    "code": "TRE-064",
    "name": "Hibiscus tiliaceus 'Variegata'",
    "botanical": "Hibiscus tiliaceus",
    "variant": "Variegata",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "hibiscus tiliaceus",
    "synonyms": []
  },
  {
    "id": "trees-jacaranda-mimosifolia-65",
    "code": "TRE-065",
    "name": "Jacaranda mimosifolia",
    "botanical": "Jacaranda mimosifolia",
    "commonName": "Jacaranda",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "jacaranda mimosifolia",
    "synonyms": [
      "jacaranda"
    ]
  },
  {
    "id": "trees-kigelia-africana-66",
    "code": "TRE-066",
    "name": "Kigelia africana",
    "botanical": "Kigelia africana",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "kigelia africana",
    "synonyms": []
  },
  {
    "id": "trees-lagerstroemia-indica-67",
    "code": "TRE-067",
    "name": "Lagerstroemia indica",
    "botanical": "Lagerstroemia indica",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "lagerstroemia indica",
    "synonyms": []
  },
  {
    "id": "trees-lagerstroemia-loudonii-68",
    "code": "TRE-068",
    "name": "Lagerstroemia loudonii",
    "botanical": "Lagerstroemia loudonii",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "lagerstroemia loudonii",
    "synonyms": []
  },
  {
    "id": "trees-guaiacum-officinale-69",
    "code": "TRE-069",
    "name": "Guaiacum officinale (Lignum vitae)",
    "botanical": "Guaiacum officinale",
    "commonName": "Lignum vitae",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "guaiacum officinale",
    "synonyms": []
  },
  {
    "id": "trees-melia-azedarach-70",
    "code": "TRE-070",
    "name": "Melia azedarach",
    "botanical": "Melia azedarach",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "melia azedarach",
    "synonyms": []
  },
  {
    "id": "trees-melodorum-fruticosum-71",
    "code": "TRE-071",
    "name": "Melodorum fruticosum",
    "botanical": "Melodorum fruticosum",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "melodorum fruticosum",
    "synonyms": []
  },
  {
    "id": "trees-millingtonia-hortensis-72",
    "code": "TRE-072",
    "name": "Millingtonia hortensis",
    "botanical": "Millingtonia hortensis",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "millingtonia hortensis",
    "synonyms": []
  },
  {
    "id": "trees-mimusops-elengi-73",
    "code": "TRE-073",
    "name": "Mimusops elengi",
    "botanical": "Mimusops elengi",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "mimusops elengi",
    "synonyms": []
  },
  {
    "id": "trees-olea-europaea-74",
    "code": "TRE-074",
    "name": "Olea europaea",
    "botanical": "Olea europaea",
    "commonName": "Olive",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "olea europaea",
    "synonyms": [
      "olive"
    ]
  },
  {
    "id": "trees-parkinsonia-aculeata-75",
    "code": "TRE-075",
    "name": "Parkinsonia aculeata",
    "botanical": "Parkinsonia aculeata",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "parkinsonia aculeata",
    "synonyms": []
  },
  {
    "id": "trees-peltophorum-inerme-76",
    "code": "TRE-076",
    "name": "Peltophorum inerme",
    "botanical": "Peltophorum inerme",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "peltophorum inerme",
    "synonyms": []
  },
  {
    "id": "trees-phyllanthus-acidus-77",
    "code": "TRE-077",
    "name": "Phyllanthus acidus",
    "botanical": "Phyllanthus acidus",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "phyllanthus acidus",
    "synonyms": []
  },
  {
    "id": "trees-pithecellobium-dulce-78",
    "code": "TRE-078",
    "name": "Pithecellobium dulce",
    "botanical": "Pithecellobium dulce",
    "category": "trees",
    "isNative": true,
    "specType": "tree",
    "groupKey": "pithecellobium dulce",
    "synonyms": []
  },
  {
    "id": "trees-plumeria-acutifolia-79",
    "code": "TRE-079",
    "name": "Plumeria acutifolia",
    "botanical": "Plumeria acutifolia",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "plumeria acutifolia",
    "synonyms": [
      "frangipani"
    ]
  },
  {
    "id": "trees-plumeria-obtusa-80",
    "code": "TRE-080",
    "name": "Plumeria obtusa",
    "botanical": "Plumeria obtusa",
    "commonName": "Frangipani",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "plumeria obtusa",
    "synonyms": [
      "frangipani"
    ]
  },
  {
    "id": "trees-plumeria-pudica-81",
    "code": "TRE-081",
    "name": "Plumeria pudica",
    "botanical": "Plumeria pudica",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "plumeria pudica",
    "synonyms": [
      "frangipani"
    ]
  },
  {
    "id": "trees-podocarpus-elongatus-82",
    "code": "TRE-082",
    "name": "Podocarpus elongatus",
    "botanical": "Podocarpus elongatus",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "podocarpus elongatus",
    "synonyms": []
  },
  {
    "id": "trees-polyalthia-longifolia-83",
    "code": "TRE-083",
    "name": "Polyalthia longifolia",
    "botanical": "Polyalthia longifolia",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "polyalthia longifolia",
    "synonyms": []
  },
  {
    "id": "trees-pongamia-glabra-84",
    "code": "TRE-084",
    "name": "Pongamia glabra",
    "botanical": "Pongamia glabra",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "pongamia glabra",
    "synonyms": []
  },
  {
    "id": "trees-prosopis-cineraria-85",
    "code": "TRE-085",
    "name": "Prosopis cineraria",
    "botanical": "Prosopis cineraria",
    "commonName": "Ghaf",
    "category": "trees",
    "isNative": true,
    "specType": "tree",
    "groupKey": "prosopis cineraria",
    "synonyms": [
      "ghaaf",
      "ghaf"
    ]
  },
  {
    "id": "trees-prosopis-spicigera-86",
    "code": "TRE-086",
    "name": "Prosopis spicigera",
    "botanical": "Prosopis spicigera",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "prosopis spicigera",
    "synonyms": []
  },
  {
    "id": "trees-pterocarpus-indicus-87",
    "code": "TRE-087",
    "name": "Pterocarpus indicus",
    "botanical": "Pterocarpus indicus",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "pterocarpus indicus",
    "synonyms": []
  },
  {
    "id": "trees-quercus-suber-88",
    "code": "TRE-088",
    "name": "Quercus suber",
    "botanical": "Quercus suber",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "quercus suber",
    "synonyms": []
  },
  {
    "id": "trees-samanea-saman-89",
    "code": "TRE-089",
    "name": "Samanea saman",
    "botanical": "Samanea saman",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "samanea saman",
    "synonyms": []
  },
  {
    "id": "trees-schinus-molle-90",
    "code": "TRE-090",
    "name": "Schinus molle",
    "botanical": "Schinus molle",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "schinus molle",
    "synonyms": []
  },
  {
    "id": "trees-schinus-terebinthifolius-91",
    "code": "TRE-091",
    "name": "Schinus terebinthifolius",
    "botanical": "Schinus terebinthifolius",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "schinus terebinthifolius",
    "synonyms": []
  },
  {
    "id": "trees-sophora-tomentosa-92",
    "code": "TRE-092",
    "name": "Sophora tomentosa",
    "botanical": "Sophora tomentosa",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "sophora tomentosa",
    "synonyms": []
  },
  {
    "id": "trees-spathodea-campanulata-93",
    "code": "TRE-093",
    "name": "Spathodea campanulata",
    "botanical": "Spathodea campanulata",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "spathodea campanulata",
    "synonyms": []
  },
  {
    "id": "trees-tabebuia-argentea-94",
    "code": "TRE-094",
    "name": "Tabebuia argentea",
    "botanical": "Tabebuia argentea",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "tabebuia argentea",
    "synonyms": []
  },
  {
    "id": "trees-tabebuia-chrysantha-95",
    "code": "TRE-095",
    "name": "Tabebuia chrysantha",
    "botanical": "Tabebuia chrysantha",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "tabebuia chrysantha",
    "synonyms": []
  },
  {
    "id": "trees-tabebuia-heterophylla-96",
    "code": "TRE-096",
    "name": "Tabebuia heterophylla",
    "botanical": "Tabebuia heterophylla",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "tabebuia heterophylla",
    "synonyms": []
  },
  {
    "id": "trees-tabebuia-pentaphylla-97",
    "code": "TRE-097",
    "name": "Tabebuia pentaphylla",
    "botanical": "Tabebuia pentaphylla",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "tabebuia pentaphylla",
    "synonyms": []
  },
  {
    "id": "trees-tabebuia-rosea-98",
    "code": "TRE-098",
    "name": "Tabebuia rosea",
    "botanical": "Tabebuia rosea",
    "commonName": "Pink trumpet tree",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "tabebuia rosea",
    "synonyms": [
      "pink trumpet tree"
    ]
  },
  {
    "id": "trees-tamarix-aphylla-99",
    "code": "TRE-099",
    "name": "Tamarix aphylla",
    "botanical": "Tamarix aphylla",
    "commonName": "Athel tamarisk",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "tamarix aphylla",
    "synonyms": [
      "athel tamarisk",
      "athl"
    ]
  },
  {
    "id": "trees-tamarix-indica-100",
    "code": "TRE-100",
    "name": "Tamarix indica",
    "botanical": "Tamarix indica",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "tamarix indica",
    "synonyms": []
  },
  {
    "id": "trees-tamarix-parviflora-101",
    "code": "TRE-101",
    "name": "Tamarix parviflora",
    "botanical": "Tamarix parviflora",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "tamarix parviflora",
    "synonyms": []
  },
  {
    "id": "trees-terminalia-catappa-102",
    "code": "TRE-102",
    "name": "Terminalia catappa",
    "botanical": "Terminalia catappa",
    "commonName": "Indian almond",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "terminalia catappa",
    "synonyms": [
      "indian almond"
    ]
  },
  {
    "id": "trees-terminalia-ivorensis-103",
    "code": "TRE-103",
    "name": "Terminalia ivorensis",
    "botanical": "Terminalia ivorensis",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "terminalia ivorensis",
    "synonyms": []
  },
  {
    "id": "trees-thespesia-populnea-104",
    "code": "TRE-104",
    "name": "Thespesia populnea",
    "botanical": "Thespesia populnea",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "thespesia populnea",
    "synonyms": []
  },
  {
    "id": "trees-thuja-orientalis-105",
    "code": "TRE-105",
    "name": "Thuja orientalis",
    "botanical": "Thuja orientalis",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "thuja orientalis",
    "synonyms": []
  },
  {
    "id": "trees-ziziphus-jujuba-106",
    "code": "TRE-106",
    "name": "Ziziphus jujuba",
    "botanical": "Ziziphus jujuba",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "ziziphus jujuba",
    "synonyms": []
  },
  {
    "id": "trees-ziziphus-sativa-107",
    "code": "TRE-107",
    "name": "Ziziphus sativa",
    "botanical": "Ziziphus sativa",
    "category": "trees",
    "isNative": false,
    "specType": "tree",
    "groupKey": "ziziphus sativa",
    "synonyms": []
  },
  {
    "id": "trees-ziziphus-spina-christi-108",
    "code": "TRE-108",
    "name": "Ziziphus spina-christi",
    "botanical": "Ziziphus spina-christi",
    "commonName": "Sidr",
    "category": "trees",
    "isNative": true,
    "specType": "tree",
    "groupKey": "ziziphus spina-christi",
    "synonyms": [
      "sider",
      "sidr",
      "sidr tree",
      "sidra"
    ]
  },
  {
    "id": "shrubs-acalypha-wilkesiana-1",
    "code": "SHR-001",
    "name": "Acalypha wilkesiana 'Copper Leaf'",
    "botanical": "Acalypha wilkesiana",
    "variant": "Copper Leaf",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "acalypha wilkesiana",
    "synonyms": []
  },
  {
    "id": "shrubs-acalypha-wilkesiana-2",
    "code": "SHR-002",
    "name": "Acalypha wilkesiana 'Dwarf'",
    "botanical": "Acalypha wilkesiana",
    "variant": "Dwarf",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "acalypha wilkesiana",
    "synonyms": []
  },
  {
    "id": "shrubs-acalypha-wilkesiana-3",
    "code": "SHR-003",
    "name": "Acalypha wilkesiana 'Jewa White'",
    "botanical": "Acalypha wilkesiana",
    "variant": "Jewa White",
    "swatch": "#ffffff",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "acalypha wilkesiana",
    "synonyms": []
  },
  {
    "id": "shrubs-acalypha-wilkesiana-4",
    "code": "SHR-004",
    "name": "Acalypha wilkesiana 'Tri Color'",
    "botanical": "Acalypha wilkesiana",
    "variant": "Tri Color",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "acalypha wilkesiana",
    "synonyms": []
  },
  {
    "id": "shrubs-alocasia-gigantea-5",
    "code": "SHR-005",
    "name": "Alocasia gigantea",
    "botanical": "Alocasia gigantea",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "alocasia gigantea",
    "synonyms": []
  },
  {
    "id": "shrubs-atriplex-canescens-6",
    "code": "SHR-006",
    "name": "Atriplex canescens",
    "botanical": "Atriplex canescens",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "atriplex canescens",
    "synonyms": []
  },
  {
    "id": "shrubs-atriplex-halimus-7",
    "code": "SHR-007",
    "name": "Atriplex halimus",
    "botanical": "Atriplex halimus",
    "category": "shrubs",
    "isNative": true,
    "specType": "shrub",
    "groupKey": "atriplex halimus",
    "synonyms": []
  },
  {
    "id": "shrubs-atriplex-lentiformis-8",
    "code": "SHR-008",
    "name": "Atriplex lentiformis",
    "botanical": "Atriplex lentiformis",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "atriplex lentiformis",
    "synonyms": []
  },
  {
    "id": "shrubs-atriplex-nummularia-9",
    "code": "SHR-009",
    "name": "Atriplex nummularia",
    "botanical": "Atriplex nummularia",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "atriplex nummularia",
    "synonyms": []
  },
  {
    "id": "shrubs-atriplex-undulata-10",
    "code": "SHR-010",
    "name": "Atriplex undulata",
    "botanical": "Atriplex undulata",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "atriplex undulata",
    "synonyms": []
  },
  {
    "id": "shrubs-baccharis-sarothroides-11",
    "code": "SHR-011",
    "name": "Baccharis sarothroides",
    "botanical": "Baccharis sarothroides",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "baccharis sarothroides",
    "synonyms": []
  },
  {
    "id": "shrubs-breynia-nivosa-12",
    "code": "SHR-012",
    "name": "Breynia nivosa",
    "botanical": "Breynia nivosa",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "breynia nivosa",
    "synonyms": []
  },
  {
    "id": "shrubs-caesalpinia-gilliesii-13",
    "code": "SHR-013",
    "name": "Caesalpinia gilliesii",
    "botanical": "Caesalpinia gilliesii",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "caesalpinia gilliesii",
    "synonyms": []
  },
  {
    "id": "shrubs-caesalpinia-pulcherrima-14",
    "code": "SHR-014",
    "name": "Caesalpinia pulcherrima 'Orange'",
    "botanical": "Caesalpinia pulcherrima",
    "variant": "Orange",
    "swatch": "#e07a22",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "caesalpinia pulcherrima",
    "synonyms": []
  },
  {
    "id": "shrubs-caesalpinia-pulcherrima-15",
    "code": "SHR-015",
    "name": "Caesalpinia pulcherrima 'Yellow'",
    "botanical": "Caesalpinia pulcherrima",
    "variant": "Yellow",
    "swatch": "#d9b31c",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "caesalpinia pulcherrima",
    "synonyms": []
  },
  {
    "id": "shrubs-calliandra-californica-16",
    "code": "SHR-016",
    "name": "Calliandra californica",
    "botanical": "Calliandra californica",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "calliandra californica",
    "synonyms": []
  },
  {
    "id": "shrubs-calliandra-eriophylla-17",
    "code": "SHR-017",
    "name": "Calliandra eriophylla",
    "botanical": "Calliandra eriophylla",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "calliandra eriophylla",
    "synonyms": []
  },
  {
    "id": "shrubs-calliandra-tweedii-18",
    "code": "SHR-018",
    "name": "Calliandra tweedii 'Red Flash'",
    "botanical": "Calliandra tweedii",
    "variant": "Red Flash",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "calliandra tweedii",
    "synonyms": []
  },
  {
    "id": "shrubs-callistemon-viminalis-19",
    "code": "SHR-019",
    "name": "Callistemon viminalis 'Little John'",
    "botanical": "Callistemon viminalis",
    "variant": "Little John",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "callistemon viminalis",
    "synonyms": []
  },
  {
    "id": "shrubs-carissa-grandiflora-20",
    "code": "SHR-020",
    "name": "Carissa grandiflora",
    "botanical": "Carissa grandiflora",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "carissa grandiflora",
    "synonyms": []
  },
  {
    "id": "shrubs-carissa-microcarpa-21",
    "code": "SHR-021",
    "name": "Carissa microcarpa 'Tuttle'",
    "botanical": "Carissa microcarpa",
    "variant": "Tuttle",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "carissa microcarpa",
    "synonyms": []
  },
  {
    "id": "shrubs-cassia-artemisioides-22",
    "code": "SHR-022",
    "name": "Cassia artemisioides",
    "botanical": "Cassia artemisioides",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "cassia artemisioides",
    "synonyms": []
  },
  {
    "id": "shrubs-cassia-bicapsularis-23",
    "code": "SHR-023",
    "name": "Cassia bicapsularis",
    "botanical": "Cassia bicapsularis",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "cassia bicapsularis",
    "synonyms": []
  },
  {
    "id": "shrubs-cassia-javanica-24",
    "code": "SHR-024",
    "name": "Cassia javanica",
    "botanical": "Cassia javanica",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "cassia javanica",
    "synonyms": []
  },
  {
    "id": "shrubs-cassia-surattensis-25",
    "code": "SHR-025",
    "name": "Cassia surattensis",
    "botanical": "Cassia surattensis",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "cassia surattensis",
    "synonyms": []
  },
  {
    "id": "shrubs-cestrum-diurnum-26",
    "code": "SHR-026",
    "name": "Cestrum diurnum",
    "botanical": "Cestrum diurnum",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "cestrum diurnum",
    "synonyms": []
  },
  {
    "id": "shrubs-cestrum-nocturnum-27",
    "code": "SHR-027",
    "name": "Cestrum nocturnum",
    "botanical": "Cestrum nocturnum",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "cestrum nocturnum",
    "synonyms": []
  },
  {
    "id": "shrubs-clerodendrum-inerme-28",
    "code": "SHR-028",
    "name": "Clerodendrum inerme",
    "botanical": "Clerodendrum inerme",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "clerodendrum inerme",
    "synonyms": []
  },
  {
    "id": "shrubs-crinum-asiaticum-29",
    "code": "SHR-029",
    "name": "Crinum asiaticum",
    "botanical": "Crinum asiaticum",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "crinum asiaticum",
    "synonyms": []
  },
  {
    "id": "shrubs-crossandra-infundibuliformis-30",
    "code": "SHR-030",
    "name": "Crossandra infundibuliformis",
    "botanical": "Crossandra infundibuliformis",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "crossandra infundibuliformis",
    "synonyms": []
  },
  {
    "id": "shrubs-cyperus-alternifolius-31",
    "code": "SHR-031",
    "name": "Cyperus alternifolius",
    "botanical": "Cyperus alternifolius",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "cyperus alternifolius",
    "synonyms": []
  },
  {
    "id": "shrubs-dodonaea-viscosa-32",
    "code": "SHR-032",
    "name": "Dodonaea viscosa",
    "botanical": "Dodonaea viscosa",
    "commonName": "Hop bush",
    "category": "shrubs",
    "isNative": true,
    "specType": "shrub",
    "groupKey": "dodonaea viscosa",
    "synonyms": [
      "hop bush"
    ]
  },
  {
    "id": "shrubs-duranta-erecta-33",
    "code": "SHR-033",
    "name": "Duranta erecta",
    "botanical": "Duranta erecta",
    "commonName": "Golden dewdrop",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "duranta erecta",
    "synonyms": [
      "golden dewdrop"
    ]
  },
  {
    "id": "shrubs-duranta-erecta-34",
    "code": "SHR-034",
    "name": "Duranta erecta 'Sapphire Showers'",
    "botanical": "Duranta erecta",
    "commonName": "Golden dewdrop",
    "variant": "Sapphire Showers",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "duranta erecta",
    "synonyms": [
      "golden dewdrop"
    ]
  },
  {
    "id": "shrubs-duranta-repens-35",
    "code": "SHR-035",
    "name": "Duranta repens 'Golden'",
    "botanical": "Duranta repens",
    "variant": "Golden",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "duranta repens",
    "synonyms": []
  },
  {
    "id": "shrubs-ixora-chinensis-36",
    "code": "SHR-036",
    "name": "Ixora chinensis \"Yellow\"",
    "botanical": "Ixora chinensis",
    "variant": "Yellow",
    "swatch": "#d9b31c",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "ixora chinensis",
    "synonyms": []
  },
  {
    "id": "shrubs-ixora-chinensis-37",
    "code": "SHR-037",
    "name": "Ixora chinensis \"Orange\"",
    "botanical": "Ixora chinensis",
    "variant": "Orange",
    "swatch": "#e07a22",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "ixora chinensis",
    "synonyms": []
  },
  {
    "id": "shrubs-ixora-chinensis-38",
    "code": "SHR-038",
    "name": "Ixora chinensis \"Red\"",
    "botanical": "Ixora chinensis",
    "variant": "Red",
    "swatch": "#c8352b",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "ixora chinensis",
    "synonyms": []
  },
  {
    "id": "shrubs-ixora-chinensis-39",
    "code": "SHR-039",
    "name": "Ixora chinensis 'Bow' \"Red\"",
    "botanical": "Ixora chinensis",
    "variant": "Bow Red",
    "swatch": "#c8352b",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "ixora chinensis",
    "synonyms": []
  },
  {
    "id": "shrubs-ixora-coccinea-40",
    "code": "SHR-040",
    "name": "Ixora coccinea \"Orange\"",
    "botanical": "Ixora coccinea",
    "variant": "Orange",
    "swatch": "#e07a22",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "ixora coccinea",
    "synonyms": []
  },
  {
    "id": "shrubs-ixora-coccinea-41",
    "code": "SHR-041",
    "name": "Ixora coccinea \"Pink\"",
    "botanical": "Ixora coccinea",
    "variant": "Pink",
    "swatch": "#d8628f",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "ixora coccinea",
    "synonyms": []
  },
  {
    "id": "shrubs-ixora-coccinea-42",
    "code": "SHR-042",
    "name": "Ixora coccinea \"Red\"",
    "botanical": "Ixora coccinea",
    "variant": "Red",
    "swatch": "#c8352b",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "ixora coccinea",
    "synonyms": []
  },
  {
    "id": "shrubs-ixora-coccinea-43",
    "code": "SHR-043",
    "name": "Ixora coccinea \"Yellow\"",
    "botanical": "Ixora coccinea",
    "variant": "Yellow",
    "swatch": "#d9b31c",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "ixora coccinea",
    "synonyms": []
  },
  {
    "id": "shrubs-jasminum-44",
    "code": "SHR-044",
    "name": "Jasminum 'Lebnani'",
    "botanical": "Jasminum",
    "variant": "Lebnani",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "jasminum",
    "synonyms": [
      "yas",
      "yasmine"
    ]
  },
  {
    "id": "shrubs-jasminum-45",
    "code": "SHR-045",
    "name": "Jasminum 'Pakistani'",
    "botanical": "Jasminum",
    "variant": "Pakistani",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "jasminum",
    "synonyms": [
      "yas",
      "yasmine"
    ]
  },
  {
    "id": "shrubs-jatropha-integerrima-46",
    "code": "SHR-046",
    "name": "Jatropha integerrima",
    "botanical": "Jatropha integerrima",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "jatropha integerrima",
    "synonyms": []
  },
  {
    "id": "shrubs-jatropha-pandurifolia-47",
    "code": "SHR-047",
    "name": "Jatropha pandurifolia",
    "botanical": "Jatropha pandurifolia",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "jatropha pandurifolia",
    "synonyms": []
  },
  {
    "id": "shrubs-lantana-camara-48",
    "code": "SHR-048",
    "name": "Lantana camara \"Crimson\"",
    "botanical": "Lantana camara",
    "commonName": "Lantana",
    "variant": "Crimson",
    "swatch": "#a31621",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "lantana camara",
    "synonyms": [
      "lantana"
    ]
  },
  {
    "id": "shrubs-lawsonia-inermis-49",
    "code": "SHR-049",
    "name": "Lawsonia inermis",
    "botanical": "Lawsonia inermis",
    "commonName": "Henna",
    "category": "shrubs",
    "isNative": true,
    "specType": "shrub",
    "groupKey": "lawsonia inermis",
    "synonyms": [
      "henna"
    ]
  },
  {
    "id": "shrubs-leucophyllum-candidum-50",
    "code": "SHR-050",
    "name": "Leucophyllum candidum 'Thunder Cloud'",
    "botanical": "Leucophyllum candidum",
    "variant": "Thunder Cloud",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "leucophyllum candidum",
    "synonyms": []
  },
  {
    "id": "shrubs-leucophyllum-frutescens-51",
    "code": "SHR-051",
    "name": "Leucophyllum frutescens",
    "botanical": "Leucophyllum frutescens",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "leucophyllum frutescens",
    "synonyms": []
  },
  {
    "id": "shrubs-leucophyllum-frutescens-52",
    "code": "SHR-052",
    "name": "Leucophyllum frutescens 'Compacta'",
    "botanical": "Leucophyllum frutescens",
    "variant": "Compacta",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "leucophyllum frutescens",
    "synonyms": []
  },
  {
    "id": "shrubs-leucophyllum-frutescens-53",
    "code": "SHR-053",
    "name": "Leucophyllum frutescens 'Green Cloud'",
    "botanical": "Leucophyllum frutescens",
    "variant": "Green Cloud",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "leucophyllum frutescens",
    "synonyms": []
  },
  {
    "id": "shrubs-leucophyllum-langmaniae-54",
    "code": "SHR-054",
    "name": "Leucophyllum langmaniae 'Rio Bravo'",
    "botanical": "Leucophyllum langmaniae",
    "variant": "Rio Bravo",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "leucophyllum langmaniae",
    "synonyms": []
  },
  {
    "id": "shrubs-ligustrum-ovalifolium-55",
    "code": "SHR-055",
    "name": "Ligustrum ovalifolium",
    "botanical": "Ligustrum ovalifolium",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "ligustrum ovalifolium",
    "synonyms": []
  },
  {
    "id": "shrubs-murraya-paniculata-56",
    "code": "SHR-056",
    "name": "Murraya paniculata",
    "botanical": "Murraya paniculata",
    "commonName": "Orange jasmine",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "murraya paniculata",
    "synonyms": [
      "orange jasmine"
    ]
  },
  {
    "id": "shrubs-musa-57",
    "code": "SHR-057",
    "name": "Musa \"Ornamental Mix Colours\"",
    "botanical": "Musa",
    "variant": "Ornamental Mix Colours",
    "swatch": "#e8512a",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "musa",
    "synonyms": []
  },
  {
    "id": "shrubs-musa-paradisiaca-58",
    "code": "SHR-058",
    "name": "Musa paradisiaca",
    "botanical": "Musa paradisiaca",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "musa paradisiaca",
    "synonyms": []
  },
  {
    "id": "shrubs-mussaenda-glabra-59",
    "code": "SHR-059",
    "name": "Mussaenda glabra",
    "botanical": "Mussaenda glabra",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "mussaenda glabra",
    "synonyms": []
  },
  {
    "id": "shrubs-nerium-oleander-60",
    "code": "SHR-060",
    "name": "Nerium oleander \"Cream Colour\"",
    "botanical": "Nerium oleander",
    "commonName": "Oleander",
    "variant": "Cream Colour",
    "swatch": "#f1e7ce",
    "category": "shrubs",
    "isNative": true,
    "specType": "shrub",
    "groupKey": "nerium oleander",
    "synonyms": [
      "oleander"
    ]
  },
  {
    "id": "shrubs-nerium-oleander-61",
    "code": "SHR-061",
    "name": "Nerium oleander \"Petite Pink\"",
    "botanical": "Nerium oleander",
    "commonName": "Oleander",
    "variant": "Petite Pink",
    "swatch": "#d8628f",
    "category": "shrubs",
    "isNative": true,
    "specType": "shrub",
    "groupKey": "nerium oleander",
    "synonyms": [
      "oleander"
    ]
  },
  {
    "id": "shrubs-nerium-oleander-62",
    "code": "SHR-062",
    "name": "Nerium oleander \"Pink\"",
    "botanical": "Nerium oleander",
    "commonName": "Oleander",
    "variant": "Pink",
    "swatch": "#d8628f",
    "category": "shrubs",
    "isNative": true,
    "specType": "shrub",
    "groupKey": "nerium oleander",
    "synonyms": [
      "oleander"
    ]
  },
  {
    "id": "shrubs-nerium-oleander-63",
    "code": "SHR-063",
    "name": "Nerium oleander \"Red\"",
    "botanical": "Nerium oleander",
    "commonName": "Oleander",
    "variant": "Red",
    "swatch": "#c8352b",
    "category": "shrubs",
    "isNative": true,
    "specType": "shrub",
    "groupKey": "nerium oleander",
    "synonyms": [
      "oleander"
    ]
  },
  {
    "id": "shrubs-nerium-oleander-64",
    "code": "SHR-064",
    "name": "Nerium oleander \"White\"",
    "botanical": "Nerium oleander",
    "commonName": "Oleander",
    "variant": "White",
    "swatch": "#ffffff",
    "category": "shrubs",
    "isNative": true,
    "specType": "shrub",
    "groupKey": "nerium oleander",
    "synonyms": [
      "oleander"
    ]
  },
  {
    "id": "shrubs-nerium-oleander-65",
    "code": "SHR-065",
    "name": "Nerium oleander \"Salmon Pink\"",
    "botanical": "Nerium oleander",
    "commonName": "Oleander",
    "variant": "Salmon Pink",
    "swatch": "#e9967a",
    "category": "shrubs",
    "isNative": true,
    "specType": "shrub",
    "groupKey": "nerium oleander",
    "synonyms": [
      "oleander"
    ]
  },
  {
    "id": "shrubs-nerium-oleander-66",
    "code": "SHR-066",
    "name": "Nerium oleander 'Variegata'",
    "botanical": "Nerium oleander",
    "commonName": "Oleander",
    "variant": "Variegata",
    "category": "shrubs",
    "isNative": true,
    "specType": "shrub",
    "groupKey": "nerium oleander",
    "synonyms": [
      "oleander"
    ]
  },
  {
    "id": "shrubs-pandanus-baptistii-67",
    "code": "SHR-067",
    "name": "Pandanus baptistii",
    "botanical": "Pandanus baptistii",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "pandanus baptistii",
    "synonyms": []
  },
  {
    "id": "shrubs-pandanus-baptistii-68",
    "code": "SHR-068",
    "name": "Pandanus baptistii 'Variegata'",
    "botanical": "Pandanus baptistii",
    "variant": "Variegata",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "pandanus baptistii",
    "synonyms": []
  },
  {
    "id": "shrubs-pandanus-sanderii-69",
    "code": "SHR-069",
    "name": "Pandanus sanderii",
    "botanical": "Pandanus sanderii",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "pandanus sanderii",
    "synonyms": []
  },
  {
    "id": "shrubs-eranthemum-70",
    "code": "SHR-070",
    "name": "Eranthemum 'Black Tonga'",
    "botanical": "Eranthemum",
    "variant": "Black Tonga",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "eranthemum",
    "synonyms": []
  },
  {
    "id": "shrubs-eranthemum-purpurea-71",
    "code": "SHR-071",
    "name": "Eranthemum purpurea",
    "botanical": "Eranthemum purpurea",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "eranthemum purpurea",
    "synonyms": []
  },
  {
    "id": "shrubs-eranthemum-reticulatum-72",
    "code": "SHR-072",
    "name": "Eranthemum reticulatum",
    "botanical": "Eranthemum reticulatum",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "eranthemum reticulatum",
    "synonyms": []
  },
  {
    "id": "shrubs-eranthemum-variegate-73",
    "code": "SHR-073",
    "name": "Eranthemum variegate",
    "botanical": "Eranthemum variegate",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "eranthemum variegate",
    "synonyms": []
  },
  {
    "id": "shrubs-eremophila-maculata-74",
    "code": "SHR-074",
    "name": "Eremophila maculata 'Valentine'",
    "botanical": "Eremophila maculata",
    "variant": "Valentine",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "eremophila maculata",
    "synonyms": []
  },
  {
    "id": "shrubs-ficus-75",
    "code": "SHR-075",
    "name": "Ficus 'Baby Baris Ball'",
    "botanical": "Ficus",
    "variant": "Baby Baris Ball",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "ficus",
    "synonyms": []
  },
  {
    "id": "shrubs-ficus-76",
    "code": "SHR-076",
    "name": "Ficus 'Bonsai'",
    "botanical": "Ficus",
    "variant": "Bonsai",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "ficus",
    "synonyms": []
  },
  {
    "id": "shrubs-ficus-cyathistipula-77",
    "code": "SHR-077",
    "name": "Ficus cyathistipula",
    "botanical": "Ficus cyathistipula",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "ficus cyathistipula",
    "synonyms": []
  },
  {
    "id": "shrubs-ficus-diversifolia-78",
    "code": "SHR-078",
    "name": "Ficus diversifolia",
    "botanical": "Ficus diversifolia",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "ficus diversifolia",
    "synonyms": []
  },
  {
    "id": "shrubs-ficus-hawaii-79",
    "code": "SHR-079",
    "name": "Ficus Hawaii",
    "botanical": "Ficus Hawaii",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "ficus hawaii",
    "synonyms": []
  },
  {
    "id": "shrubs-ficus-80",
    "code": "SHR-080",
    "name": "Ficus 'Lollypop'",
    "botanical": "Ficus",
    "variant": "Lollypop",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "ficus",
    "synonyms": []
  },
  {
    "id": "shrubs-ficus-microphylla-81",
    "code": "SHR-081",
    "name": "Ficus microphylla",
    "botanical": "Ficus microphylla",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "ficus microphylla",
    "synonyms": []
  },
  {
    "id": "shrubs-gardenia-jasminoides-82",
    "code": "SHR-082",
    "name": "Gardenia jasminoides",
    "botanical": "Gardenia jasminoides",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "gardenia jasminoides",
    "synonyms": []
  },
  {
    "id": "shrubs-gardenia-jasminoides-83",
    "code": "SHR-083",
    "name": "Gardenia jasminoides 'First Love'",
    "botanical": "Gardenia jasminoides",
    "variant": "First Love",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "gardenia jasminoides",
    "synonyms": []
  },
  {
    "id": "shrubs-hamelia-patens-84",
    "code": "SHR-084",
    "name": "Hamelia patens",
    "botanical": "Hamelia patens",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "hamelia patens",
    "synonyms": []
  },
  {
    "id": "shrubs-hibiscus-rosa-sinensis-85",
    "code": "SHR-085",
    "name": "Hibiscus rosa-sinensis \"Double pink\"",
    "botanical": "Hibiscus rosa-sinensis",
    "commonName": "Hibiscus",
    "variant": "Double pink",
    "swatch": "#d8628f",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "hibiscus rosa-sinensis",
    "synonyms": [
      "hibiscus",
      "zahra"
    ]
  },
  {
    "id": "shrubs-hibiscus-rosa-sinensis-86",
    "code": "SHR-086",
    "name": "Hibiscus rosa-sinensis \"Double red\"",
    "botanical": "Hibiscus rosa-sinensis",
    "commonName": "Hibiscus",
    "variant": "Double red",
    "swatch": "#c8352b",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "hibiscus rosa-sinensis",
    "synonyms": [
      "hibiscus",
      "zahra"
    ]
  },
  {
    "id": "shrubs-hibiscus-rosa-sinensis-87",
    "code": "SHR-087",
    "name": "Hibiscus rosa-sinensis \"Orange\"",
    "botanical": "Hibiscus rosa-sinensis",
    "commonName": "Hibiscus",
    "variant": "Orange",
    "swatch": "#e07a22",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "hibiscus rosa-sinensis",
    "synonyms": [
      "hibiscus",
      "zahra"
    ]
  },
  {
    "id": "shrubs-hibiscus-rosa-sinensis-88",
    "code": "SHR-088",
    "name": "Hibiscus rosa-sinensis \"Peach\"",
    "botanical": "Hibiscus rosa-sinensis",
    "commonName": "Hibiscus",
    "variant": "Peach",
    "swatch": "#f2b38c",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "hibiscus rosa-sinensis",
    "synonyms": [
      "hibiscus",
      "zahra"
    ]
  },
  {
    "id": "shrubs-hibiscus-rosa-sinensis-89",
    "code": "SHR-089",
    "name": "Hibiscus rosa-sinensis \"Pink\"",
    "botanical": "Hibiscus rosa-sinensis",
    "commonName": "Hibiscus",
    "variant": "Pink",
    "swatch": "#d8628f",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "hibiscus rosa-sinensis",
    "synonyms": [
      "hibiscus",
      "zahra"
    ]
  },
  {
    "id": "shrubs-hibiscus-rosa-sinensis-90",
    "code": "SHR-090",
    "name": "Hibiscus rosa-sinensis \"Pinkish White\"",
    "botanical": "Hibiscus rosa-sinensis",
    "commonName": "Hibiscus",
    "variant": "Pinkish White",
    "swatch": "#ffffff",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "hibiscus rosa-sinensis",
    "synonyms": [
      "hibiscus",
      "zahra"
    ]
  },
  {
    "id": "shrubs-hibiscus-rosa-sinensis-91",
    "code": "SHR-091",
    "name": "Hibiscus rosa-sinensis \"Red\"",
    "botanical": "Hibiscus rosa-sinensis",
    "commonName": "Hibiscus",
    "variant": "Red",
    "swatch": "#c8352b",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "hibiscus rosa-sinensis",
    "synonyms": [
      "hibiscus",
      "zahra"
    ]
  },
  {
    "id": "shrubs-hibiscus-rosa-sinensis-92",
    "code": "SHR-092",
    "name": "Hibiscus rosa-sinensis \"Scarlet\"",
    "botanical": "Hibiscus rosa-sinensis",
    "commonName": "Hibiscus",
    "variant": "Scarlet",
    "swatch": "#c62828",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "hibiscus rosa-sinensis",
    "synonyms": [
      "hibiscus",
      "zahra"
    ]
  },
  {
    "id": "shrubs-hibiscus-rosa-sinensis-93",
    "code": "SHR-093",
    "name": "Hibiscus rosa-sinensis \"Yellow\"",
    "botanical": "Hibiscus rosa-sinensis",
    "commonName": "Hibiscus",
    "variant": "Yellow",
    "swatch": "#d9b31c",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "hibiscus rosa-sinensis",
    "synonyms": [
      "hibiscus",
      "zahra"
    ]
  },
  {
    "id": "shrubs-hibiscus-rosa-sinensis-94",
    "code": "SHR-094",
    "name": "Hibiscus rosa-sinensis 'Variegata'",
    "botanical": "Hibiscus rosa-sinensis",
    "commonName": "Hibiscus",
    "variant": "Variegata",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "hibiscus rosa-sinensis",
    "synonyms": [
      "hibiscus",
      "zahra"
    ]
  },
  {
    "id": "shrubs-hibiscus-schizopetalus-95",
    "code": "SHR-095",
    "name": "Hibiscus schizopetalus \"Red\"",
    "botanical": "Hibiscus schizopetalus",
    "variant": "Red",
    "swatch": "#c8352b",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "hibiscus schizopetalus",
    "synonyms": []
  },
  {
    "id": "shrubs-hibiscus-syriacus-96",
    "code": "SHR-096",
    "name": "Hibiscus syriacus",
    "botanical": "Hibiscus syriacus",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "hibiscus syriacus",
    "synonyms": []
  },
  {
    "id": "shrubs-hymenocallis-littoralis-97",
    "code": "SHR-097",
    "name": "Hymenocallis littoralis",
    "botanical": "Hymenocallis littoralis",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "hymenocallis littoralis",
    "synonyms": []
  },
  {
    "id": "shrubs-ixora-chinensis-98",
    "code": "SHR-098",
    "name": "Ixora chinensis \"Pink\"",
    "botanical": "Ixora chinensis",
    "variant": "Pink",
    "swatch": "#d8628f",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "ixora chinensis",
    "synonyms": []
  },
  {
    "id": "shrubs-pandanus-veitchii-99",
    "code": "SHR-099",
    "name": "Pandanus veitchii",
    "botanical": "Pandanus veitchii",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "pandanus veitchii",
    "synonyms": []
  },
  {
    "id": "shrubs-plumbago-capensis-100",
    "code": "SHR-100",
    "name": "Plumbago capensis \"Blue\"",
    "botanical": "Plumbago capensis",
    "variant": "Blue",
    "swatch": "#2f5e9e",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "plumbago capensis",
    "synonyms": []
  },
  {
    "id": "shrubs-plumbago-capensis-101",
    "code": "SHR-101",
    "name": "Plumbago capensis \"White\"",
    "botanical": "Plumbago capensis",
    "variant": "White",
    "swatch": "#ffffff",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "plumbago capensis",
    "synonyms": []
  },
  {
    "id": "shrubs-plumeria-pudica-102",
    "code": "SHR-102",
    "name": "Plumeria pudica",
    "botanical": "Plumeria pudica",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "plumeria pudica",
    "synonyms": [
      "frangipani"
    ]
  },
  {
    "id": "shrubs-punica-granatum-103",
    "code": "SHR-103",
    "name": "Punica granatum \"Dwarf\"",
    "botanical": "Punica granatum",
    "variant": "Dwarf",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "punica granatum",
    "synonyms": []
  },
  {
    "id": "shrubs-rose-104",
    "code": "SHR-104",
    "name": "Rose \"Bicolor\"",
    "botanical": "Rose",
    "variant": "Bicolor",
    "swatch": "#c2452d",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "rose",
    "synonyms": [
      "wared"
    ]
  },
  {
    "id": "shrubs-rose-105",
    "code": "SHR-105",
    "name": "Rose \"Pink\"",
    "botanical": "Rose",
    "variant": "Pink",
    "swatch": "#d8628f",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "rose",
    "synonyms": [
      "wared"
    ]
  },
  {
    "id": "shrubs-rose-106",
    "code": "SHR-106",
    "name": "Rose \"Red\"",
    "botanical": "Rose",
    "variant": "Red",
    "swatch": "#c8352b",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "rose",
    "synonyms": [
      "wared"
    ]
  },
  {
    "id": "shrubs-rose-107",
    "code": "SHR-107",
    "name": "Rose \"Sultani\"",
    "botanical": "Rose",
    "variant": "Sultani",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "rose",
    "synonyms": [
      "wared"
    ]
  },
  {
    "id": "shrubs-rose-108",
    "code": "SHR-108",
    "name": "Rose \"White\"",
    "botanical": "Rose",
    "variant": "White",
    "swatch": "#ffffff",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "rose",
    "synonyms": [
      "wared"
    ]
  },
  {
    "id": "shrubs-rose-109",
    "code": "SHR-109",
    "name": "Rose \"Yellow\"",
    "botanical": "Rose",
    "variant": "Yellow",
    "swatch": "#d9b31c",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "rose",
    "synonyms": [
      "wared"
    ]
  },
  {
    "id": "shrubs-russelia-equisetiformis-110",
    "code": "SHR-110",
    "name": "Russelia equisetiformis",
    "botanical": "Russelia equisetiformis",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "russelia equisetiformis",
    "synonyms": []
  },
  {
    "id": "shrubs-saccharum-officinarum-111",
    "code": "SHR-111",
    "name": "Saccharum officinarum",
    "botanical": "Saccharum officinarum",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "saccharum officinarum",
    "synonyms": []
  },
  {
    "id": "shrubs-salvadora-persica-112",
    "code": "SHR-112",
    "name": "Salvadora persica",
    "botanical": "Salvadora persica",
    "commonName": "Arak",
    "category": "shrubs",
    "isNative": true,
    "specType": "shrub",
    "groupKey": "salvadora persica",
    "synonyms": [
      "arak",
      "miswak",
      "safsayf"
    ]
  },
  {
    "id": "shrubs-scaevola-frutescens-113",
    "code": "SHR-113",
    "name": "Scaevola frutescens",
    "botanical": "Scaevola frutescens",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "scaevola frutescens",
    "synonyms": []
  },
  {
    "id": "shrubs-tabernaemontana-coronaria-d-f-114",
    "code": "SHR-114",
    "name": "Tabernaemontana coronaria D/F",
    "botanical": "Tabernaemontana coronaria D/F",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "tabernaemontana coronaria d/f",
    "synonyms": []
  },
  {
    "id": "shrubs-tabernaemontana-corymbosa-s-f-115",
    "code": "SHR-115",
    "name": "Tabernaemontana corymbosa S/F",
    "botanical": "Tabernaemontana corymbosa S/F",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "tabernaemontana corymbosa s/f",
    "synonyms": []
  },
  {
    "id": "shrubs-tabernaemontana-corymbosa-s-f-116",
    "code": "SHR-116",
    "name": "Tabernaemontana corymbosa S/F (Dwarf)",
    "botanical": "Tabernaemontana corymbosa S/F",
    "commonName": "Dwarf",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "tabernaemontana corymbosa s/f",
    "synonyms": []
  },
  {
    "id": "shrubs-tabernaemontana-divaricata-s-f-117",
    "code": "SHR-117",
    "name": "Tabernaemontana divaricata S/F",
    "botanical": "Tabernaemontana divaricata S/F",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "tabernaemontana divaricata s/f",
    "synonyms": []
  },
  {
    "id": "shrubs-tecoma-smithii-118",
    "code": "SHR-118",
    "name": "Tecoma smithii",
    "botanical": "Tecoma smithii",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "tecoma smithii",
    "synonyms": []
  },
  {
    "id": "shrubs-tecoma-stans-119",
    "code": "SHR-119",
    "name": "Tecoma stans",
    "botanical": "Tecoma stans",
    "commonName": "Yellow bells",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "tecoma stans",
    "synonyms": [
      "yellow bells"
    ]
  },
  {
    "id": "shrubs-tecomaria-capensis-120",
    "code": "SHR-120",
    "name": "Tecomaria capensis \"Orange Jubilee\"",
    "botanical": "Tecomaria capensis",
    "variant": "Orange Jubilee",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "tecomaria capensis",
    "synonyms": []
  },
  {
    "id": "shrubs-tecomaria-capensis-121",
    "code": "SHR-121",
    "name": "Tecomaria capensis \"Yellow\"",
    "botanical": "Tecomaria capensis",
    "variant": "Yellow",
    "swatch": "#d9b31c",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "tecomaria capensis",
    "synonyms": []
  },
  {
    "id": "shrubs-thevetia-peruviana-122",
    "code": "SHR-122",
    "name": "Thevetia peruviana",
    "botanical": "Thevetia peruviana",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "thevetia peruviana",
    "synonyms": []
  },
  {
    "id": "shrubs-vitex-agnus-castus-123",
    "code": "SHR-123",
    "name": "Vitex agnus-castus",
    "botanical": "Vitex agnus-castus",
    "category": "shrubs",
    "isNative": true,
    "specType": "shrub",
    "groupKey": "vitex agnus-castus",
    "synonyms": []
  },
  {
    "id": "shrubs-vitex-agnus-castus-124",
    "code": "SHR-124",
    "name": "Vitex agnus-castus 'Variegata'",
    "botanical": "Vitex agnus-castus",
    "variant": "Variegata",
    "category": "shrubs",
    "isNative": true,
    "specType": "shrub",
    "groupKey": "vitex agnus-castus",
    "synonyms": []
  },
  {
    "id": "shrubs-wrightia-antidysenterica-125",
    "code": "SHR-125",
    "name": "Wrightia antidysenterica 'Milky Way'",
    "botanical": "Wrightia antidysenterica",
    "variant": "Milky Way",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "wrightia antidysenterica",
    "synonyms": []
  },
  {
    "id": "shrubs-wrightia-religiosa-126",
    "code": "SHR-126",
    "name": "Wrightia religiosa",
    "botanical": "Wrightia religiosa",
    "category": "shrubs",
    "isNative": false,
    "specType": "shrub",
    "groupKey": "wrightia religiosa",
    "synonyms": []
  },
  {
    "id": "ground-covers-agapanthus-africanus-1",
    "code": "GRC-001",
    "name": "Agapanthus africanus",
    "botanical": "Agapanthus africanus",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "agapanthus africanus",
    "synonyms": []
  },
  {
    "id": "ground-covers-agapanthus-orientalis-2",
    "code": "GRC-002",
    "name": "Agapanthus orientalis",
    "botanical": "Agapanthus orientalis",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "agapanthus orientalis",
    "synonyms": []
  },
  {
    "id": "ground-covers-ajuga-reptans-3",
    "code": "GRC-003",
    "name": "Ajuga reptans",
    "botanical": "Ajuga reptans",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "ajuga reptans",
    "synonyms": []
  },
  {
    "id": "ground-covers-alpinia-zerumbet-4",
    "code": "GRC-004",
    "name": "Alpinia zerumbet",
    "botanical": "Alpinia zerumbet",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "alpinia zerumbet",
    "synonyms": []
  },
  {
    "id": "ground-covers-alternanthera-5",
    "code": "GRC-005",
    "name": "Alternanthera \"Green\"",
    "botanical": "Alternanthera",
    "variant": "Green",
    "swatch": "#4b7f4f",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "alternanthera",
    "synonyms": []
  },
  {
    "id": "ground-covers-baccharis-hybrid-6",
    "code": "GRC-006",
    "name": "Baccharis hybrid 'Starn'",
    "botanical": "Baccharis hybrid",
    "variant": "Starn",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "baccharis hybrid",
    "synonyms": []
  },
  {
    "id": "ground-covers-alternanthera-7",
    "code": "GRC-007",
    "name": "Alternanthera \"Red\"",
    "botanical": "Alternanthera",
    "variant": "Red",
    "swatch": "#c8352b",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "alternanthera",
    "synonyms": []
  },
  {
    "id": "ground-covers-alternanthera-amoena-8",
    "code": "GRC-008",
    "name": "Alternanthera amoena",
    "botanical": "Alternanthera amoena",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "alternanthera amoena",
    "synonyms": []
  },
  {
    "id": "ground-covers-alternanthera-ficoidea-9",
    "code": "GRC-009",
    "name": "Alternanthera ficoidea 'Gold Threads'",
    "botanical": "Alternanthera ficoidea",
    "variant": "Gold Threads",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "alternanthera ficoidea",
    "synonyms": []
  },
  {
    "id": "ground-covers-alternanthera-variegate-10",
    "code": "GRC-010",
    "name": "Alternanthera variegate",
    "botanical": "Alternanthera variegate",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "alternanthera variegate",
    "synonyms": []
  },
  {
    "id": "ground-covers-aptenia-cordifolia-11",
    "code": "GRC-011",
    "name": "Aptenia cordifolia",
    "botanical": "Aptenia cordifolia",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "aptenia cordifolia",
    "synonyms": []
  },
  {
    "id": "ground-covers-asparagus-sprengeri-12",
    "code": "GRC-012",
    "name": "Asparagus sprengeri",
    "botanical": "Asparagus sprengeri",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "asparagus sprengeri",
    "synonyms": []
  },
  {
    "id": "ground-covers-asystasia-gangetica-13",
    "code": "GRC-013",
    "name": "Asystasia gangetica",
    "botanical": "Asystasia gangetica",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "asystasia gangetica",
    "synonyms": []
  },
  {
    "id": "ground-covers-atriplex-glauca-14",
    "code": "GRC-014",
    "name": "Atriplex glauca",
    "botanical": "Atriplex glauca",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "atriplex glauca",
    "synonyms": []
  },
  {
    "id": "ground-covers-atriplex-semibaccata-15",
    "code": "GRC-015",
    "name": "Atriplex semibaccata",
    "botanical": "Atriplex semibaccata",
    "category": "ground-covers",
    "isNative": true,
    "specType": "groundcover",
    "groupKey": "atriplex semibaccata",
    "synonyms": []
  },
  {
    "id": "ground-covers-canna-16",
    "code": "GRC-016",
    "name": "Canna 'Dwarf Red'",
    "botanical": "Canna",
    "variant": "Dwarf Red",
    "swatch": "#c8352b",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "canna",
    "synonyms": []
  },
  {
    "id": "ground-covers-canna-indica-17",
    "code": "GRC-017",
    "name": "Canna indica \"Orange\"",
    "botanical": "Canna indica",
    "variant": "Orange",
    "swatch": "#e07a22",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "canna indica",
    "synonyms": []
  },
  {
    "id": "ground-covers-canna-indica-18",
    "code": "GRC-018",
    "name": "Canna indica \"Red\"",
    "botanical": "Canna indica",
    "variant": "Red",
    "swatch": "#c8352b",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "canna indica",
    "synonyms": []
  },
  {
    "id": "ground-covers-canna-indica-19",
    "code": "GRC-019",
    "name": "Canna indica \"Yellow\"",
    "botanical": "Canna indica",
    "variant": "Yellow",
    "swatch": "#d9b31c",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "canna indica",
    "synonyms": []
  },
  {
    "id": "ground-covers-carissa-macrocarpa-20",
    "code": "GRC-020",
    "name": "Carissa macrocarpa 'Boxwood Beauty'",
    "botanical": "Carissa macrocarpa",
    "variant": "Boxwood Beauty",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "carissa macrocarpa",
    "synonyms": []
  },
  {
    "id": "ground-covers-carissa-macrocarpa-21",
    "code": "GRC-021",
    "name": "Carissa macrocarpa 'Green Carpet'",
    "botanical": "Carissa macrocarpa",
    "variant": "Green Carpet",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "carissa macrocarpa",
    "synonyms": []
  },
  {
    "id": "ground-covers-chlorophytum-comosum-22",
    "code": "GRC-022",
    "name": "Chlorophytum comosum",
    "botanical": "Chlorophytum comosum",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "chlorophytum comosum",
    "synonyms": []
  },
  {
    "id": "ground-covers-cuphea-hyssopifolia-23",
    "code": "GRC-023",
    "name": "Cuphea hyssopifolia",
    "botanical": "Cuphea hyssopifolia",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "cuphea hyssopifolia",
    "synonyms": []
  },
  {
    "id": "ground-covers-dianella-tasmanica-24",
    "code": "GRC-024",
    "name": "Dianella tasmanica",
    "botanical": "Dianella tasmanica",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "dianella tasmanica",
    "synonyms": []
  },
  {
    "id": "ground-covers-evolvulus-nuttallianus-25",
    "code": "GRC-025",
    "name": "Evolvulus nuttallianus",
    "botanical": "Evolvulus nuttallianus",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "evolvulus nuttallianus",
    "synonyms": []
  },
  {
    "id": "ground-covers-gazania-uniflora-26",
    "code": "GRC-026",
    "name": "Gazania uniflora",
    "botanical": "Gazania uniflora",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "gazania uniflora",
    "synonyms": []
  },
  {
    "id": "ground-covers-hedychium-coronarium-27",
    "code": "GRC-027",
    "name": "Hedychium coronarium",
    "botanical": "Hedychium coronarium",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "hedychium coronarium",
    "synonyms": []
  },
  {
    "id": "ground-covers-heliconia-acuminata-28",
    "code": "GRC-028",
    "name": "Heliconia acuminata",
    "botanical": "Heliconia acuminata",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "heliconia acuminata",
    "synonyms": []
  },
  {
    "id": "ground-covers-iresine-lindenii-29",
    "code": "GRC-029",
    "name": "Iresine lindenii",
    "botanical": "Iresine lindenii",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "iresine lindenii",
    "synonyms": []
  },
  {
    "id": "ground-covers-juniperus-30",
    "code": "GRC-030",
    "name": "Juniperus \"Dwarf\"",
    "botanical": "Juniperus",
    "variant": "Dwarf",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "juniperus",
    "synonyms": []
  },
  {
    "id": "ground-covers-lantana-camara-31",
    "code": "GRC-031",
    "name": "Lantana camara \"Yellow\"",
    "botanical": "Lantana camara",
    "commonName": "Lantana",
    "variant": "Yellow",
    "swatch": "#d9b31c",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "lantana camara",
    "synonyms": [
      "lantana"
    ]
  },
  {
    "id": "ground-covers-lantana-camara-32",
    "code": "GRC-032",
    "name": "Lantana camara 'Orange'",
    "botanical": "Lantana camara",
    "commonName": "Lantana",
    "variant": "Orange",
    "swatch": "#e07a22",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "lantana camara",
    "synonyms": [
      "lantana"
    ]
  },
  {
    "id": "ground-covers-lantana-camara-33",
    "code": "GRC-033",
    "name": "Lantana camara 'Pink'",
    "botanical": "Lantana camara",
    "commonName": "Lantana",
    "variant": "Pink",
    "swatch": "#d8628f",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "lantana camara",
    "synonyms": [
      "lantana"
    ]
  },
  {
    "id": "ground-covers-lantana-camara-34",
    "code": "GRC-034",
    "name": "Lantana camara 'Red'",
    "botanical": "Lantana camara",
    "commonName": "Lantana",
    "variant": "Red",
    "swatch": "#c8352b",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "lantana camara",
    "synonyms": [
      "lantana"
    ]
  },
  {
    "id": "ground-covers-lantana-camara-35",
    "code": "GRC-035",
    "name": "Lantana camara 'Spreading Sunset'",
    "botanical": "Lantana camara",
    "commonName": "Lantana",
    "variant": "Spreading Sunset",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "lantana camara",
    "synonyms": [
      "lantana"
    ]
  },
  {
    "id": "ground-covers-lantana-montevidensis-36",
    "code": "GRC-036",
    "name": "Lantana montevidensis \"Blue\"",
    "botanical": "Lantana montevidensis",
    "variant": "Blue",
    "swatch": "#2f5e9e",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "lantana montevidensis",
    "synonyms": []
  },
  {
    "id": "ground-covers-lantana-montevidensis-37",
    "code": "GRC-037",
    "name": "Lantana montevidensis \"White\"",
    "botanical": "Lantana montevidensis",
    "variant": "White",
    "swatch": "#ffffff",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "lantana montevidensis",
    "synonyms": []
  },
  {
    "id": "ground-covers-liriope-muscari-38",
    "code": "GRC-038",
    "name": "Liriope muscari",
    "botanical": "Liriope muscari",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "liriope muscari",
    "synonyms": []
  },
  {
    "id": "ground-covers-ophiopogon-jaburan-39",
    "code": "GRC-039",
    "name": "Ophiopogon jaburan",
    "botanical": "Ophiopogon jaburan",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "ophiopogon jaburan",
    "synonyms": []
  },
  {
    "id": "ground-covers-ophiopogon-japonicus-40",
    "code": "GRC-040",
    "name": "Ophiopogon japonicus",
    "botanical": "Ophiopogon japonicus",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "ophiopogon japonicus",
    "synonyms": []
  },
  {
    "id": "ground-covers-pandanus-pygmaeus-41",
    "code": "GRC-041",
    "name": "Pandanus pygmaeus",
    "botanical": "Pandanus pygmaeus",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "pandanus pygmaeus",
    "synonyms": []
  },
  {
    "id": "ground-covers-phormium-tenax-42",
    "code": "GRC-042",
    "name": "Phormium tenax",
    "botanical": "Phormium tenax",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "phormium tenax",
    "synonyms": []
  },
  {
    "id": "ground-covers-phormium-tenax-43",
    "code": "GRC-043",
    "name": "Phormium tenax 'purpureum'",
    "botanical": "Phormium tenax",
    "variant": "purpureum",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "phormium tenax",
    "synonyms": []
  },
  {
    "id": "ground-covers-rhoeo-discolor-44",
    "code": "GRC-044",
    "name": "Rhoeo discolor",
    "botanical": "Rhoeo discolor",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "rhoeo discolor",
    "synonyms": []
  },
  {
    "id": "ground-covers-rhoeo-spathacea-45",
    "code": "GRC-045",
    "name": "Rhoeo spathacea",
    "botanical": "Rhoeo spathacea",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "rhoeo spathacea",
    "synonyms": []
  },
  {
    "id": "ground-covers-rosmarinus-officinalis-46",
    "code": "GRC-046",
    "name": "Rosmarinus officinalis",
    "botanical": "Rosmarinus officinalis",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "rosmarinus officinalis",
    "synonyms": [
      "rosemary"
    ]
  },
  {
    "id": "ground-covers-ruellia-brittoniana-47",
    "code": "GRC-047",
    "name": "Ruellia brittoniana 'Katie'",
    "botanical": "Ruellia brittoniana",
    "variant": "Katie",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "ruellia brittoniana",
    "synonyms": []
  },
  {
    "id": "ground-covers-ruellia-ciliosa-48",
    "code": "GRC-048",
    "name": "Ruellia ciliosa \"Blue\"",
    "botanical": "Ruellia ciliosa",
    "variant": "Blue",
    "swatch": "#2f5e9e",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "ruellia ciliosa",
    "synonyms": []
  },
  {
    "id": "ground-covers-ruellia-ciliosa-49",
    "code": "GRC-049",
    "name": "Ruellia ciliosa \"Pink\"",
    "botanical": "Ruellia ciliosa",
    "variant": "Pink",
    "swatch": "#d8628f",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "ruellia ciliosa",
    "synonyms": []
  },
  {
    "id": "ground-covers-salvia-coccinea-50",
    "code": "GRC-050",
    "name": "Salvia coccinea 'Lady in Red'",
    "botanical": "Salvia coccinea",
    "variant": "Lady in Red",
    "swatch": "#c8352b",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "salvia coccinea",
    "synonyms": []
  },
  {
    "id": "ground-covers-scaevola-aemula-51",
    "code": "GRC-051",
    "name": "Scaevola aemula 'Blue Shamrock'",
    "botanical": "Scaevola aemula",
    "variant": "Blue Shamrock",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "scaevola aemula",
    "synonyms": []
  },
  {
    "id": "ground-covers-setcreasea-purpurea-52",
    "code": "GRC-052",
    "name": "Setcreasea purpurea",
    "botanical": "Setcreasea purpurea",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "setcreasea purpurea",
    "synonyms": []
  },
  {
    "id": "ground-covers-strelitzia-reginae-53",
    "code": "GRC-053",
    "name": "Strelitzia reginae",
    "botanical": "Strelitzia reginae",
    "commonName": "Bird of paradise",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "strelitzia reginae",
    "synonyms": [
      "bird of paradise"
    ]
  },
  {
    "id": "ground-covers-turnera-ulmifolia-54",
    "code": "GRC-054",
    "name": "Turnera ulmifolia \"Yellow\"",
    "botanical": "Turnera ulmifolia",
    "variant": "Yellow",
    "swatch": "#d9b31c",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "turnera ulmifolia",
    "synonyms": []
  },
  {
    "id": "ground-covers-verbena-tenuisecta-55",
    "code": "GRC-055",
    "name": "Verbena tenuisecta",
    "botanical": "Verbena tenuisecta",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "verbena tenuisecta",
    "synonyms": []
  },
  {
    "id": "ground-covers-vitex-rotundifolia-56",
    "code": "GRC-056",
    "name": "Vitex rotundifolia",
    "botanical": "Vitex rotundifolia",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "vitex rotundifolia",
    "synonyms": []
  },
  {
    "id": "ground-covers-wedelia-trilobata-57",
    "code": "GRC-057",
    "name": "Wedelia trilobata",
    "botanical": "Wedelia trilobata",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "wedelia trilobata",
    "synonyms": []
  },
  {
    "id": "ground-covers-zephyranthes-rosea-58",
    "code": "GRC-058",
    "name": "Zephyranthes rosea",
    "botanical": "Zephyranthes rosea",
    "category": "ground-covers",
    "isNative": false,
    "specType": "groundcover",
    "groupKey": "zephyranthes rosea",
    "synonyms": []
  },
  {
    "id": "climbers-allamanda-cathartica-1",
    "code": "CLM-001",
    "name": "Allamanda cathartica \"Yellow\"",
    "botanical": "Allamanda cathartica",
    "variant": "Yellow",
    "swatch": "#d9b31c",
    "category": "climbers",
    "isNative": false,
    "specType": "other",
    "groupKey": "allamanda cathartica",
    "synonyms": []
  },
  {
    "id": "climbers-antigonon-leptopus-2",
    "code": "CLM-002",
    "name": "Antigonon leptopus",
    "botanical": "Antigonon leptopus",
    "category": "climbers",
    "isNative": false,
    "specType": "other",
    "groupKey": "antigonon leptopus",
    "synonyms": []
  },
  {
    "id": "climbers-bignonia-magnifica-3",
    "code": "CLM-003",
    "name": "Bignonia magnifica",
    "botanical": "Bignonia magnifica",
    "category": "climbers",
    "isNative": false,
    "specType": "other",
    "groupKey": "bignonia magnifica",
    "synonyms": []
  },
  {
    "id": "climbers-bougainvillea-4",
    "code": "CLM-004",
    "name": "Bougainvillea \"Coco ice\"",
    "botanical": "Bougainvillea",
    "variant": "Coco ice",
    "category": "climbers",
    "isNative": false,
    "specType": "other",
    "groupKey": "bougainvillea",
    "synonyms": [
      "bougainvilla",
      "bougainvillea",
      "bouganvilla",
      "bouganvillea",
      "buganvilla"
    ]
  },
  {
    "id": "climbers-bougainvillea-alexandra-5",
    "code": "CLM-005",
    "name": "Bougainvillea alexandra \"White\"",
    "botanical": "Bougainvillea alexandra",
    "variant": "White",
    "swatch": "#ffffff",
    "category": "climbers",
    "isNative": false,
    "specType": "other",
    "groupKey": "bougainvillea alexandra",
    "synonyms": [
      "bougainvilla",
      "bougainvillea",
      "bouganvilla",
      "bouganvillea",
      "buganvilla"
    ]
  },
  {
    "id": "climbers-bougainvillea-alexandra-6",
    "code": "CLM-006",
    "name": "Bougainvillea alexandra 'Purple'",
    "botanical": "Bougainvillea alexandra",
    "variant": "Purple",
    "swatch": "#6b3f8c",
    "category": "climbers",
    "isNative": false,
    "specType": "other",
    "groupKey": "bougainvillea alexandra",
    "synonyms": [
      "bougainvilla",
      "bougainvillea",
      "bouganvilla",
      "bouganvillea",
      "buganvilla"
    ]
  },
  {
    "id": "climbers-bougainvillea-7",
    "code": "CLM-007",
    "name": "Bougainvillea 'Barbara Karst'",
    "botanical": "Bougainvillea",
    "variant": "Barbara Karst",
    "category": "climbers",
    "isNative": false,
    "specType": "other",
    "groupKey": "bougainvillea",
    "synonyms": [
      "bougainvilla",
      "bougainvillea",
      "bouganvilla",
      "bouganvillea",
      "buganvilla"
    ]
  },
  {
    "id": "climbers-bougainvillea-8",
    "code": "CLM-008",
    "name": "Bougainvillea 'La Jolla'",
    "botanical": "Bougainvillea",
    "variant": "La Jolla",
    "category": "climbers",
    "isNative": false,
    "specType": "other",
    "groupKey": "bougainvillea",
    "synonyms": [
      "bougainvilla",
      "bougainvillea",
      "bouganvilla",
      "bouganvillea",
      "buganvilla"
    ]
  },
  {
    "id": "climbers-bougainvillea-nana-9",
    "code": "CLM-009",
    "name": "Bougainvillea nana \"Orange\"",
    "botanical": "Bougainvillea nana",
    "variant": "Orange",
    "swatch": "#e07a22",
    "category": "climbers",
    "isNative": false,
    "specType": "other",
    "groupKey": "bougainvillea nana",
    "synonyms": [
      "bougainvilla",
      "bougainvillea",
      "bouganvilla",
      "bouganvillea",
      "buganvilla"
    ]
  },
  {
    "id": "climbers-bougainvillea-nana-10",
    "code": "CLM-010",
    "name": "Bougainvillea nana \"Pink\"",
    "botanical": "Bougainvillea nana",
    "variant": "Pink",
    "swatch": "#d8628f",
    "category": "climbers",
    "isNative": false,
    "specType": "other",
    "groupKey": "bougainvillea nana",
    "synonyms": [
      "bougainvilla",
      "bougainvillea",
      "bouganvilla",
      "bouganvillea",
      "buganvilla"
    ]
  },
  {
    "id": "climbers-bougainvillea-nana-11",
    "code": "CLM-011",
    "name": "Bougainvillea nana \"Red\"",
    "botanical": "Bougainvillea nana",
    "variant": "Red",
    "swatch": "#c8352b",
    "category": "climbers",
    "isNative": false,
    "specType": "other",
    "groupKey": "bougainvillea nana",
    "synonyms": [
      "bougainvilla",
      "bougainvillea",
      "bouganvilla",
      "bouganvillea",
      "buganvilla"
    ]
  },
  {
    "id": "climbers-bougainvillea-nana-12",
    "code": "CLM-012",
    "name": "Bougainvillea nana \"White\"",
    "botanical": "Bougainvillea nana",
    "variant": "White",
    "swatch": "#ffffff",
    "category": "climbers",
    "isNative": false,
    "specType": "other",
    "groupKey": "bougainvillea nana",
    "synonyms": [
      "bougainvilla",
      "bougainvillea",
      "bouganvilla",
      "bouganvillea",
      "buganvilla"
    ]
  },
  {
    "id": "climbers-bougainvillea-nana-13",
    "code": "CLM-013",
    "name": "Bougainvillea nana \"Yellow\"",
    "botanical": "Bougainvillea nana",
    "variant": "Yellow",
    "swatch": "#d9b31c",
    "category": "climbers",
    "isNative": false,
    "specType": "other",
    "groupKey": "bougainvillea nana",
    "synonyms": [
      "bougainvilla",
      "bougainvillea",
      "bouganvilla",
      "bouganvillea",
      "buganvilla"
    ]
  },
  {
    "id": "climbers-bougainvillea-14",
    "code": "CLM-014",
    "name": "Bougainvillea 'Pink Pixie'",
    "botanical": "Bougainvillea",
    "variant": "Pink Pixie",
    "category": "climbers",
    "isNative": false,
    "specType": "other",
    "groupKey": "bougainvillea",
    "synonyms": [
      "bougainvilla",
      "bougainvillea",
      "bouganvilla",
      "bouganvillea",
      "buganvilla"
    ]
  },
  {
    "id": "climbers-bougainvillea-15",
    "code": "CLM-015",
    "name": "Bougainvillea 'Rainbow'",
    "botanical": "Bougainvillea",
    "variant": "Rainbow",
    "category": "climbers",
    "isNative": false,
    "specType": "other",
    "groupKey": "bougainvillea",
    "synonyms": [
      "bougainvilla",
      "bougainvillea",
      "bouganvilla",
      "bouganvillea",
      "buganvilla"
    ]
  },
  {
    "id": "climbers-bougainvillea-16",
    "code": "CLM-016",
    "name": "Bougainvillea 'Thema'",
    "botanical": "Bougainvillea",
    "variant": "Thema",
    "category": "climbers",
    "isNative": false,
    "specType": "other",
    "groupKey": "bougainvillea",
    "synonyms": [
      "bougainvilla",
      "bougainvillea",
      "bouganvilla",
      "bouganvillea",
      "buganvilla"
    ]
  },
  {
    "id": "climbers-cryptostegia-madagascariensis-17",
    "code": "CLM-017",
    "name": "Cryptostegia madagascariensis",
    "botanical": "Cryptostegia madagascariensis",
    "category": "climbers",
    "isNative": false,
    "specType": "other",
    "groupKey": "cryptostegia madagascariensis",
    "synonyms": []
  },
  {
    "id": "climbers-dipladenia-18",
    "code": "CLM-018",
    "name": "Dipladenia \"Crimson\"",
    "botanical": "Dipladenia",
    "variant": "Crimson",
    "swatch": "#a31621",
    "category": "climbers",
    "isNative": false,
    "specType": "other",
    "groupKey": "dipladenia",
    "synonyms": []
  },
  {
    "id": "climbers-ehretia-buxifolia-19",
    "code": "CLM-019",
    "name": "Ehretia buxifolia",
    "botanical": "Ehretia buxifolia",
    "category": "climbers",
    "isNative": false,
    "specType": "other",
    "groupKey": "ehretia buxifolia",
    "synonyms": []
  },
  {
    "id": "climbers-ficus-pumila-20",
    "code": "CLM-020",
    "name": "Ficus pumila",
    "botanical": "Ficus pumila",
    "category": "climbers",
    "isNative": false,
    "specType": "other",
    "groupKey": "ficus pumila",
    "synonyms": []
  },
  {
    "id": "climbers-ipomoea-palmata-21",
    "code": "CLM-021",
    "name": "Ipomoea palmata",
    "botanical": "Ipomoea palmata",
    "category": "climbers",
    "isNative": false,
    "specType": "other",
    "groupKey": "ipomoea palmata",
    "synonyms": []
  },
  {
    "id": "climbers-ipomoea-pes-caprae-22",
    "code": "CLM-022",
    "name": "Ipomoea pes-caprae",
    "botanical": "Ipomoea pes-caprae",
    "commonName": "Beach morning glory",
    "category": "climbers",
    "isNative": false,
    "specType": "other",
    "groupKey": "ipomoea pes-caprae",
    "synonyms": [
      "beach morning glory"
    ]
  },
  {
    "id": "climbers-jacquemontia-pentantha-23",
    "code": "CLM-023",
    "name": "Jacquemontia pentantha",
    "botanical": "Jacquemontia pentantha",
    "category": "climbers",
    "isNative": false,
    "specType": "other",
    "groupKey": "jacquemontia pentantha",
    "synonyms": []
  },
  {
    "id": "climbers-jasminum-grandiflora-24",
    "code": "CLM-024",
    "name": "Jasminum grandiflora",
    "botanical": "Jasminum grandiflora",
    "commonName": "Jasmine",
    "category": "climbers",
    "isNative": false,
    "specType": "other",
    "groupKey": "jasminum grandiflora",
    "synonyms": [
      "yas",
      "yasmine"
    ]
  },
  {
    "id": "climbers-leptadenia-pyrotechnica-25",
    "code": "CLM-025",
    "name": "Leptadenia pyrotechnica",
    "botanical": "Leptadenia pyrotechnica",
    "commonName": "Markh",
    "category": "climbers",
    "isNative": true,
    "specType": "other",
    "groupKey": "leptadenia pyrotechnica",
    "synonyms": [
      "markh"
    ]
  },
  {
    "id": "climbers-lonicera-halliana-26",
    "code": "CLM-026",
    "name": "Lonicera halliana",
    "botanical": "Lonicera halliana",
    "category": "climbers",
    "isNative": false,
    "specType": "other",
    "groupKey": "lonicera halliana",
    "synonyms": []
  },
  {
    "id": "climbers-mandevilla-splendens-27",
    "code": "CLM-027",
    "name": "Mandevilla splendens 'White Fantasy'",
    "botanical": "Mandevilla splendens",
    "variant": "White Fantasy",
    "category": "climbers",
    "isNative": false,
    "specType": "other",
    "groupKey": "mandevilla splendens",
    "synonyms": []
  },
  {
    "id": "climbers-mandevilla-splendens-28",
    "code": "CLM-028",
    "name": "Mandevilla splendens 'Yellow'",
    "botanical": "Mandevilla splendens",
    "variant": "Yellow",
    "swatch": "#d9b31c",
    "category": "climbers",
    "isNative": false,
    "specType": "other",
    "groupKey": "mandevilla splendens",
    "synonyms": []
  },
  {
    "id": "climbers-passiflora-coccinea-29",
    "code": "CLM-029",
    "name": "Passiflora coccinea",
    "botanical": "Passiflora coccinea",
    "category": "climbers",
    "isNative": false,
    "specType": "other",
    "groupKey": "passiflora coccinea",
    "synonyms": []
  },
  {
    "id": "climbers-quisqualis-indica-30",
    "code": "CLM-030",
    "name": "Quisqualis indica",
    "botanical": "Quisqualis indica",
    "category": "climbers",
    "isNative": false,
    "specType": "other",
    "groupKey": "quisqualis indica",
    "synonyms": []
  },
  {
    "id": "climbers-tristellateia-australasiae-31",
    "code": "CLM-031",
    "name": "Tristellateia australasiae",
    "botanical": "Tristellateia australasiae",
    "category": "climbers",
    "isNative": false,
    "specType": "other",
    "groupKey": "tristellateia australasiae",
    "synonyms": []
  },
  {
    "id": "fruit-trees-artocarpus-heterophyllus-1",
    "code": "FRT-001",
    "name": "Artocarpus heterophyllus (Jackfruit)",
    "botanical": "Artocarpus heterophyllus",
    "commonName": "Jackfruit",
    "category": "fruit-trees",
    "isNative": false,
    "specType": "other",
    "groupKey": "artocarpus heterophyllus",
    "synonyms": []
  },
  {
    "id": "fruit-trees-carica-papaya-2",
    "code": "FRT-002",
    "name": "Carica papaya",
    "botanical": "Carica papaya",
    "category": "fruit-trees",
    "isNative": false,
    "specType": "other",
    "groupKey": "carica papaya",
    "synonyms": []
  },
  {
    "id": "fruit-trees-citrus-3",
    "code": "FRT-003",
    "name": "Citrus 'Bin Zaheer'",
    "botanical": "Citrus",
    "variant": "Bin Zaheer",
    "category": "fruit-trees",
    "isNative": false,
    "specType": "other",
    "groupKey": "citrus",
    "synonyms": []
  },
  {
    "id": "fruit-trees-citrus-4",
    "code": "FRT-004",
    "name": "Citrus 'Lemon'",
    "botanical": "Citrus",
    "variant": "Lemon",
    "category": "fruit-trees",
    "isNative": false,
    "specType": "other",
    "groupKey": "citrus",
    "synonyms": []
  },
  {
    "id": "fruit-trees-citrus-5",
    "code": "FRT-005",
    "name": "Citrus 'Orange'",
    "botanical": "Citrus",
    "variant": "Orange",
    "swatch": "#e07a22",
    "category": "fruit-trees",
    "isNative": false,
    "specType": "other",
    "groupKey": "citrus",
    "synonyms": []
  },
  {
    "id": "fruit-trees-citrus-6",
    "code": "FRT-006",
    "name": "Citrus 'West Indian Lime'",
    "botanical": "Citrus",
    "variant": "West Indian Lime",
    "category": "fruit-trees",
    "isNative": false,
    "specType": "other",
    "groupKey": "citrus",
    "synonyms": []
  },
  {
    "id": "fruit-trees-citrus-hystrix-7",
    "code": "FRT-007",
    "name": "Citrus hystrix \"Kaffir Lime\"",
    "botanical": "Citrus hystrix",
    "variant": "Kaffir Lime",
    "category": "fruit-trees",
    "isNative": false,
    "specType": "other",
    "groupKey": "citrus hystrix",
    "synonyms": []
  },
  {
    "id": "fruit-trees-ficus-carica-8",
    "code": "FRT-008",
    "name": "Ficus carica (Fig)",
    "botanical": "Ficus carica",
    "commonName": "Fig",
    "category": "fruit-trees",
    "isNative": false,
    "specType": "other",
    "groupKey": "ficus carica",
    "synonyms": []
  },
  {
    "id": "fruit-trees-mangifera-indica-9",
    "code": "FRT-009",
    "name": "Mangifera indica (Mango)",
    "botanical": "Mangifera indica",
    "commonName": "Mango",
    "category": "fruit-trees",
    "isNative": false,
    "specType": "other",
    "groupKey": "mangifera indica",
    "synonyms": []
  },
  {
    "id": "fruit-trees-manilkara-zapota-10",
    "code": "FRT-010",
    "name": "Manilkara zapota (Chikoo)",
    "botanical": "Manilkara zapota",
    "commonName": "Chikoo",
    "category": "fruit-trees",
    "isNative": false,
    "specType": "other",
    "groupKey": "manilkara zapota",
    "synonyms": []
  },
  {
    "id": "fruit-trees-morus-alba-11",
    "code": "FRT-011",
    "name": "Morus alba (Mulberry)",
    "botanical": "Morus alba",
    "commonName": "Mulberry",
    "category": "fruit-trees",
    "isNative": false,
    "specType": "other",
    "groupKey": "morus alba",
    "synonyms": []
  },
  {
    "id": "fruit-trees-morus-alba-12",
    "code": "FRT-012",
    "name": "Morus alba 'Pendula' (Mulberry)",
    "botanical": "Morus alba",
    "commonName": "Mulberry",
    "variant": "Pendula",
    "category": "fruit-trees",
    "isNative": false,
    "specType": "other",
    "groupKey": "morus alba",
    "synonyms": []
  },
  {
    "id": "fruit-trees-morus-platanifolia-13",
    "code": "FRT-013",
    "name": "Morus platanifolia (Mulberry)",
    "botanical": "Morus platanifolia",
    "commonName": "Mulberry",
    "category": "fruit-trees",
    "isNative": false,
    "specType": "other",
    "groupKey": "morus platanifolia",
    "synonyms": []
  },
  {
    "id": "fruit-trees-morus-trilobata-14",
    "code": "FRT-014",
    "name": "Morus trilobata (Mulberry)",
    "botanical": "Morus trilobata",
    "commonName": "Mulberry",
    "category": "fruit-trees",
    "isNative": false,
    "specType": "other",
    "groupKey": "morus trilobata",
    "synonyms": []
  },
  {
    "id": "fruit-trees-psidium-guajava-15",
    "code": "FRT-015",
    "name": "Psidium guajava (Guava)",
    "botanical": "Psidium guajava",
    "commonName": "Guava",
    "category": "fruit-trees",
    "isNative": false,
    "specType": "other",
    "groupKey": "psidium guajava",
    "synonyms": []
  },
  {
    "id": "fruit-trees-punica-granatum-16",
    "code": "FRT-016",
    "name": "Punica granatum (Pomegranate)",
    "botanical": "Punica granatum",
    "commonName": "Pomegranate",
    "category": "fruit-trees",
    "isNative": false,
    "specType": "other",
    "groupKey": "punica granatum",
    "synonyms": []
  },
  {
    "id": "fruit-trees-syzygium-samarangense-17",
    "code": "FRT-017",
    "name": "Syzygium samarangense (Water Apple)",
    "botanical": "Syzygium samarangense",
    "commonName": "Water Apple",
    "category": "fruit-trees",
    "isNative": false,
    "specType": "other",
    "groupKey": "syzygium samarangense",
    "synonyms": []
  },
  {
    "id": "succulents-adenium-obesum-1",
    "code": "SUC-001",
    "name": "Adenium obesum \"Pink\"",
    "botanical": "Adenium obesum",
    "variant": "Pink",
    "swatch": "#d8628f",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "adenium obesum",
    "synonyms": []
  },
  {
    "id": "succulents-adenium-obesum-2",
    "code": "SUC-002",
    "name": "Adenium obesum \"Red\"",
    "botanical": "Adenium obesum",
    "variant": "Red",
    "swatch": "#c8352b",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "adenium obesum",
    "synonyms": []
  },
  {
    "id": "succulents-adenium-obesum-3",
    "code": "SUC-003",
    "name": "Adenium obesum \"White\"",
    "botanical": "Adenium obesum",
    "variant": "White",
    "swatch": "#ffffff",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "adenium obesum",
    "synonyms": []
  },
  {
    "id": "succulents-adenium-obesum-4",
    "code": "SUC-004",
    "name": "Adenium obesum (Grafted)",
    "botanical": "Adenium obesum",
    "commonName": "Grafted",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "adenium obesum",
    "synonyms": []
  },
  {
    "id": "succulents-agave-americana-5",
    "code": "SUC-005",
    "name": "Agave americana",
    "botanical": "Agave americana",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "agave americana",
    "synonyms": []
  },
  {
    "id": "succulents-agave-americana-6",
    "code": "SUC-006",
    "name": "Agave americana 'Marginata'",
    "botanical": "Agave americana",
    "variant": "Marginata",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "agave americana",
    "synonyms": []
  },
  {
    "id": "succulents-agave-attenuata-7",
    "code": "SUC-007",
    "name": "Agave attenuata",
    "botanical": "Agave attenuata",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "agave attenuata",
    "synonyms": []
  },
  {
    "id": "succulents-agave-attenuata-8",
    "code": "SUC-008",
    "name": "Agave attenuata 'Variegata'",
    "botanical": "Agave attenuata",
    "variant": "Variegata",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "agave attenuata",
    "synonyms": []
  },
  {
    "id": "succulents-agave-angustifolia-9",
    "code": "SUC-009",
    "name": "Agave angustifolia",
    "botanical": "Agave angustifolia",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "agave angustifolia",
    "synonyms": []
  },
  {
    "id": "succulents-agave-sisalana-10",
    "code": "SUC-010",
    "name": "Agave sisalana",
    "botanical": "Agave sisalana",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "agave sisalana",
    "synonyms": []
  },
  {
    "id": "succulents-aloe-microstigma-11",
    "code": "SUC-011",
    "name": "Aloe microstigma",
    "botanical": "Aloe microstigma",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "aloe microstigma",
    "synonyms": []
  },
  {
    "id": "succulents-aloe-vera-12",
    "code": "SUC-012",
    "name": "Aloe vera",
    "botanical": "Aloe vera",
    "commonName": "Aloe vera",
    "category": "succulents",
    "isNative": true,
    "specType": "other",
    "groupKey": "aloe vera",
    "synonyms": []
  },
  {
    "id": "succulents-beaucarnea-recurvata-13",
    "code": "SUC-013",
    "name": "Beaucarnea recurvata",
    "botanical": "Beaucarnea recurvata",
    "commonName": "Ponytail palm",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "beaucarnea recurvata",
    "synonyms": [
      "ponytail palm"
    ]
  },
  {
    "id": "succulents-carpobrotus-edulis-14",
    "code": "SUC-014",
    "name": "Carpobrotus edulis",
    "botanical": "Carpobrotus edulis",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "carpobrotus edulis",
    "synonyms": []
  },
  {
    "id": "succulents-crassula-argentea-15",
    "code": "SUC-015",
    "name": "Crassula argentea (Portulacaria afra)",
    "botanical": "Crassula argentea",
    "commonName": "Portulacaria afra",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "crassula argentea",
    "synonyms": []
  },
  {
    "id": "succulents-echinocactus-grusonii-16",
    "code": "SUC-016",
    "name": "Echinocactus grusonii",
    "botanical": "Echinocactus grusonii",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "echinocactus grusonii",
    "synonyms": []
  },
  {
    "id": "succulents-euphorbia-millii-17",
    "code": "SUC-017",
    "name": "Euphorbia millii",
    "botanical": "Euphorbia millii",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "euphorbia millii",
    "synonyms": []
  },
  {
    "id": "succulents-euphorbia-tirucalli-18",
    "code": "SUC-018",
    "name": "Euphorbia tirucalli",
    "botanical": "Euphorbia tirucalli",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "euphorbia tirucalli",
    "synonyms": []
  },
  {
    "id": "succulents-euphorbia-trigona-19",
    "code": "SUC-019",
    "name": "Euphorbia trigona",
    "botanical": "Euphorbia trigona",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "euphorbia trigona",
    "synonyms": []
  },
  {
    "id": "succulents-furcraea-foetida-20",
    "code": "SUC-020",
    "name": "Furcraea foetida 'Mediopicta'",
    "botanical": "Furcraea foetida",
    "variant": "Mediopicta",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "furcraea foetida",
    "synonyms": []
  },
  {
    "id": "succulents-furcraea-gigantea-21",
    "code": "SUC-021",
    "name": "Furcraea gigantea",
    "botanical": "Furcraea gigantea",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "furcraea gigantea",
    "synonyms": []
  },
  {
    "id": "succulents-lampranthus-spectabilis-22",
    "code": "SUC-022",
    "name": "Lampranthus spectabilis",
    "botanical": "Lampranthus spectabilis",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "lampranthus spectabilis",
    "synonyms": []
  },
  {
    "id": "succulents-opuntia-ficus-indica-23",
    "code": "SUC-023",
    "name": "Opuntia ficus-indica",
    "botanical": "Opuntia ficus-indica",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "opuntia ficus-indica",
    "synonyms": []
  },
  {
    "id": "succulents-opuntia-microdasys-24",
    "code": "SUC-024",
    "name": "Opuntia microdasys",
    "botanical": "Opuntia microdasys",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "opuntia microdasys",
    "synonyms": []
  },
  {
    "id": "succulents-pachypodium-lamerei-25",
    "code": "SUC-025",
    "name": "Pachypodium lamerei",
    "botanical": "Pachypodium lamerei",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "pachypodium lamerei",
    "synonyms": []
  },
  {
    "id": "succulents-pedilanthus-tithymaloides-26",
    "code": "SUC-026",
    "name": "Pedilanthus tithymaloides",
    "botanical": "Pedilanthus tithymaloides",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "pedilanthus tithymaloides",
    "synonyms": []
  },
  {
    "id": "succulents-portulaca-27",
    "code": "SUC-027",
    "name": "Portulaca \"Single Flower\" (Mix Colours)",
    "botanical": "Portulaca",
    "commonName": "Mix Colours",
    "variant": "Single Flower",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "portulaca",
    "synonyms": []
  },
  {
    "id": "succulents-portulaca-grandiflora-28",
    "code": "SUC-028",
    "name": "Portulaca grandiflora",
    "botanical": "Portulaca grandiflora",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "portulaca grandiflora",
    "synonyms": []
  },
  {
    "id": "succulents-sansevieria-stuckyi-29",
    "code": "SUC-029",
    "name": "Sansevieria stuckyi",
    "botanical": "Sansevieria stuckyi",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "sansevieria stuckyi",
    "synonyms": []
  },
  {
    "id": "succulents-sansevieria-trifasciata-30",
    "code": "SUC-030",
    "name": "Sansevieria trifasciata",
    "botanical": "Sansevieria trifasciata",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "sansevieria trifasciata",
    "synonyms": []
  },
  {
    "id": "succulents-sansevieria-trifasciata-31",
    "code": "SUC-031",
    "name": "Sansevieria trifasciata 'Golden Hahnii'",
    "botanical": "Sansevieria trifasciata",
    "variant": "Golden Hahnii",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "sansevieria trifasciata",
    "synonyms": []
  },
  {
    "id": "succulents-sansevieria-trifasciata-32",
    "code": "SUC-032",
    "name": "Sansevieria trifasciata 'Laurentii'",
    "botanical": "Sansevieria trifasciata",
    "variant": "Laurentii",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "sansevieria trifasciata",
    "synonyms": []
  },
  {
    "id": "succulents-sesuvium-portulacastrum-33",
    "code": "SUC-033",
    "name": "Sesuvium portulacastrum \"Green\"",
    "botanical": "Sesuvium portulacastrum",
    "commonName": "Sea purslane",
    "variant": "Green",
    "swatch": "#4b7f4f",
    "category": "succulents",
    "isNative": true,
    "specType": "other",
    "groupKey": "sesuvium portulacastrum",
    "synonyms": [
      "sea purslane"
    ]
  },
  {
    "id": "succulents-sesuvium-portulacastrum-34",
    "code": "SUC-034",
    "name": "Sesuvium portulacastrum \"Red\"",
    "botanical": "Sesuvium portulacastrum",
    "commonName": "Sea purslane",
    "variant": "Red",
    "swatch": "#c8352b",
    "category": "succulents",
    "isNative": true,
    "specType": "other",
    "groupKey": "sesuvium portulacastrum",
    "synonyms": [
      "sea purslane"
    ]
  },
  {
    "id": "succulents-yucca-desmettiana-35",
    "code": "SUC-035",
    "name": "Yucca desmettiana",
    "botanical": "Yucca desmettiana",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "yucca desmettiana",
    "synonyms": []
  },
  {
    "id": "succulents-yucca-aloifolia-36",
    "code": "SUC-036",
    "name": "Yucca aloifolia",
    "botanical": "Yucca aloifolia",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "yucca aloifolia",
    "synonyms": []
  },
  {
    "id": "succulents-yucca-elephantipes-37",
    "code": "SUC-037",
    "name": "Yucca elephantipes",
    "botanical": "Yucca elephantipes",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "yucca elephantipes",
    "synonyms": []
  },
  {
    "id": "succulents-yucca-elephantipes-38",
    "code": "SUC-038",
    "name": "Yucca elephantipes 'Variegata'",
    "botanical": "Yucca elephantipes",
    "variant": "Variegata",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "yucca elephantipes",
    "synonyms": []
  },
  {
    "id": "succulents-yucca-filamentosa-39",
    "code": "SUC-039",
    "name": "Yucca filamentosa",
    "botanical": "Yucca filamentosa",
    "category": "succulents",
    "isNative": false,
    "specType": "other",
    "groupKey": "yucca filamentosa",
    "synonyms": []
  },
  {
    "id": "grasses-arundo-donax-1",
    "code": "GRS-001",
    "name": "Arundo donax",
    "botanical": "Arundo donax",
    "category": "grasses",
    "isNative": true,
    "specType": "other",
    "groupKey": "arundo donax",
    "synonyms": []
  },
  {
    "id": "grasses-bambusa-2",
    "code": "GRS-002",
    "name": "Bambusa 'Green'",
    "botanical": "Bambusa",
    "variant": "Green",
    "swatch": "#4b7f4f",
    "category": "grasses",
    "isNative": false,
    "specType": "other",
    "groupKey": "bambusa",
    "synonyms": [
      "bamboo",
      "khayzaran"
    ]
  },
  {
    "id": "grasses-bambusa-variegata-3",
    "code": "GRS-003",
    "name": "Bambusa variegata",
    "botanical": "Bambusa variegata",
    "category": "grasses",
    "isNative": false,
    "specType": "other",
    "groupKey": "bambusa variegata",
    "synonyms": [
      "bamboo",
      "khayzaran"
    ]
  },
  {
    "id": "grasses-bambusa-ventricosa-4",
    "code": "GRS-004",
    "name": "Bambusa ventricosa",
    "botanical": "Bambusa ventricosa",
    "category": "grasses",
    "isNative": false,
    "specType": "other",
    "groupKey": "bambusa ventricosa",
    "synonyms": [
      "bamboo",
      "khayzaran"
    ]
  },
  {
    "id": "grasses-bambusa-vulgaris-5",
    "code": "GRS-005",
    "name": "Bambusa vulgaris",
    "botanical": "Bambusa vulgaris",
    "commonName": "Common bamboo",
    "category": "grasses",
    "isNative": false,
    "specType": "other",
    "groupKey": "bambusa vulgaris",
    "synonyms": [
      "bamboo",
      "common bamboo",
      "khayzaran"
    ]
  },
  {
    "id": "grasses-cortaderia-selloana-6",
    "code": "GRS-006",
    "name": "Cortaderia selloana",
    "botanical": "Cortaderia selloana",
    "commonName": "Pampas grass",
    "category": "grasses",
    "isNative": false,
    "specType": "other",
    "groupKey": "cortaderia selloana",
    "synonyms": [
      "pampas",
      "pampas grass"
    ]
  },
  {
    "id": "grasses-muhlenbergia-capillaris-7",
    "code": "GRS-007",
    "name": "Muhlenbergia capillaris 'Regal Mist'",
    "botanical": "Muhlenbergia capillaris",
    "variant": "Regal Mist",
    "category": "grasses",
    "isNative": false,
    "specType": "other",
    "groupKey": "muhlenbergia capillaris",
    "synonyms": []
  },
  {
    "id": "grasses-pennisetum-setaceum-8",
    "code": "GRS-008",
    "name": "Pennisetum setaceum",
    "botanical": "Pennisetum setaceum",
    "commonName": "Fountain grass",
    "category": "grasses",
    "isNative": false,
    "specType": "other",
    "groupKey": "pennisetum setaceum",
    "synonyms": [
      "fountain grass"
    ]
  },
  {
    "id": "grasses-pennisetum-setaceum-9",
    "code": "GRS-009",
    "name": "Pennisetum setaceum 'Rubrum'",
    "botanical": "Pennisetum setaceum",
    "commonName": "Fountain grass",
    "variant": "Rubrum",
    "category": "grasses",
    "isNative": false,
    "specType": "other",
    "groupKey": "pennisetum setaceum",
    "synonyms": [
      "fountain grass"
    ]
  },
  {
    "id": "grasses-phragmites-australis-10",
    "code": "GRS-010",
    "name": "Phragmites australis",
    "botanical": "Phragmites australis",
    "category": "grasses",
    "isNative": true,
    "specType": "other",
    "groupKey": "phragmites australis",
    "synonyms": []
  },
  {
    "id": "grasses-stenotaphrum-secundatum-11",
    "code": "GRS-011",
    "name": "Stenotaphrum secundatum (St. Augustine Grass)",
    "botanical": "Stenotaphrum secundatum",
    "commonName": "St. Augustine Grass",
    "category": "grasses",
    "isNative": false,
    "specType": "other",
    "groupKey": "stenotaphrum secundatum",
    "synonyms": []
  },
  {
    "id": "grasses-zoysia-tenuifolia-12",
    "code": "GRS-012",
    "name": "Zoysia tenuifolia",
    "botanical": "Zoysia tenuifolia",
    "category": "grasses",
    "isNative": false,
    "specType": "other",
    "groupKey": "zoysia tenuifolia",
    "synonyms": []
  },
  {
    "id": "herbs-hedychium-coronarium-1",
    "code": "HRB-001",
    "name": "Hedychium coronarium",
    "botanical": "Hedychium coronarium",
    "category": "herbs",
    "isNative": false,
    "specType": "other",
    "groupKey": "hedychium coronarium",
    "synonyms": []
  },
  {
    "id": "herbs-heliconia-acuminata-2",
    "code": "HRB-002",
    "name": "Heliconia acuminata",
    "botanical": "Heliconia acuminata",
    "category": "herbs",
    "isNative": false,
    "specType": "other",
    "groupKey": "heliconia acuminata",
    "synonyms": []
  },
  {
    "id": "herbs-mentha-spp-3",
    "code": "HRB-003",
    "name": "Mentha spp. (Mint)",
    "botanical": "Mentha spp.",
    "commonName": "Mint",
    "category": "herbs",
    "isNative": false,
    "specType": "other",
    "groupKey": "mentha spp.",
    "synonyms": [
      "mint"
    ]
  },
  {
    "id": "herbs-murraya-koenigii-4",
    "code": "HRB-004",
    "name": "Murraya koenigii (Curry Leaf Tree)",
    "botanical": "Murraya koenigii",
    "commonName": "Curry Leaf Tree",
    "category": "herbs",
    "isNative": false,
    "specType": "other",
    "groupKey": "murraya koenigii",
    "synonyms": [
      "curry leaf"
    ]
  },
  {
    "id": "herbs-myrtus-communis-5",
    "code": "HRB-005",
    "name": "Myrtus communis",
    "botanical": "Myrtus communis",
    "category": "herbs",
    "isNative": false,
    "specType": "other",
    "groupKey": "myrtus communis",
    "synonyms": []
  },
  {
    "id": "herbs-myrtus-communis-6",
    "code": "HRB-006",
    "name": "Myrtus communis 'Compacta'",
    "botanical": "Myrtus communis",
    "variant": "Compacta",
    "category": "herbs",
    "isNative": false,
    "specType": "other",
    "groupKey": "myrtus communis",
    "synonyms": []
  },
  {
    "id": "herbs-ocimum-basilicum-7",
    "code": "HRB-007",
    "name": "Ocimum basilicum (Sweet Basil)",
    "botanical": "Ocimum basilicum",
    "commonName": "Sweet Basil",
    "category": "herbs",
    "isNative": false,
    "specType": "other",
    "groupKey": "ocimum basilicum",
    "synonyms": [
      "basil",
      "habaq"
    ]
  },
  {
    "id": "herbs-petroselinum-crispum-8",
    "code": "HRB-008",
    "name": "Petroselinum crispum (Parsley)",
    "botanical": "Petroselinum crispum",
    "commonName": "Parsley",
    "category": "herbs",
    "isNative": false,
    "specType": "other",
    "groupKey": "petroselinum crispum",
    "synonyms": [
      "parsley"
    ]
  },
  {
    "id": "herbs-rosmarinus-officinalis-9",
    "code": "HRB-009",
    "name": "Rosmarinus officinalis (Rosemary)",
    "botanical": "Rosmarinus officinalis",
    "commonName": "Rosemary",
    "category": "herbs",
    "isNative": false,
    "specType": "other",
    "groupKey": "rosmarinus officinalis",
    "synonyms": [
      "rosemary"
    ]
  },
  {
    "id": "herbs-salvia-officinalis-10",
    "code": "HRB-010",
    "name": "Salvia officinalis (Sage)",
    "botanical": "Salvia officinalis",
    "commonName": "Sage",
    "category": "herbs",
    "isNative": false,
    "specType": "other",
    "groupKey": "salvia officinalis",
    "synonyms": [
      "sage"
    ]
  },
  {
    "id": "herbs-zanthoxylum-odorum-11",
    "code": "HRB-011",
    "name": "Zanthoxylum odorum",
    "botanical": "Zanthoxylum odorum",
    "category": "herbs",
    "isNative": false,
    "specType": "other",
    "groupKey": "zanthoxylum odorum",
    "synonyms": []
  },
  {
    "id": "shaped-plants-ficus-1",
    "code": "SHP-001",
    "name": "Ficus 'Twisted 2 heads'",
    "botanical": "Ficus",
    "variant": "Twisted 2 heads",
    "category": "shaped-plants",
    "isNative": false,
    "specType": "other",
    "groupKey": "ficus",
    "synonyms": []
  },
  {
    "id": "shaped-plants-bougainvillea-2",
    "code": "SHP-002",
    "name": "Bougainvillea 'Cone Shape'",
    "botanical": "Bougainvillea",
    "variant": "Cone Shape",
    "category": "shaped-plants",
    "isNative": false,
    "specType": "other",
    "groupKey": "bougainvillea",
    "synonyms": [
      "bougainvilla",
      "bougainvillea",
      "bouganvilla",
      "bouganvillea",
      "buganvilla"
    ]
  },
  {
    "id": "shaped-plants-bougainvillea-3",
    "code": "SHP-003",
    "name": "Bougainvillea 'Multi Heads'",
    "botanical": "Bougainvillea",
    "variant": "Multi Heads",
    "category": "shaped-plants",
    "isNative": false,
    "specType": "other",
    "groupKey": "bougainvillea",
    "synonyms": [
      "bougainvilla",
      "bougainvillea",
      "bouganvilla",
      "bouganvillea",
      "buganvilla"
    ]
  },
  {
    "id": "shaped-plants-ehretia-microphylla-4",
    "code": "SHP-004",
    "name": "Ehretia microphylla \"Bird Shape\"",
    "botanical": "Ehretia microphylla",
    "variant": "Bird Shape",
    "category": "shaped-plants",
    "isNative": false,
    "specType": "other",
    "groupKey": "ehretia microphylla",
    "synonyms": []
  },
  {
    "id": "shaped-plants-ehretia-microphylla-5",
    "code": "SHP-005",
    "name": "Ehretia microphylla \"Bottle Shape\"",
    "botanical": "Ehretia microphylla",
    "variant": "Bottle Shape",
    "category": "shaped-plants",
    "isNative": false,
    "specType": "other",
    "groupKey": "ehretia microphylla",
    "synonyms": []
  },
  {
    "id": "shaped-plants-ehretia-microphylla-6",
    "code": "SHP-006",
    "name": "Ehretia microphylla \"Cone Shape Small\"",
    "botanical": "Ehretia microphylla",
    "variant": "Cone Shape Small",
    "category": "shaped-plants",
    "isNative": false,
    "specType": "other",
    "groupKey": "ehretia microphylla",
    "synonyms": []
  },
  {
    "id": "shaped-plants-ehretia-microphylla-7",
    "code": "SHP-007",
    "name": "Ehretia microphylla \"Cone Shape\"",
    "botanical": "Ehretia microphylla",
    "variant": "Cone Shape",
    "category": "shaped-plants",
    "isNative": false,
    "specType": "other",
    "groupKey": "ehretia microphylla",
    "synonyms": []
  },
  {
    "id": "shaped-plants-ehretia-microphylla-8",
    "code": "SHP-008",
    "name": "Ehretia microphylla \"Deer Shape\"",
    "botanical": "Ehretia microphylla",
    "variant": "Deer Shape",
    "category": "shaped-plants",
    "isNative": false,
    "specType": "other",
    "groupKey": "ehretia microphylla",
    "synonyms": []
  },
  {
    "id": "shaped-plants-ehretia-microphylla-9",
    "code": "SHP-009",
    "name": "Ehretia microphylla \"Dinosaurs Shape\"",
    "botanical": "Ehretia microphylla",
    "variant": "Dinosaurs Shape",
    "category": "shaped-plants",
    "isNative": false,
    "specType": "other",
    "groupKey": "ehretia microphylla",
    "synonyms": []
  },
  {
    "id": "shaped-plants-ehretia-microphylla-10",
    "code": "SHP-010",
    "name": "Ehretia microphylla \"Elephant Shape\"",
    "botanical": "Ehretia microphylla",
    "variant": "Elephant Shape",
    "category": "shaped-plants",
    "isNative": false,
    "specType": "other",
    "groupKey": "ehretia microphylla",
    "synonyms": []
  },
  {
    "id": "shaped-plants-ehretia-microphylla-11",
    "code": "SHP-011",
    "name": "Ehretia microphylla \"Horse Shape\"",
    "botanical": "Ehretia microphylla",
    "variant": "Horse Shape",
    "category": "shaped-plants",
    "isNative": false,
    "specType": "other",
    "groupKey": "ehretia microphylla",
    "synonyms": []
  },
  {
    "id": "shaped-plants-ehretia-microphylla-12",
    "code": "SHP-012",
    "name": "Ehretia microphylla \"Peacock Shape\"",
    "botanical": "Ehretia microphylla",
    "variant": "Peacock Shape",
    "category": "shaped-plants",
    "isNative": false,
    "specType": "other",
    "groupKey": "ehretia microphylla",
    "synonyms": []
  },
  {
    "id": "shaped-plants-ehretia-microphylla-13",
    "code": "SHP-013",
    "name": "Ehretia microphylla \"Rabbit Shape\"",
    "botanical": "Ehretia microphylla",
    "variant": "Rabbit Shape",
    "category": "shaped-plants",
    "isNative": false,
    "specType": "other",
    "groupKey": "ehretia microphylla",
    "synonyms": []
  },
  {
    "id": "shaped-plants-ehretia-microphylla-14",
    "code": "SHP-014",
    "name": "Ehretia microphylla \"Stag Shape\"",
    "botanical": "Ehretia microphylla",
    "variant": "Stag Shape",
    "category": "shaped-plants",
    "isNative": false,
    "specType": "other",
    "groupKey": "ehretia microphylla",
    "synonyms": []
  },
  {
    "id": "shaped-plants-ehretia-microphylla-15",
    "code": "SHP-015",
    "name": "Ehretia microphylla \"Tiger Shape\"",
    "botanical": "Ehretia microphylla",
    "variant": "Tiger Shape",
    "category": "shaped-plants",
    "isNative": false,
    "specType": "other",
    "groupKey": "ehretia microphylla",
    "synonyms": []
  },
  {
    "id": "shaped-plants-ficus-16",
    "code": "SHP-016",
    "name": "Ficus 'Cone Shape'",
    "botanical": "Ficus",
    "variant": "Cone Shape",
    "category": "shaped-plants",
    "isNative": false,
    "specType": "other",
    "groupKey": "ficus",
    "synonyms": []
  },
  {
    "id": "shaped-plants-ficus-hawaii-17",
    "code": "SHP-017",
    "name": "Ficus hawaii 'Topiary'",
    "botanical": "Ficus hawaii",
    "variant": "Topiary",
    "category": "shaped-plants",
    "isNative": false,
    "specType": "other",
    "groupKey": "ficus hawaii",
    "synonyms": []
  },
  {
    "id": "shaped-plants-ficus-hawaii-18",
    "code": "SHP-018",
    "name": "Ficus hawaii 'Topiary 5-6 heads'",
    "botanical": "Ficus hawaii",
    "variant": "Topiary 5-6 heads",
    "category": "shaped-plants",
    "isNative": false,
    "specType": "other",
    "groupKey": "ficus hawaii",
    "synonyms": []
  },
  {
    "id": "shaped-plants-ficus-19",
    "code": "SHP-019",
    "name": "Ficus 'Three Steps'",
    "botanical": "Ficus",
    "variant": "Three Steps",
    "category": "shaped-plants",
    "isNative": false,
    "specType": "other",
    "groupKey": "ficus",
    "synonyms": []
  },
  {
    "id": "shaped-plants-ficus-20",
    "code": "SHP-020",
    "name": "Ficus 'Twisted 3 heads'",
    "botanical": "Ficus",
    "variant": "Twisted 3 heads",
    "category": "shaped-plants",
    "isNative": false,
    "specType": "other",
    "groupKey": "ficus",
    "synonyms": []
  },
  {
    "id": "shaped-plants-ficus-21",
    "code": "SHP-021",
    "name": "Ficus 'Twisted Cage'",
    "botanical": "Ficus",
    "variant": "Twisted Cage",
    "category": "shaped-plants",
    "isNative": false,
    "specType": "other",
    "groupKey": "ficus",
    "synonyms": []
  },
  {
    "id": "shaped-plants-ficus-22",
    "code": "SHP-022",
    "name": "Ficus 'Twisted Green Small'",
    "botanical": "Ficus",
    "variant": "Twisted Green Small",
    "category": "shaped-plants",
    "isNative": false,
    "specType": "other",
    "groupKey": "ficus",
    "synonyms": []
  },
  {
    "id": "shaped-plants-ficus-23",
    "code": "SHP-023",
    "name": "Ficus 'Twisted Hanging'",
    "botanical": "Ficus",
    "variant": "Twisted Hanging",
    "category": "shaped-plants",
    "isNative": false,
    "specType": "other",
    "groupKey": "ficus",
    "synonyms": []
  },
  {
    "id": "shaped-plants-ficus-24",
    "code": "SHP-024",
    "name": "Ficus 'Twisted Snake'",
    "botanical": "Ficus",
    "variant": "Twisted Snake",
    "category": "shaped-plants",
    "isNative": false,
    "specType": "other",
    "groupKey": "ficus",
    "synonyms": []
  },
  {
    "id": "aquatics-cyperus-papyrus-1",
    "code": "AQU-001",
    "name": "Cyperus papyrus",
    "botanical": "Cyperus papyrus",
    "commonName": "Papyrus",
    "category": "aquatics",
    "isNative": false,
    "specType": "other",
    "groupKey": "cyperus papyrus",
    "synonyms": [
      "papyrus"
    ]
  },
  {
    "id": "aquatics-lotus-spp-2",
    "code": "AQU-002",
    "name": "Lotus spp.",
    "botanical": "Lotus spp.",
    "category": "aquatics",
    "isNative": false,
    "specType": "other",
    "groupKey": "lotus spp.",
    "synonyms": []
  },
  {
    "id": "aquatics-nymphaea-mexicana-3",
    "code": "AQU-003",
    "name": "Nymphaea mexicana",
    "botanical": "Nymphaea mexicana",
    "commonName": "Water lily",
    "category": "aquatics",
    "isNative": false,
    "specType": "other",
    "groupKey": "nymphaea mexicana",
    "synonyms": [
      "water lily"
    ]
  },
  {
    "id": "aquatics-pontederia-cordata-4",
    "code": "AQU-004",
    "name": "Pontederia cordata",
    "botanical": "Pontederia cordata",
    "category": "aquatics",
    "isNative": false,
    "specType": "other",
    "groupKey": "pontederia cordata",
    "synonyms": []
  },
  {
    "id": "aquatics-typha-latifolia-5",
    "code": "AQU-005",
    "name": "Typha latifolia",
    "botanical": "Typha latifolia",
    "commonName": "Bulrush",
    "category": "aquatics",
    "isNative": false,
    "specType": "other",
    "groupKey": "typha latifolia",
    "synonyms": [
      "bulrush"
    ]
  },
  {
    "id": "aquatics-typha-minima-6",
    "code": "AQU-006",
    "name": "Typha minima",
    "botanical": "Typha minima",
    "category": "aquatics",
    "isNative": false,
    "specType": "other",
    "groupKey": "typha minima",
    "synonyms": []
  },
  {
    "id": "seasonal-ageratum-houstonianum-1",
    "code": "SEA-001",
    "name": "Ageratum houstonianum \"Mix Colors\"",
    "botanical": "Ageratum houstonianum",
    "variant": "Mix Colors",
    "swatch": "#e8512a",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "ageratum houstonianum",
    "synonyms": []
  },
  {
    "id": "seasonal-alyssum-maritima-2",
    "code": "SEA-002",
    "name": "Alyssum maritima \"Mix Colors\"",
    "botanical": "Alyssum maritima",
    "variant": "Mix Colors",
    "swatch": "#e8512a",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "alyssum maritima",
    "synonyms": []
  },
  {
    "id": "seasonal-amaranthus-caudatus-3",
    "code": "SEA-003",
    "name": "Amaranthus caudatus \"Mix Colors\"",
    "botanical": "Amaranthus caudatus",
    "variant": "Mix Colors",
    "swatch": "#e8512a",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "amaranthus caudatus",
    "synonyms": []
  },
  {
    "id": "seasonal-amaranthus-tricolor-4",
    "code": "SEA-004",
    "name": "Amaranthus tricolor",
    "botanical": "Amaranthus tricolor",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "amaranthus tricolor",
    "synonyms": []
  },
  {
    "id": "seasonal-antirrhinum-majus-5",
    "code": "SEA-005",
    "name": "Antirrhinum majus",
    "botanical": "Antirrhinum majus",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "antirrhinum majus",
    "synonyms": []
  },
  {
    "id": "seasonal-calendula-officinalis-6",
    "code": "SEA-006",
    "name": "Calendula officinalis \"Mix Colors\"",
    "botanical": "Calendula officinalis",
    "variant": "Mix Colors",
    "swatch": "#e8512a",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "calendula officinalis",
    "synonyms": []
  },
  {
    "id": "seasonal-campanula-glomerata-7",
    "code": "SEA-007",
    "name": "Campanula glomerata",
    "botanical": "Campanula glomerata",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "campanula glomerata",
    "synonyms": []
  },
  {
    "id": "seasonal-campanula-rotundifolia-8",
    "code": "SEA-008",
    "name": "Campanula rotundifolia",
    "botanical": "Campanula rotundifolia",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "campanula rotundifolia",
    "synonyms": []
  },
  {
    "id": "seasonal-celosia-argentea-9",
    "code": "SEA-009",
    "name": "Celosia argentea \"Mix Colors\"",
    "botanical": "Celosia argentea",
    "variant": "Mix Colors",
    "swatch": "#e8512a",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "celosia argentea",
    "synonyms": []
  },
  {
    "id": "seasonal-cineraria-maritima-10",
    "code": "SEA-010",
    "name": "Cineraria maritima \"Mix Colors\"",
    "botanical": "Cineraria maritima",
    "variant": "Mix Colors",
    "swatch": "#e8512a",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "cineraria maritima",
    "synonyms": []
  },
  {
    "id": "seasonal-coleus-hybrid-11",
    "code": "SEA-011",
    "name": "Coleus Hybrid \"Mix Colors\"",
    "botanical": "Coleus Hybrid",
    "variant": "Mix Colors",
    "swatch": "#e8512a",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "coleus hybrid",
    "synonyms": []
  },
  {
    "id": "seasonal-cosmos-bipinnatus-12",
    "code": "SEA-012",
    "name": "Cosmos bipinnatus \"Mix Colors\"",
    "botanical": "Cosmos bipinnatus",
    "variant": "Mix Colors",
    "swatch": "#e8512a",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "cosmos bipinnatus",
    "synonyms": []
  },
  {
    "id": "seasonal-dahlia-13",
    "code": "SEA-013",
    "name": "Dahlia \"Mix Colors\"",
    "botanical": "Dahlia",
    "variant": "Mix Colors",
    "swatch": "#e8512a",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "dahlia",
    "synonyms": []
  },
  {
    "id": "seasonal-dianthus-caryophyllus-14",
    "code": "SEA-014",
    "name": "Dianthus caryophyllus \"Mix Colors\"",
    "botanical": "Dianthus caryophyllus",
    "variant": "Mix Colors",
    "swatch": "#e8512a",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "dianthus caryophyllus",
    "synonyms": []
  },
  {
    "id": "seasonal-gaillardia-aristata-15",
    "code": "SEA-015",
    "name": "Gaillardia aristata \"Mix Colors\"",
    "botanical": "Gaillardia aristata",
    "variant": "Mix Colors",
    "swatch": "#e8512a",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "gaillardia aristata",
    "synonyms": []
  },
  {
    "id": "seasonal-gazania-rigens-16",
    "code": "SEA-016",
    "name": "Gazania rigens \"Mix Colors\"",
    "botanical": "Gazania rigens",
    "variant": "Mix Colors",
    "swatch": "#e8512a",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "gazania rigens",
    "synonyms": []
  },
  {
    "id": "seasonal-geranium-hybrid-17",
    "code": "SEA-017",
    "name": "Geranium Hybrid \"Mix Colors\"",
    "botanical": "Geranium Hybrid",
    "variant": "Mix Colors",
    "swatch": "#e8512a",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "geranium hybrid",
    "synonyms": []
  },
  {
    "id": "seasonal-gomphrena-globosa-18",
    "code": "SEA-018",
    "name": "Gomphrena globosa \"Mix Colors\"",
    "botanical": "Gomphrena globosa",
    "variant": "Mix Colors",
    "swatch": "#e8512a",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "gomphrena globosa",
    "synonyms": []
  },
  {
    "id": "seasonal-helianthus-annuus-19",
    "code": "SEA-019",
    "name": "Helianthus annuus (Sunflower)",
    "botanical": "Helianthus annuus",
    "commonName": "Sunflower",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "helianthus annuus",
    "synonyms": []
  },
  {
    "id": "seasonal-impatiens-walleriana-20",
    "code": "SEA-020",
    "name": "Impatiens walleriana \"Mix Colors\"",
    "botanical": "Impatiens walleriana",
    "variant": "Mix Colors",
    "swatch": "#e8512a",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "impatiens walleriana",
    "synonyms": []
  },
  {
    "id": "seasonal-lavandula-angustifolia-21",
    "code": "SEA-021",
    "name": "Lavandula angustifolia",
    "botanical": "Lavandula angustifolia",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "lavandula angustifolia",
    "synonyms": []
  },
  {
    "id": "seasonal-lavandula-stoechas-22",
    "code": "SEA-022",
    "name": "Lavandula stoechas",
    "botanical": "Lavandula stoechas",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "lavandula stoechas",
    "synonyms": []
  },
  {
    "id": "seasonal-marigold-23",
    "code": "SEA-023",
    "name": "Marigold \"Mix Colors\"",
    "botanical": "Marigold",
    "variant": "Mix Colors",
    "swatch": "#e8512a",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "marigold",
    "synonyms": []
  },
  {
    "id": "seasonal-osteospermum-fruticosum-24",
    "code": "SEA-024",
    "name": "Osteospermum fruticosum",
    "botanical": "Osteospermum fruticosum",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "osteospermum fruticosum",
    "synonyms": []
  },
  {
    "id": "seasonal-pansy-colossus-25",
    "code": "SEA-025",
    "name": "Pansy colossus \"Mix Colors\"",
    "botanical": "Pansy colossus",
    "variant": "Mix Colors",
    "swatch": "#e8512a",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "pansy colossus",
    "synonyms": []
  },
  {
    "id": "seasonal-pelargonium-zonale-26",
    "code": "SEA-026",
    "name": "Pelargonium zonale \"Lilac\"",
    "botanical": "Pelargonium zonale",
    "variant": "Lilac",
    "swatch": "#b89ac9",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "pelargonium zonale",
    "synonyms": []
  },
  {
    "id": "seasonal-petunia-f1-27",
    "code": "SEA-027",
    "name": "Petunia F1 \"Mix Colors\"",
    "botanical": "Petunia F1",
    "variant": "Mix Colors",
    "swatch": "#e8512a",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "petunia f1",
    "synonyms": []
  },
  {
    "id": "seasonal-salvia-28",
    "code": "SEA-028",
    "name": "Salvia \"Mix Colors\"",
    "botanical": "Salvia",
    "variant": "Mix Colors",
    "swatch": "#e8512a",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "salvia",
    "synonyms": []
  },
  {
    "id": "seasonal-stock-cinderella-29",
    "code": "SEA-029",
    "name": "Stock Cinderella \"Mix Colors\"",
    "botanical": "Stock Cinderella",
    "variant": "Mix Colors",
    "swatch": "#e8512a",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "stock cinderella",
    "synonyms": []
  },
  {
    "id": "seasonal-verbena-hybrid-30",
    "code": "SEA-030",
    "name": "Verbena Hybrid \"Mix Colors\"",
    "botanical": "Verbena Hybrid",
    "variant": "Mix Colors",
    "swatch": "#e8512a",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "verbena hybrid",
    "synonyms": []
  },
  {
    "id": "seasonal-vinca-rosea-31",
    "code": "SEA-031",
    "name": "Vinca rosea \"Mix Colors\"",
    "botanical": "Vinca rosea",
    "variant": "Mix Colors",
    "swatch": "#e8512a",
    "category": "seasonal",
    "isNative": false,
    "specType": "other",
    "groupKey": "vinca rosea",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-acacia-arabica-1",
    "code": "IND-001",
    "name": "Acacia arabica",
    "botanical": "Acacia arabica",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "acacia arabica",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-acacia-farnesiana-2",
    "code": "IND-002",
    "name": "Acacia farnesiana",
    "botanical": "Acacia farnesiana",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "acacia farnesiana",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-acacia-modesta-3",
    "code": "IND-003",
    "name": "Acacia modesta",
    "botanical": "Acacia modesta",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "acacia modesta",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-acacia-saligna-4",
    "code": "IND-004",
    "name": "Acacia saligna",
    "botanical": "Acacia saligna",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "acacia saligna",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-acacia-stenophylla-5",
    "code": "IND-005",
    "name": "Acacia stenophylla",
    "botanical": "Acacia stenophylla",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "acacia stenophylla",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-acacia-tortilis-6",
    "code": "IND-006",
    "name": "Acacia tortilis",
    "botanical": "Acacia tortilis",
    "commonName": "Samr",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "acacia tortilis",
    "synonyms": [
      "samr"
    ]
  },
  {
    "id": "indigenous-plants-of-uae-aerva-javanica-7",
    "code": "IND-007",
    "name": "Aerva javanica",
    "botanical": "Aerva javanica",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "aerva javanica",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-aloe-vera-8",
    "code": "IND-008",
    "name": "Aloe vera",
    "botanical": "Aloe vera",
    "commonName": "Aloe vera",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "aloe vera",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-argyrolobium-roseum-9",
    "code": "IND-009",
    "name": "Argyrolobium roseum",
    "botanical": "Argyrolobium roseum",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "argyrolobium roseum",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-arundo-donax-10",
    "code": "IND-010",
    "name": "Arundo donax",
    "botanical": "Arundo donax",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "arundo donax",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-atriplex-halimus-11",
    "code": "IND-011",
    "name": "Atriplex halimus",
    "botanical": "Atriplex halimus",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "atriplex halimus",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-atriplex-semibaccata-12",
    "code": "IND-012",
    "name": "Atriplex semibaccata",
    "botanical": "Atriplex semibaccata",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "atriplex semibaccata",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-blepharis-ciliaris-13",
    "code": "IND-013",
    "name": "Blepharis ciliaris (Eyelash Plant)",
    "botanical": "Blepharis ciliaris",
    "commonName": "Eyelash Plant",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "blepharis ciliaris",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-boerhavia-elegans-14",
    "code": "IND-014",
    "name": "Boerhavia elegans",
    "botanical": "Boerhavia elegans",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "boerhavia elegans",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-boerhavia-repens-15",
    "code": "IND-015",
    "name": "Boerhavia repens",
    "botanical": "Boerhavia repens",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "boerhavia repens",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-boswellia-sacra-16",
    "code": "IND-016",
    "name": "Boswellia sacra",
    "botanical": "Boswellia sacra",
    "commonName": "Frankincense",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "boswellia sacra",
    "synonyms": [
      "frankincense"
    ]
  },
  {
    "id": "indigenous-plants-of-uae-calligonum-comosum-17",
    "code": "IND-017",
    "name": "Calligonum comosum",
    "botanical": "Calligonum comosum",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "calligonum comosum",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-calligonum-crinitum-18",
    "code": "IND-018",
    "name": "Calligonum crinitum",
    "botanical": "Calligonum crinitum",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "calligonum crinitum",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-calotropis-procera-19",
    "code": "IND-019",
    "name": "Calotropis procera",
    "botanical": "Calotropis procera",
    "commonName": "Sodom apple",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "calotropis procera",
    "synonyms": [
      "sodom apple"
    ]
  },
  {
    "id": "indigenous-plants-of-uae-capparis-cartilaginea-20",
    "code": "IND-020",
    "name": "Capparis cartilaginea",
    "botanical": "Capparis cartilaginea",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "capparis cartilaginea",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-capparis-spinosa-21",
    "code": "IND-021",
    "name": "Capparis spinosa",
    "botanical": "Capparis spinosa",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "capparis spinosa",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-caralluma-arabica-22",
    "code": "IND-022",
    "name": "Caralluma arabica",
    "botanical": "Caralluma arabica",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "caralluma arabica",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-caralluma-flava-23",
    "code": "IND-023",
    "name": "Caralluma flava",
    "botanical": "Caralluma flava",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "caralluma flava",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-cassia-biflora-24",
    "code": "IND-024",
    "name": "Cassia biflora",
    "botanical": "Cassia biflora",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "cassia biflora",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-cassia-italica-25",
    "code": "IND-025",
    "name": "Cassia italica",
    "botanical": "Cassia italica",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "cassia italica",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-cassia-senna-26",
    "code": "IND-026",
    "name": "Cassia senna",
    "botanical": "Cassia senna",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "cassia senna",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-cenchrus-ciliaris-27",
    "code": "IND-027",
    "name": "Cenchrus ciliaris",
    "botanical": "Cenchrus ciliaris",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "cenchrus ciliaris",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-cistanche-tubulosa-28",
    "code": "IND-028",
    "name": "Cistanche tubulosa",
    "botanical": "Cistanche tubulosa",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "cistanche tubulosa",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-cometes-surattensis-29",
    "code": "IND-029",
    "name": "Cometes surattensis",
    "botanical": "Cometes surattensis",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "cometes surattensis",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-convolvulus-virgatus-30",
    "code": "IND-030",
    "name": "Convolvulus virgatus",
    "botanical": "Convolvulus virgatus",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "convolvulus virgatus",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-cordia-myxa-31",
    "code": "IND-031",
    "name": "Cordia myxa",
    "botanical": "Cordia myxa",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "cordia myxa",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-cornulaca-monacantha-32",
    "code": "IND-032",
    "name": "Cornulaca monacantha",
    "botanical": "Cornulaca monacantha",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "cornulaca monacantha",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-crotalaria-aegyptiaca-33",
    "code": "IND-033",
    "name": "Crotalaria aegyptiaca",
    "botanical": "Crotalaria aegyptiaca",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "crotalaria aegyptiaca",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-cymbopogon-commutatus-34",
    "code": "IND-034",
    "name": "Cymbopogon commutatus",
    "botanical": "Cymbopogon commutatus",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "cymbopogon commutatus",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-cynomorium-coccineum-35",
    "code": "IND-035",
    "name": "Cynomorium coccineum",
    "botanical": "Cynomorium coccineum",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "cynomorium coccineum",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-cyperus-conglomeratus-36",
    "code": "IND-036",
    "name": "Cyperus conglomeratus",
    "botanical": "Cyperus conglomeratus",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "cyperus conglomeratus",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-dipterygium-glaucum-37",
    "code": "IND-037",
    "name": "Dipterygium glaucum",
    "botanical": "Dipterygium glaucum",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "dipterygium glaucum",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-dodonaea-viscosa-38",
    "code": "IND-038",
    "name": "Dodonaea viscosa",
    "botanical": "Dodonaea viscosa",
    "commonName": "Hop bush",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "dodonaea viscosa",
    "synonyms": [
      "hop bush"
    ]
  },
  {
    "id": "indigenous-plants-of-uae-dyerophytum-indicum-39",
    "code": "IND-039",
    "name": "Dyerophytum indicum",
    "botanical": "Dyerophytum indicum",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "dyerophytum indicum",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-eragrostis-barrelieri-40",
    "code": "IND-040",
    "name": "Eragrostis barrelieri (Grass)",
    "botanical": "Eragrostis barrelieri",
    "commonName": "Grass",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "eragrostis barrelieri",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-euphorbia-larica-41",
    "code": "IND-041",
    "name": "Euphorbia larica",
    "botanical": "Euphorbia larica",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "euphorbia larica",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-fagonia-indica-42",
    "code": "IND-042",
    "name": "Fagonia indica",
    "botanical": "Fagonia indica",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "fagonia indica",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-fagonia-ovalifolia-43",
    "code": "IND-043",
    "name": "Fagonia ovalifolia",
    "botanical": "Fagonia ovalifolia",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "fagonia ovalifolia",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-ficus-cordata-44",
    "code": "IND-044",
    "name": "Ficus cordata",
    "botanical": "Ficus cordata",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "ficus cordata",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-halopeplis-perfoliata-45",
    "code": "IND-045",
    "name": "Halopeplis perfoliata",
    "botanical": "Halopeplis perfoliata",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "halopeplis perfoliata",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-haloxylon-persicum-46",
    "code": "IND-046",
    "name": "Haloxylon persicum",
    "botanical": "Haloxylon persicum",
    "commonName": "Ghada",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "haloxylon persicum",
    "synonyms": [
      "ghada"
    ]
  },
  {
    "id": "indigenous-plants-of-uae-haloxylon-salicornicum-47",
    "code": "IND-047",
    "name": "Haloxylon salicornicum",
    "botanical": "Haloxylon salicornicum",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "haloxylon salicornicum",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-indigofera-colutea-48",
    "code": "IND-048",
    "name": "Indigofera colutea",
    "botanical": "Indigofera colutea",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "indigofera colutea",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-lavandula-subnuda-49",
    "code": "IND-049",
    "name": "Lavandula subnuda",
    "botanical": "Lavandula subnuda",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "lavandula subnuda",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-lawsonia-inermis-50",
    "code": "IND-050",
    "name": "Lawsonia inermis",
    "botanical": "Lawsonia inermis",
    "commonName": "Henna",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "lawsonia inermis",
    "synonyms": [
      "henna"
    ]
  },
  {
    "id": "indigenous-plants-of-uae-leptadenia-pyrotechnica-51",
    "code": "IND-051",
    "name": "Leptadenia pyrotechnica",
    "botanical": "Leptadenia pyrotechnica",
    "commonName": "Markh",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "leptadenia pyrotechnica",
    "synonyms": [
      "markh"
    ]
  },
  {
    "id": "indigenous-plants-of-uae-lycium-shawii-52",
    "code": "IND-052",
    "name": "Lycium shawii",
    "botanical": "Lycium shawii",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "lycium shawii",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-moringa-peregrina-53",
    "code": "IND-053",
    "name": "Moringa peregrina",
    "botanical": "Moringa peregrina",
    "commonName": "Shoo",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "moringa peregrina",
    "synonyms": [
      "shoo"
    ]
  },
  {
    "id": "indigenous-plants-of-uae-nerium-oleander-54",
    "code": "IND-054",
    "name": "Nerium oleander",
    "botanical": "Nerium oleander",
    "commonName": "Oleander",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "nerium oleander",
    "synonyms": [
      "oleander"
    ]
  },
  {
    "id": "indigenous-plants-of-uae-ochradenus-aucheri-55",
    "code": "IND-055",
    "name": "Ochradenus aucheri",
    "botanical": "Ochradenus aucheri",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "ochradenus aucheri",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-pennisetum-divisum-56",
    "code": "IND-056",
    "name": "Pennisetum divisum (Grass)",
    "botanical": "Pennisetum divisum",
    "commonName": "Grass",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "pennisetum divisum",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-pergularia-tomentosa-57",
    "code": "IND-057",
    "name": "Pergularia tomentosa",
    "botanical": "Pergularia tomentosa",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "pergularia tomentosa",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-phragmites-australis-58",
    "code": "IND-058",
    "name": "Phragmites australis",
    "botanical": "Phragmites australis",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "phragmites australis",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-physorrhynchus-chamaerapistrum-59",
    "code": "IND-059",
    "name": "Physorrhynchus chamaerapistrum",
    "botanical": "Physorrhynchus chamaerapistrum",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "physorrhynchus chamaerapistrum",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-pithecellobium-dulce-60",
    "code": "IND-060",
    "name": "Pithecellobium dulce",
    "botanical": "Pithecellobium dulce",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "pithecellobium dulce",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-prosopis-cineraria-61",
    "code": "IND-061",
    "name": "Prosopis cineraria",
    "botanical": "Prosopis cineraria",
    "commonName": "Ghaf",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "prosopis cineraria",
    "synonyms": [
      "ghaaf",
      "ghaf"
    ]
  },
  {
    "id": "indigenous-plants-of-uae-prosopis-juliflora-62",
    "code": "IND-062",
    "name": "Prosopis juliflora",
    "botanical": "Prosopis juliflora",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "prosopis juliflora",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-rhazya-stricta-63",
    "code": "IND-063",
    "name": "Rhazya stricta",
    "botanical": "Rhazya stricta",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "rhazya stricta",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-rhynchosia-minima-64",
    "code": "IND-064",
    "name": "Rhynchosia minima",
    "botanical": "Rhynchosia minima",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "rhynchosia minima",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-ricinus-communis-65",
    "code": "IND-065",
    "name": "Ricinus communis",
    "botanical": "Ricinus communis",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "ricinus communis",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-salvadora-persica-66",
    "code": "IND-066",
    "name": "Salvadora persica",
    "botanical": "Salvadora persica",
    "commonName": "Arak",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "salvadora persica",
    "synonyms": [
      "arak",
      "miswak",
      "safsayf"
    ]
  },
  {
    "id": "indigenous-plants-of-uae-sesuvium-portulacastrum-67",
    "code": "IND-067",
    "name": "Sesuvium portulacastrum",
    "botanical": "Sesuvium portulacastrum",
    "commonName": "Sea purslane",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "sesuvium portulacastrum",
    "synonyms": [
      "sea purslane"
    ]
  },
  {
    "id": "indigenous-plants-of-uae-simmondsia-chinensis-68",
    "code": "IND-068",
    "name": "Simmondsia chinensis",
    "botanical": "Simmondsia chinensis",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "simmondsia chinensis",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-sporobolus-spicatus-69",
    "code": "IND-069",
    "name": "Sporobolus spicatus",
    "botanical": "Sporobolus spicatus",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "sporobolus spicatus",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-stipagrostis-plumosa-70",
    "code": "IND-070",
    "name": "Stipagrostis plumosa",
    "botanical": "Stipagrostis plumosa",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "stipagrostis plumosa",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-suaeda-vermiculata-71",
    "code": "IND-071",
    "name": "Suaeda vermiculata",
    "botanical": "Suaeda vermiculata",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "suaeda vermiculata",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-tamarix-nilotica-72",
    "code": "IND-072",
    "name": "Tamarix nilotica",
    "botanical": "Tamarix nilotica",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "tamarix nilotica",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-tecomella-undulata-73",
    "code": "IND-073",
    "name": "Tecomella undulata",
    "botanical": "Tecomella undulata",
    "commonName": "Desert teak",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "tecomella undulata",
    "synonyms": [
      "desert teak"
    ]
  },
  {
    "id": "indigenous-plants-of-uae-tephrosia-apollinea-74",
    "code": "IND-074",
    "name": "Tephrosia apollinea",
    "botanical": "Tephrosia apollinea",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "tephrosia apollinea",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-tribulus-arabicus-75",
    "code": "IND-075",
    "name": "Tribulus arabicus",
    "botanical": "Tribulus arabicus",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "tribulus arabicus",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-vitex-agnus-castus-76",
    "code": "IND-076",
    "name": "Vitex agnus-castus",
    "botanical": "Vitex agnus-castus",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "vitex agnus-castus",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-ziziphus-spina-christi-77",
    "code": "IND-077",
    "name": "Ziziphus spina-christi",
    "botanical": "Ziziphus spina-christi",
    "commonName": "Sidr",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "ziziphus spina-christi",
    "synonyms": [
      "sider",
      "sidr",
      "sidr tree",
      "sidra"
    ]
  },
  {
    "id": "indigenous-plants-of-uae-zygophyllum-qatarense-78",
    "code": "IND-078",
    "name": "Zygophyllum qatarense",
    "botanical": "Zygophyllum qatarense",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "zygophyllum qatarense",
    "synonyms": []
  },
  {
    "id": "indigenous-plants-of-uae-zygophyllum-simplex-79",
    "code": "IND-079",
    "name": "Zygophyllum simplex",
    "botanical": "Zygophyllum simplex",
    "category": "indigenous-plants-of-uae",
    "isNative": true,
    "specType": "other",
    "groupKey": "zygophyllum simplex",
    "synonyms": []
  }
];

export const CATEGORIES: Category[] = [
  {
    "slug": "palms",
    "name": "Palms",
    "description": "Single and multi-stem palms, date palm cultivars, cycads and strelitzia, from young stock to specimen palms.",
    "code": "PAL",
    "specType": "palm",
    "count": 51
  },
  {
    "slug": "trees",
    "name": "Trees",
    "description": "Shade, flowering and screening trees for streetscapes, parks and private gardens.",
    "code": "TRE",
    "specType": "tree",
    "count": 108
  },
  {
    "slug": "shrubs",
    "name": "Shrubs",
    "description": "Flowering and foliage shrubs for hedging, massing and colour.",
    "code": "SHR",
    "specType": "shrub",
    "count": 126
  },
  {
    "slug": "ground-covers",
    "name": "Ground Covers",
    "description": "Low planting for beds, slopes and edges, for density planting.",
    "code": "GRC",
    "specType": "groundcover",
    "count": 58
  },
  {
    "slug": "climbers",
    "name": "Climbers",
    "description": "Bougainvillea and flowering climbers for walls, pergolas and fences.",
    "code": "CLM",
    "specType": "other",
    "count": 31
  },
  {
    "slug": "fruit-trees",
    "name": "Fruit Trees",
    "description": "Citrus, mango, fig and other fruiting trees for gardens and community planting.",
    "code": "FRT",
    "specType": "other",
    "count": 17
  },
  {
    "slug": "succulents",
    "name": "Succulents",
    "description": "Agave, aloe, yucca and other low-water plants for xeriscape schemes.",
    "code": "SUC",
    "specType": "other",
    "count": 39
  },
  {
    "slug": "grasses",
    "name": "Grasses",
    "description": "Ornamental grasses, bamboo and turf grasses.",
    "code": "GRS",
    "specType": "other",
    "count": 12
  },
  {
    "slug": "herbs",
    "name": "Herbs",
    "description": "Culinary and aromatic plants for kitchen gardens and sensory planting.",
    "code": "HRB",
    "specType": "other",
    "count": 11
  },
  {
    "slug": "shaped-plants",
    "name": "Shaped Plants",
    "description": "Topiary, twisted-stem ficus and animal forms for feature and entrance planting.",
    "code": "SHP",
    "specType": "other",
    "count": 24
  },
  {
    "slug": "aquatics",
    "name": "Aquatics",
    "description": "Marginal and water plants for ponds, water features and wetland edges.",
    "code": "AQU",
    "specType": "other",
    "count": 6
  },
  {
    "slug": "seasonal",
    "name": "Seasonal",
    "description": "Annual colour for the cooler months, supplied in mixed colours.",
    "code": "SEA",
    "specType": "other",
    "count": 31
  },
  {
    "slug": "indigenous-plants-of-uae",
    "name": "Indigenous Plants of UAE",
    "description": "Native trees, shrubs and grasses adapted to UAE heat, salinity and low water.",
    "code": "IND",
    "specType": "other",
    "count": 79
  }
];

export const GROUPS: PlantGroup[] = [
  {
    "key": "climbers::bougainvillea",
    "category": "climbers",
    "groupKey": "bougainvillea",
    "botanical": "Bougainvillea",
    "plantIds": [
      "climbers-bougainvillea-4",
      "climbers-bougainvillea-7",
      "climbers-bougainvillea-8",
      "climbers-bougainvillea-14",
      "climbers-bougainvillea-15",
      "climbers-bougainvillea-16"
    ]
  },
  {
    "key": "climbers::bougainvillea alexandra",
    "category": "climbers",
    "groupKey": "bougainvillea alexandra",
    "botanical": "Bougainvillea alexandra",
    "plantIds": [
      "climbers-bougainvillea-alexandra-5",
      "climbers-bougainvillea-alexandra-6"
    ]
  },
  {
    "key": "climbers::bougainvillea nana",
    "category": "climbers",
    "groupKey": "bougainvillea nana",
    "botanical": "Bougainvillea nana",
    "plantIds": [
      "climbers-bougainvillea-nana-9",
      "climbers-bougainvillea-nana-10",
      "climbers-bougainvillea-nana-11",
      "climbers-bougainvillea-nana-12",
      "climbers-bougainvillea-nana-13"
    ]
  },
  {
    "key": "climbers::mandevilla splendens",
    "category": "climbers",
    "groupKey": "mandevilla splendens",
    "botanical": "Mandevilla splendens",
    "plantIds": [
      "climbers-mandevilla-splendens-27",
      "climbers-mandevilla-splendens-28"
    ]
  },
  {
    "key": "fruit-trees::citrus",
    "category": "fruit-trees",
    "groupKey": "citrus",
    "botanical": "Citrus",
    "plantIds": [
      "fruit-trees-citrus-3",
      "fruit-trees-citrus-4",
      "fruit-trees-citrus-5",
      "fruit-trees-citrus-6"
    ]
  },
  {
    "key": "fruit-trees::morus alba",
    "category": "fruit-trees",
    "groupKey": "morus alba",
    "botanical": "Morus alba",
    "commonName": "Mulberry",
    "plantIds": [
      "fruit-trees-morus-alba-11",
      "fruit-trees-morus-alba-12"
    ]
  },
  {
    "key": "grasses::pennisetum setaceum",
    "category": "grasses",
    "groupKey": "pennisetum setaceum",
    "botanical": "Pennisetum setaceum",
    "commonName": "Fountain grass",
    "plantIds": [
      "grasses-pennisetum-setaceum-8",
      "grasses-pennisetum-setaceum-9"
    ]
  },
  {
    "key": "ground-covers::alternanthera",
    "category": "ground-covers",
    "groupKey": "alternanthera",
    "botanical": "Alternanthera",
    "plantIds": [
      "ground-covers-alternanthera-5",
      "ground-covers-alternanthera-7"
    ]
  },
  {
    "key": "ground-covers::canna indica",
    "category": "ground-covers",
    "groupKey": "canna indica",
    "botanical": "Canna indica",
    "plantIds": [
      "ground-covers-canna-indica-17",
      "ground-covers-canna-indica-18",
      "ground-covers-canna-indica-19"
    ]
  },
  {
    "key": "ground-covers::carissa macrocarpa",
    "category": "ground-covers",
    "groupKey": "carissa macrocarpa",
    "botanical": "Carissa macrocarpa",
    "plantIds": [
      "ground-covers-carissa-macrocarpa-20",
      "ground-covers-carissa-macrocarpa-21"
    ]
  },
  {
    "key": "ground-covers::lantana camara",
    "category": "ground-covers",
    "groupKey": "lantana camara",
    "botanical": "Lantana camara",
    "commonName": "Lantana",
    "plantIds": [
      "ground-covers-lantana-camara-31",
      "ground-covers-lantana-camara-32",
      "ground-covers-lantana-camara-33",
      "ground-covers-lantana-camara-34",
      "ground-covers-lantana-camara-35"
    ]
  },
  {
    "key": "ground-covers::lantana montevidensis",
    "category": "ground-covers",
    "groupKey": "lantana montevidensis",
    "botanical": "Lantana montevidensis",
    "plantIds": [
      "ground-covers-lantana-montevidensis-36",
      "ground-covers-lantana-montevidensis-37"
    ]
  },
  {
    "key": "ground-covers::phormium tenax",
    "category": "ground-covers",
    "groupKey": "phormium tenax",
    "botanical": "Phormium tenax",
    "plantIds": [
      "ground-covers-phormium-tenax-42",
      "ground-covers-phormium-tenax-43"
    ]
  },
  {
    "key": "ground-covers::ruellia ciliosa",
    "category": "ground-covers",
    "groupKey": "ruellia ciliosa",
    "botanical": "Ruellia ciliosa",
    "plantIds": [
      "ground-covers-ruellia-ciliosa-48",
      "ground-covers-ruellia-ciliosa-49"
    ]
  },
  {
    "key": "herbs::myrtus communis",
    "category": "herbs",
    "groupKey": "myrtus communis",
    "botanical": "Myrtus communis",
    "plantIds": [
      "herbs-myrtus-communis-5",
      "herbs-myrtus-communis-6"
    ]
  },
  {
    "key": "palms::date palm",
    "category": "palms",
    "groupKey": "date palm",
    "botanical": "Date Palm",
    "plantIds": [
      "palms-date-palm-16",
      "palms-date-palm-17",
      "palms-date-palm-18",
      "palms-date-palm-19"
    ]
  },
  {
    "key": "shaped-plants::bougainvillea",
    "category": "shaped-plants",
    "groupKey": "bougainvillea",
    "botanical": "Bougainvillea",
    "plantIds": [
      "shaped-plants-bougainvillea-2",
      "shaped-plants-bougainvillea-3"
    ]
  },
  {
    "key": "shaped-plants::ehretia microphylla",
    "category": "shaped-plants",
    "groupKey": "ehretia microphylla",
    "botanical": "Ehretia microphylla",
    "plantIds": [
      "shaped-plants-ehretia-microphylla-4",
      "shaped-plants-ehretia-microphylla-5",
      "shaped-plants-ehretia-microphylla-6",
      "shaped-plants-ehretia-microphylla-7",
      "shaped-plants-ehretia-microphylla-8",
      "shaped-plants-ehretia-microphylla-9",
      "shaped-plants-ehretia-microphylla-10",
      "shaped-plants-ehretia-microphylla-11",
      "shaped-plants-ehretia-microphylla-12",
      "shaped-plants-ehretia-microphylla-13",
      "shaped-plants-ehretia-microphylla-14",
      "shaped-plants-ehretia-microphylla-15"
    ]
  },
  {
    "key": "shaped-plants::ficus",
    "category": "shaped-plants",
    "groupKey": "ficus",
    "botanical": "Ficus",
    "plantIds": [
      "shaped-plants-ficus-1",
      "shaped-plants-ficus-16",
      "shaped-plants-ficus-19",
      "shaped-plants-ficus-20",
      "shaped-plants-ficus-21",
      "shaped-plants-ficus-22",
      "shaped-plants-ficus-23",
      "shaped-plants-ficus-24"
    ]
  },
  {
    "key": "shaped-plants::ficus hawaii",
    "category": "shaped-plants",
    "groupKey": "ficus hawaii",
    "botanical": "Ficus hawaii",
    "plantIds": [
      "shaped-plants-ficus-hawaii-17",
      "shaped-plants-ficus-hawaii-18"
    ]
  },
  {
    "key": "shrubs::acalypha wilkesiana",
    "category": "shrubs",
    "groupKey": "acalypha wilkesiana",
    "botanical": "Acalypha wilkesiana",
    "plantIds": [
      "shrubs-acalypha-wilkesiana-1",
      "shrubs-acalypha-wilkesiana-2",
      "shrubs-acalypha-wilkesiana-3",
      "shrubs-acalypha-wilkesiana-4"
    ]
  },
  {
    "key": "shrubs::caesalpinia pulcherrima",
    "category": "shrubs",
    "groupKey": "caesalpinia pulcherrima",
    "botanical": "Caesalpinia pulcherrima",
    "plantIds": [
      "shrubs-caesalpinia-pulcherrima-14",
      "shrubs-caesalpinia-pulcherrima-15"
    ]
  },
  {
    "key": "shrubs::duranta erecta",
    "category": "shrubs",
    "groupKey": "duranta erecta",
    "botanical": "Duranta erecta",
    "commonName": "Golden dewdrop",
    "plantIds": [
      "shrubs-duranta-erecta-33",
      "shrubs-duranta-erecta-34"
    ]
  },
  {
    "key": "shrubs::ficus",
    "category": "shrubs",
    "groupKey": "ficus",
    "botanical": "Ficus",
    "plantIds": [
      "shrubs-ficus-75",
      "shrubs-ficus-76",
      "shrubs-ficus-80"
    ]
  },
  {
    "key": "shrubs::gardenia jasminoides",
    "category": "shrubs",
    "groupKey": "gardenia jasminoides",
    "botanical": "Gardenia jasminoides",
    "plantIds": [
      "shrubs-gardenia-jasminoides-82",
      "shrubs-gardenia-jasminoides-83"
    ]
  },
  {
    "key": "shrubs::hibiscus rosa-sinensis",
    "category": "shrubs",
    "groupKey": "hibiscus rosa-sinensis",
    "botanical": "Hibiscus rosa-sinensis",
    "commonName": "Hibiscus",
    "plantIds": [
      "shrubs-hibiscus-rosa-sinensis-85",
      "shrubs-hibiscus-rosa-sinensis-86",
      "shrubs-hibiscus-rosa-sinensis-87",
      "shrubs-hibiscus-rosa-sinensis-88",
      "shrubs-hibiscus-rosa-sinensis-89",
      "shrubs-hibiscus-rosa-sinensis-90",
      "shrubs-hibiscus-rosa-sinensis-91",
      "shrubs-hibiscus-rosa-sinensis-92",
      "shrubs-hibiscus-rosa-sinensis-93",
      "shrubs-hibiscus-rosa-sinensis-94"
    ]
  },
  {
    "key": "shrubs::ixora chinensis",
    "category": "shrubs",
    "groupKey": "ixora chinensis",
    "botanical": "Ixora chinensis",
    "plantIds": [
      "shrubs-ixora-chinensis-36",
      "shrubs-ixora-chinensis-37",
      "shrubs-ixora-chinensis-38",
      "shrubs-ixora-chinensis-39",
      "shrubs-ixora-chinensis-98"
    ]
  },
  {
    "key": "shrubs::ixora coccinea",
    "category": "shrubs",
    "groupKey": "ixora coccinea",
    "botanical": "Ixora coccinea",
    "plantIds": [
      "shrubs-ixora-coccinea-40",
      "shrubs-ixora-coccinea-41",
      "shrubs-ixora-coccinea-42",
      "shrubs-ixora-coccinea-43"
    ]
  },
  {
    "key": "shrubs::jasminum",
    "category": "shrubs",
    "groupKey": "jasminum",
    "botanical": "Jasminum",
    "plantIds": [
      "shrubs-jasminum-44",
      "shrubs-jasminum-45"
    ]
  },
  {
    "key": "shrubs::leucophyllum frutescens",
    "category": "shrubs",
    "groupKey": "leucophyllum frutescens",
    "botanical": "Leucophyllum frutescens",
    "plantIds": [
      "shrubs-leucophyllum-frutescens-51",
      "shrubs-leucophyllum-frutescens-52",
      "shrubs-leucophyllum-frutescens-53"
    ]
  },
  {
    "key": "shrubs::nerium oleander",
    "category": "shrubs",
    "groupKey": "nerium oleander",
    "botanical": "Nerium oleander",
    "commonName": "Oleander",
    "plantIds": [
      "shrubs-nerium-oleander-60",
      "shrubs-nerium-oleander-61",
      "shrubs-nerium-oleander-62",
      "shrubs-nerium-oleander-63",
      "shrubs-nerium-oleander-64",
      "shrubs-nerium-oleander-65",
      "shrubs-nerium-oleander-66"
    ]
  },
  {
    "key": "shrubs::pandanus baptistii",
    "category": "shrubs",
    "groupKey": "pandanus baptistii",
    "botanical": "Pandanus baptistii",
    "plantIds": [
      "shrubs-pandanus-baptistii-67",
      "shrubs-pandanus-baptistii-68"
    ]
  },
  {
    "key": "shrubs::plumbago capensis",
    "category": "shrubs",
    "groupKey": "plumbago capensis",
    "botanical": "Plumbago capensis",
    "plantIds": [
      "shrubs-plumbago-capensis-100",
      "shrubs-plumbago-capensis-101"
    ]
  },
  {
    "key": "shrubs::rose",
    "category": "shrubs",
    "groupKey": "rose",
    "botanical": "Rose",
    "plantIds": [
      "shrubs-rose-104",
      "shrubs-rose-105",
      "shrubs-rose-106",
      "shrubs-rose-107",
      "shrubs-rose-108",
      "shrubs-rose-109"
    ]
  },
  {
    "key": "shrubs::tabernaemontana corymbosa s/f",
    "category": "shrubs",
    "groupKey": "tabernaemontana corymbosa s/f",
    "botanical": "Tabernaemontana corymbosa S/F",
    "plantIds": [
      "shrubs-tabernaemontana-corymbosa-s-f-115",
      "shrubs-tabernaemontana-corymbosa-s-f-116"
    ]
  },
  {
    "key": "shrubs::tecomaria capensis",
    "category": "shrubs",
    "groupKey": "tecomaria capensis",
    "botanical": "Tecomaria capensis",
    "plantIds": [
      "shrubs-tecomaria-capensis-120",
      "shrubs-tecomaria-capensis-121"
    ]
  },
  {
    "key": "shrubs::vitex agnus-castus",
    "category": "shrubs",
    "groupKey": "vitex agnus-castus",
    "botanical": "Vitex agnus-castus",
    "plantIds": [
      "shrubs-vitex-agnus-castus-123",
      "shrubs-vitex-agnus-castus-124"
    ]
  },
  {
    "key": "succulents::adenium obesum",
    "category": "succulents",
    "groupKey": "adenium obesum",
    "botanical": "Adenium obesum",
    "plantIds": [
      "succulents-adenium-obesum-1",
      "succulents-adenium-obesum-2",
      "succulents-adenium-obesum-3",
      "succulents-adenium-obesum-4"
    ]
  },
  {
    "key": "succulents::agave americana",
    "category": "succulents",
    "groupKey": "agave americana",
    "botanical": "Agave americana",
    "plantIds": [
      "succulents-agave-americana-5",
      "succulents-agave-americana-6"
    ]
  },
  {
    "key": "succulents::agave attenuata",
    "category": "succulents",
    "groupKey": "agave attenuata",
    "botanical": "Agave attenuata",
    "plantIds": [
      "succulents-agave-attenuata-7",
      "succulents-agave-attenuata-8"
    ]
  },
  {
    "key": "succulents::sansevieria trifasciata",
    "category": "succulents",
    "groupKey": "sansevieria trifasciata",
    "botanical": "Sansevieria trifasciata",
    "plantIds": [
      "succulents-sansevieria-trifasciata-30",
      "succulents-sansevieria-trifasciata-31",
      "succulents-sansevieria-trifasciata-32"
    ]
  },
  {
    "key": "succulents::sesuvium portulacastrum",
    "category": "succulents",
    "groupKey": "sesuvium portulacastrum",
    "botanical": "Sesuvium portulacastrum",
    "commonName": "Sea purslane",
    "plantIds": [
      "succulents-sesuvium-portulacastrum-33",
      "succulents-sesuvium-portulacastrum-34"
    ]
  },
  {
    "key": "succulents::yucca elephantipes",
    "category": "succulents",
    "groupKey": "yucca elephantipes",
    "botanical": "Yucca elephantipes",
    "plantIds": [
      "succulents-yucca-elephantipes-37",
      "succulents-yucca-elephantipes-38"
    ]
  },
  {
    "key": "trees::callistemon viminalis",
    "category": "trees",
    "groupKey": "callistemon viminalis",
    "botanical": "Callistemon viminalis",
    "plantIds": [
      "trees-callistemon-viminalis-18",
      "trees-callistemon-viminalis-19",
      "trees-callistemon-viminalis-20",
      "trees-callistemon-viminalis-21"
    ]
  },
  {
    "key": "trees::conocarpus erectus",
    "category": "trees",
    "groupKey": "conocarpus erectus",
    "botanical": "Conocarpus erectus",
    "plantIds": [
      "trees-conocarpus-erectus-32",
      "trees-conocarpus-erectus-33",
      "trees-conocarpus-erectus-34"
    ]
  },
  {
    "key": "trees::cupressus arizonica",
    "category": "trees",
    "groupKey": "cupressus arizonica",
    "botanical": "Cupressus arizonica",
    "plantIds": [
      "trees-cupressus-arizonica-39",
      "trees-cupressus-arizonica-40"
    ]
  },
  {
    "key": "trees::ficus amstel",
    "category": "trees",
    "groupKey": "ficus amstel",
    "botanical": "Ficus amstel",
    "plantIds": [
      "trees-ficus-amstel-54",
      "trees-ficus-amstel-55",
      "trees-ficus-amstel-56"
    ]
  },
  {
    "key": "trees::hibiscus tiliaceus",
    "category": "trees",
    "groupKey": "hibiscus tiliaceus",
    "botanical": "Hibiscus tiliaceus",
    "plantIds": [
      "trees-hibiscus-tiliaceus-63",
      "trees-hibiscus-tiliaceus-64"
    ]
  }
];

export const GROUP_KEY_BY_PLANT: Record<string, string> = {
  "climbers-bougainvillea-4": "climbers::bougainvillea",
  "climbers-bougainvillea-7": "climbers::bougainvillea",
  "climbers-bougainvillea-8": "climbers::bougainvillea",
  "climbers-bougainvillea-14": "climbers::bougainvillea",
  "climbers-bougainvillea-15": "climbers::bougainvillea",
  "climbers-bougainvillea-16": "climbers::bougainvillea",
  "climbers-bougainvillea-alexandra-5": "climbers::bougainvillea alexandra",
  "climbers-bougainvillea-alexandra-6": "climbers::bougainvillea alexandra",
  "climbers-bougainvillea-nana-9": "climbers::bougainvillea nana",
  "climbers-bougainvillea-nana-10": "climbers::bougainvillea nana",
  "climbers-bougainvillea-nana-11": "climbers::bougainvillea nana",
  "climbers-bougainvillea-nana-12": "climbers::bougainvillea nana",
  "climbers-bougainvillea-nana-13": "climbers::bougainvillea nana",
  "climbers-mandevilla-splendens-27": "climbers::mandevilla splendens",
  "climbers-mandevilla-splendens-28": "climbers::mandevilla splendens",
  "fruit-trees-citrus-3": "fruit-trees::citrus",
  "fruit-trees-citrus-4": "fruit-trees::citrus",
  "fruit-trees-citrus-5": "fruit-trees::citrus",
  "fruit-trees-citrus-6": "fruit-trees::citrus",
  "fruit-trees-morus-alba-11": "fruit-trees::morus alba",
  "fruit-trees-morus-alba-12": "fruit-trees::morus alba",
  "grasses-pennisetum-setaceum-8": "grasses::pennisetum setaceum",
  "grasses-pennisetum-setaceum-9": "grasses::pennisetum setaceum",
  "ground-covers-alternanthera-5": "ground-covers::alternanthera",
  "ground-covers-alternanthera-7": "ground-covers::alternanthera",
  "ground-covers-canna-indica-17": "ground-covers::canna indica",
  "ground-covers-canna-indica-18": "ground-covers::canna indica",
  "ground-covers-canna-indica-19": "ground-covers::canna indica",
  "ground-covers-carissa-macrocarpa-20": "ground-covers::carissa macrocarpa",
  "ground-covers-carissa-macrocarpa-21": "ground-covers::carissa macrocarpa",
  "ground-covers-lantana-camara-31": "ground-covers::lantana camara",
  "ground-covers-lantana-camara-32": "ground-covers::lantana camara",
  "ground-covers-lantana-camara-33": "ground-covers::lantana camara",
  "ground-covers-lantana-camara-34": "ground-covers::lantana camara",
  "ground-covers-lantana-camara-35": "ground-covers::lantana camara",
  "ground-covers-lantana-montevidensis-36": "ground-covers::lantana montevidensis",
  "ground-covers-lantana-montevidensis-37": "ground-covers::lantana montevidensis",
  "ground-covers-phormium-tenax-42": "ground-covers::phormium tenax",
  "ground-covers-phormium-tenax-43": "ground-covers::phormium tenax",
  "ground-covers-ruellia-ciliosa-48": "ground-covers::ruellia ciliosa",
  "ground-covers-ruellia-ciliosa-49": "ground-covers::ruellia ciliosa",
  "herbs-myrtus-communis-5": "herbs::myrtus communis",
  "herbs-myrtus-communis-6": "herbs::myrtus communis",
  "palms-date-palm-16": "palms::date palm",
  "palms-date-palm-17": "palms::date palm",
  "palms-date-palm-18": "palms::date palm",
  "palms-date-palm-19": "palms::date palm",
  "shaped-plants-bougainvillea-2": "shaped-plants::bougainvillea",
  "shaped-plants-bougainvillea-3": "shaped-plants::bougainvillea",
  "shaped-plants-ehretia-microphylla-4": "shaped-plants::ehretia microphylla",
  "shaped-plants-ehretia-microphylla-5": "shaped-plants::ehretia microphylla",
  "shaped-plants-ehretia-microphylla-6": "shaped-plants::ehretia microphylla",
  "shaped-plants-ehretia-microphylla-7": "shaped-plants::ehretia microphylla",
  "shaped-plants-ehretia-microphylla-8": "shaped-plants::ehretia microphylla",
  "shaped-plants-ehretia-microphylla-9": "shaped-plants::ehretia microphylla",
  "shaped-plants-ehretia-microphylla-10": "shaped-plants::ehretia microphylla",
  "shaped-plants-ehretia-microphylla-11": "shaped-plants::ehretia microphylla",
  "shaped-plants-ehretia-microphylla-12": "shaped-plants::ehretia microphylla",
  "shaped-plants-ehretia-microphylla-13": "shaped-plants::ehretia microphylla",
  "shaped-plants-ehretia-microphylla-14": "shaped-plants::ehretia microphylla",
  "shaped-plants-ehretia-microphylla-15": "shaped-plants::ehretia microphylla",
  "shaped-plants-ficus-1": "shaped-plants::ficus",
  "shaped-plants-ficus-16": "shaped-plants::ficus",
  "shaped-plants-ficus-19": "shaped-plants::ficus",
  "shaped-plants-ficus-20": "shaped-plants::ficus",
  "shaped-plants-ficus-21": "shaped-plants::ficus",
  "shaped-plants-ficus-22": "shaped-plants::ficus",
  "shaped-plants-ficus-23": "shaped-plants::ficus",
  "shaped-plants-ficus-24": "shaped-plants::ficus",
  "shaped-plants-ficus-hawaii-17": "shaped-plants::ficus hawaii",
  "shaped-plants-ficus-hawaii-18": "shaped-plants::ficus hawaii",
  "shrubs-acalypha-wilkesiana-1": "shrubs::acalypha wilkesiana",
  "shrubs-acalypha-wilkesiana-2": "shrubs::acalypha wilkesiana",
  "shrubs-acalypha-wilkesiana-3": "shrubs::acalypha wilkesiana",
  "shrubs-acalypha-wilkesiana-4": "shrubs::acalypha wilkesiana",
  "shrubs-caesalpinia-pulcherrima-14": "shrubs::caesalpinia pulcherrima",
  "shrubs-caesalpinia-pulcherrima-15": "shrubs::caesalpinia pulcherrima",
  "shrubs-duranta-erecta-33": "shrubs::duranta erecta",
  "shrubs-duranta-erecta-34": "shrubs::duranta erecta",
  "shrubs-ficus-75": "shrubs::ficus",
  "shrubs-ficus-76": "shrubs::ficus",
  "shrubs-ficus-80": "shrubs::ficus",
  "shrubs-gardenia-jasminoides-82": "shrubs::gardenia jasminoides",
  "shrubs-gardenia-jasminoides-83": "shrubs::gardenia jasminoides",
  "shrubs-hibiscus-rosa-sinensis-85": "shrubs::hibiscus rosa-sinensis",
  "shrubs-hibiscus-rosa-sinensis-86": "shrubs::hibiscus rosa-sinensis",
  "shrubs-hibiscus-rosa-sinensis-87": "shrubs::hibiscus rosa-sinensis",
  "shrubs-hibiscus-rosa-sinensis-88": "shrubs::hibiscus rosa-sinensis",
  "shrubs-hibiscus-rosa-sinensis-89": "shrubs::hibiscus rosa-sinensis",
  "shrubs-hibiscus-rosa-sinensis-90": "shrubs::hibiscus rosa-sinensis",
  "shrubs-hibiscus-rosa-sinensis-91": "shrubs::hibiscus rosa-sinensis",
  "shrubs-hibiscus-rosa-sinensis-92": "shrubs::hibiscus rosa-sinensis",
  "shrubs-hibiscus-rosa-sinensis-93": "shrubs::hibiscus rosa-sinensis",
  "shrubs-hibiscus-rosa-sinensis-94": "shrubs::hibiscus rosa-sinensis",
  "shrubs-ixora-chinensis-36": "shrubs::ixora chinensis",
  "shrubs-ixora-chinensis-37": "shrubs::ixora chinensis",
  "shrubs-ixora-chinensis-38": "shrubs::ixora chinensis",
  "shrubs-ixora-chinensis-39": "shrubs::ixora chinensis",
  "shrubs-ixora-chinensis-98": "shrubs::ixora chinensis",
  "shrubs-ixora-coccinea-40": "shrubs::ixora coccinea",
  "shrubs-ixora-coccinea-41": "shrubs::ixora coccinea",
  "shrubs-ixora-coccinea-42": "shrubs::ixora coccinea",
  "shrubs-ixora-coccinea-43": "shrubs::ixora coccinea",
  "shrubs-jasminum-44": "shrubs::jasminum",
  "shrubs-jasminum-45": "shrubs::jasminum",
  "shrubs-leucophyllum-frutescens-51": "shrubs::leucophyllum frutescens",
  "shrubs-leucophyllum-frutescens-52": "shrubs::leucophyllum frutescens",
  "shrubs-leucophyllum-frutescens-53": "shrubs::leucophyllum frutescens",
  "shrubs-nerium-oleander-60": "shrubs::nerium oleander",
  "shrubs-nerium-oleander-61": "shrubs::nerium oleander",
  "shrubs-nerium-oleander-62": "shrubs::nerium oleander",
  "shrubs-nerium-oleander-63": "shrubs::nerium oleander",
  "shrubs-nerium-oleander-64": "shrubs::nerium oleander",
  "shrubs-nerium-oleander-65": "shrubs::nerium oleander",
  "shrubs-nerium-oleander-66": "shrubs::nerium oleander",
  "shrubs-pandanus-baptistii-67": "shrubs::pandanus baptistii",
  "shrubs-pandanus-baptistii-68": "shrubs::pandanus baptistii",
  "shrubs-plumbago-capensis-100": "shrubs::plumbago capensis",
  "shrubs-plumbago-capensis-101": "shrubs::plumbago capensis",
  "shrubs-rose-104": "shrubs::rose",
  "shrubs-rose-105": "shrubs::rose",
  "shrubs-rose-106": "shrubs::rose",
  "shrubs-rose-107": "shrubs::rose",
  "shrubs-rose-108": "shrubs::rose",
  "shrubs-rose-109": "shrubs::rose",
  "shrubs-tabernaemontana-corymbosa-s-f-115": "shrubs::tabernaemontana corymbosa s/f",
  "shrubs-tabernaemontana-corymbosa-s-f-116": "shrubs::tabernaemontana corymbosa s/f",
  "shrubs-tecomaria-capensis-120": "shrubs::tecomaria capensis",
  "shrubs-tecomaria-capensis-121": "shrubs::tecomaria capensis",
  "shrubs-vitex-agnus-castus-123": "shrubs::vitex agnus-castus",
  "shrubs-vitex-agnus-castus-124": "shrubs::vitex agnus-castus",
  "succulents-adenium-obesum-1": "succulents::adenium obesum",
  "succulents-adenium-obesum-2": "succulents::adenium obesum",
  "succulents-adenium-obesum-3": "succulents::adenium obesum",
  "succulents-adenium-obesum-4": "succulents::adenium obesum",
  "succulents-agave-americana-5": "succulents::agave americana",
  "succulents-agave-americana-6": "succulents::agave americana",
  "succulents-agave-attenuata-7": "succulents::agave attenuata",
  "succulents-agave-attenuata-8": "succulents::agave attenuata",
  "succulents-sansevieria-trifasciata-30": "succulents::sansevieria trifasciata",
  "succulents-sansevieria-trifasciata-31": "succulents::sansevieria trifasciata",
  "succulents-sansevieria-trifasciata-32": "succulents::sansevieria trifasciata",
  "succulents-sesuvium-portulacastrum-33": "succulents::sesuvium portulacastrum",
  "succulents-sesuvium-portulacastrum-34": "succulents::sesuvium portulacastrum",
  "succulents-yucca-elephantipes-37": "succulents::yucca elephantipes",
  "succulents-yucca-elephantipes-38": "succulents::yucca elephantipes",
  "trees-callistemon-viminalis-18": "trees::callistemon viminalis",
  "trees-callistemon-viminalis-19": "trees::callistemon viminalis",
  "trees-callistemon-viminalis-20": "trees::callistemon viminalis",
  "trees-callistemon-viminalis-21": "trees::callistemon viminalis",
  "trees-conocarpus-erectus-32": "trees::conocarpus erectus",
  "trees-conocarpus-erectus-33": "trees::conocarpus erectus",
  "trees-conocarpus-erectus-34": "trees::conocarpus erectus",
  "trees-cupressus-arizonica-39": "trees::cupressus arizonica",
  "trees-cupressus-arizonica-40": "trees::cupressus arizonica",
  "trees-ficus-amstel-54": "trees::ficus amstel",
  "trees-ficus-amstel-55": "trees::ficus amstel",
  "trees-ficus-amstel-56": "trees::ficus amstel",
  "trees-hibiscus-tiliaceus-63": "trees::hibiscus tiliaceus",
  "trees-hibiscus-tiliaceus-64": "trees::hibiscus tiliaceus"
};

export const PLANT_COUNT = 593;
export const CATEGORY_COUNT = 13;
/** Native lines across every category, e.g. Acacia arabica in Trees and Shrubs. */
export const NATIVE_LINE_COUNT = 107;
/** Distinct native species, counted by the two-word botanical key. */
export const NATIVE_SPECIES_COUNT = 79;
export const GROUP_COUNT = 48;
