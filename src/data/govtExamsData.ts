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
    id: "ssc-cgl-syl-2026",
    examId: "ssc-cgl",
    examName: "SSC CGL (Tier I & II)",
    category: "SSC CGL",
    type: "syllabus",
    title: "SSC CGL Tier-I & Tier-II Revised Pattern & Topic-wise Syllabus",
    yearOrCycle: "2026 Cycle",
    language: "Bilingual",
    pdfUrl: "https://ssc.gov.in",
    officialPortalUrl: "https://ssc.gov.in",
    notes: "Quant, Reasoning, English, General Awareness & Computer Knowledge.",
  },
  {
    id: "ssc-cgl-pyq-sample",
    examId: "ssc-cgl",
    examName: "SSC CGL (Tier I & II)",
    category: "SSC CGL",
    type: "pyq",
    title: "SSC Quantitative Aptitude & PYQ Drive Folder",
    yearOrCycle: "2021–2025",
    language: "Bilingual",
    pdfUrl: "https://drive.google.com/drive/folders/1--wr_oLk92GONn68ksF0RbH-fEYypk8Y",
    officialPortalUrl: "https://ssc.gov.in",
    notes: "Upload SSC PYQs to nextsem.ca@gmail.com Drive and link here.",
  },
  {
    id: "ssc-ca-editorial",
    examId: "ssc-cgl",
    examName: "SSC CGL (Tier I & II)",
    category: "SSC CGL",
    type: "notes",
    title: "Daily Newspaper & Editorial OneNote Worksheets (GS / Current Affairs)",
    yearOrCycle: "Daily 2026",
    language: "English",
    pdfUrl: "https://worksheet.nextsem.online/?class=ca",
    officialPortalUrl: "https://worksheet.nextsem.online/?class=ca",
    notes: "Hosted on NextSem Worksheets (worksheet.nextsem@gmail.com).",
  },
];
