export type ResourceType = "syllabus" | "advertisement" | "pyq" | "notes";

export interface GovtResourceItem {
  id: string;
  examId: string;
  examName: string;
  category: "UPSC" | "SSC" | "Banking" | "Railway" | "State PCS" | "Teaching";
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
    id: "upsc-cse",
    name: "UPSC Civil Services (IAS / IPS)",
    category: "UPSC",
    conductingBody: "Union Public Service Commission",
    officialUrl: "https://upsc.gov.in",
    driveFolderHint: "Govt_Jobs_by_NextSem / UPSC / CSE",
  },
  {
    id: "ssc-cgl",
    name: "SSC CGL (Tier I & II)",
    category: "SSC",
    conductingBody: "Staff Selection Commission",
    officialUrl: "https://ssc.gov.in",
    driveFolderHint: "Govt_Jobs_by_NextSem / SSC / CGL",
  },
  {
    id: "ssc-chsl",
    name: "SSC CHSL (10+2)",
    category: "SSC",
    conductingBody: "Staff Selection Commission",
    officialUrl: "https://ssc.gov.in",
    driveFolderHint: "Govt_Jobs_by_NextSem / SSC / CHSL",
  },
  {
    id: "ibps-po",
    name: "IBPS PO / Clerk",
    category: "Banking",
    conductingBody: "Institute of Banking Personnel Selection",
    officialUrl: "https://www.ibps.in",
    driveFolderHint: "Govt_Jobs_by_NextSem / Banking / IBPS",
  },
  {
    id: "rrb-ntpc",
    name: "RRB NTPC & Group D",
    category: "Railway",
    conductingBody: "Railway Recruitment Board",
    officialUrl: "https://www.rrbcdg.gov.in",
    driveFolderHint: "Govt_Jobs_by_NextSem / Railway / NTPC",
  },
  {
    id: "uppsc-pcs",
    name: "UPPSC PCS / RO-ARO",
    category: "State PCS",
    conductingBody: "Uttar Pradesh Public Service Commission",
    officialUrl: "https://uppsc.up.nic.in",
    driveFolderHint: "Govt_Jobs_by_NextSem / State_PCS / UPPSC",
  },
  {
    id: "ctet",
    name: "CTET (Paper I & II) / DSSSB",
    category: "Teaching",
    conductingBody: "CBSE / DSSSB",
    officialUrl: "https://ctet.nic.in",
    driveFolderHint: "Govt_Jobs_by_NextSem / Teaching / CTET",
  },
];

export const INITIAL_GOVT_RESOURCES: GovtResourceItem[] = [
  {
    id: "upsc-cse-syl-2026",
    examId: "upsc-cse",
    examName: "UPSC Civil Services (IAS / IPS)",
    category: "UPSC",
    type: "syllabus",
    title: "UPSC CSE Prelims (GS + CSAT) & Mains Complete Official Syllabus",
    yearOrCycle: "2026 Cycle",
    language: "Bilingual",
    pdfUrl: "https://upsc.gov.in/examinations/Civil%20Services%20%28Preliminary%29%20Examination",
    officialPortalUrl: "https://upsc.gov.in",
    notes: "Upload your Drive PDF link here once uploaded to Google Drive.",
  },
  {
    id: "ssc-cgl-syl-2026",
    examId: "ssc-cgl",
    examName: "SSC CGL (Tier I & II)",
    category: "SSC",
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
    category: "SSC",
    type: "pyq",
    title: "SSC CGL Previous Year Question Papers Folder (Google Drive)",
    yearOrCycle: "2021–2025",
    language: "Bilingual",
    pdfUrl: "https://drive.google.com/drive/folders/1--wr_oLk92GONn68ksF0RbH-fEYypk8Y",
    officialPortalUrl: "https://ssc.gov.in",
    notes: "Govt Job Maths & PYQ Drive reference.",
  },
  {
    id: "ca-editorial-ws",
    examId: "upsc-cse",
    examName: "UPSC Civil Services (IAS / IPS)",
    category: "UPSC",
    type: "notes",
    title: "Daily Newspaper & Editorial OneNote Worksheets (GS / Current Affairs)",
    yearOrCycle: "Daily 2026",
    language: "English",
    pdfUrl: "https://worksheet.nextsem.online/?class=ca",
    officialPortalUrl: "https://worksheet.nextsem.online/?class=ca",
    notes: "Hosted on NextSem Worksheets (worksheet.nextsem@gmail.com).",
  },
];
