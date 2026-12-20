export type ResourceType = "syllabus" | "advertisement" | "pyq" | "notes";

export interface GovtResourceItem {
  id: string;
  examId: string;
  examName: string;
  category: "SSC CGL" | "SSC CHSL" | "SSC MTS" | "SSC GD" | "SSC CPO" | "SSC Steno";
  type: ResourceType;
  title: string;
  yearOrCycle: string;
  language: "English" | "Hindi" | "Bilingual";
  pdfUrl: string;
  officialPortalUrl?: string;
  notes?: string;
}

export interface GovtExamMeta {
  id: string;
  name: string;
  category: GovtResourceItem["category"];
  conductingBody: string;
  officialUrl: string;
  driveFolderHint: string;
}

export const GOVT_EXAMS: GovtExamMeta[] = [
  {
    id: "ssc-cgl",
    name: "SSC CGL (Tier I & II)",
    category: "SSC CGL",
    conductingBody: "Staff Selection Commission",
    officialUrl: "https://ssc.gov.in",
    driveFolderHint: "nextsem.ca@gmail.com / SSC / CGL",
  },
  {
    id: "ssc-chsl",
    name: "SSC CHSL (10+2)",
    category: "SSC CHSL",
    conductingBody: "Staff Selection Commission",
    officialUrl: "https://ssc.gov.in",
    driveFolderHint: "nextsem.ca@gmail.com / SSC / CHSL",
  },
  {
    id: "ssc-mts",
    name: "SSC MTS & Havaldar",
    category: "SSC MTS",
    conductingBody: "Staff Selection Commission",
    officialUrl: "https://ssc.gov.in",
    driveFolderHint: "nextsem.ca@gmail.com / SSC / MTS",
  },
  {
    id: "ssc-gd",
    name: "SSC GD Constable",
    category: "SSC GD",
    conductingBody: "Staff Selection Commission",
    officialUrl: "https://ssc.gov.in",
    driveFolderHint: "nextsem.ca@gmail.com / SSC / GD",
  },
  {
    id: "ssc-cpo",
    name: "SSC CPO (SI in Delhi Police / CAPF)",
    category: "SSC CPO",
    conductingBody: "Staff Selection Commission",
    officialUrl: "https://ssc.gov.in",
    driveFolderHint: "nextsem.ca@gmail.com / SSC / CPO",
  },
  {
    id: "ssc-steno",
    name: "SSC Stenographer (Grade C & D)",
    category: "SSC Steno",
    conductingBody: "Staff Selection Commission",
    officialUrl: "https://ssc.gov.in",
    driveFolderHint: "nextsem.ca@gmail.com / SSC / Steno",
  },
];

export const INITIAL_GOVT_RESOURCES: GovtResourceItem[] = [
  {
    id: "ssc-syl-drive-2024",
    examId: "ssc-cgl",
    examName: "SSC CGL (Tier I & II)",
    category: "SSC CGL",
    type: "syllabus",
    title: "SSC Official Syllabus Folder (nextsem.ssc@gmail.com Drive)",
    yearOrCycle: "2024–2026",
    language: "Bilingual",
    pdfUrl: "https://drive.google.com/drive/folders/1dg7-qMMxs0f3HstcNBLGkCbOirrQYzmU",
    officialPortalUrl: "https://ssc.gov.in",
    notes: "Inside SSC_by_NextSem > 01_Syllabus.",
  },
  {
    id: "ssc-lucent-gk-hi",
    examId: "ssc-cgl",
    examName: "SSC CGL (Tier I & II)",
    category: "SSC CGL",
    type: "notes",
    title: "Lucent GK Complete Book (Hindi PDF)",
    yearOrCycle: "Reference Book",
    language: "Hindi",
    pdfUrl: "https://drive.google.com/file/d/1j1o945PxAoEo3gAmzIyCzXOnExSiLwzf/view",
    officialPortalUrl: "https://ssc.gov.in",
    notes: "Stored in nextsem.ssc@gmail.com Drive (04_Notes_Books).",
  },
  {
    id: "ssc-time-work-pdf",
    examId: "ssc-cgl",
    examName: "SSC CGL (Tier I & II)",
    category: "SSC CGL",
    type: "notes",
    title: "Quantitative Aptitude: Time and Work New Practice PDF",
    yearOrCycle: "2026",
    language: "Bilingual",
    pdfUrl: "https://drive.google.com/file/d/1kiODdtXh_AhQyG58Vtr6J7aUf_XBZ63T/view",
    officialPortalUrl: "https://ssc.gov.in",
    notes: "Stored in nextsem.ssc@gmail.com Drive (04_Notes_Books).",
  },
  {
    id: "ssc-karyapalika-pdf",
    examId: "ssc-chsl",
    examName: "SSC CHSL (10+2)",
    category: "SSC CHSL",
    type: "notes",
    title: "Indian Polity: Karyapalika (कार्यपालिका) Notes PDF",
    yearOrCycle: "GS Polity",
    language: "Hindi",
    pdfUrl: "https://drive.google.com/file/d/1Rvp0HsjaX5-HMyQnLCGA8i9KH2TwAU8m/view",
    officialPortalUrl: "https://ssc.gov.in",
    notes: "Stored in nextsem.ssc@gmail.com Drive (04_Notes_Books).",
  },
  {
    id: "ssc-cgl-pyq-sample",
    examId: "ssc-cgl",
    examName: "SSC CGL (Tier I & II)",
    category: "SSC CGL",
    type: "pyq",
    title: "SSC PYQs Master Folder (03_PYQs on nextsem.ssc@gmail.com)",
    yearOrCycle: "2021–2026",
    language: "Bilingual",
    pdfUrl: "https://drive.google.com/drive/folders/1somsOeqPZ-1te6lcil5dBIzTnH3c6wXu",
    officialPortalUrl: "https://ssc.gov.in",
    notes: "Upload SSC CGL / CHSL / MTS / GD PYQs here.",
  },
];
