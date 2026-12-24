export interface SscExamDetail {
  slug: string;
  shortName: string;
  fullName: string;
  tagline: string;
  image: string;
  qualification: string;
  ageLimit: string;
  majorPosts: string[];
  stages: string[];
  examPattern: {
    tier: string;
    details: string;
  }[];
  overview: string;
  officialUrl: string;
}

export const SSC_OVERVIEW = {
  title: "Staff Selection Commission (SSC)",
  subtitle:
    "Government of India's premier recruitment body for Group 'B' (Non-Gazetted) & Group 'C' (Non-Technical) posts across Central Ministries & Departments.",
  image: "/images/ssc/ssc-overview.svg",
  highlights: [
    "Established: 1975 (HQ: New Delhi)",
    "Official Portal: ssc.gov.in",
    "Conducts 6+ Major National Exams Every Year",
    "Bilingual Computer-Based Tests (Hindi & English)",
  ],
};

export const SSC_EXAMS_DETAIL: SscExamDetail[] = [
  {
    slug: "ssc-cgl",
    shortName: "SSC CGL",
    fullName: "Combined Graduate Level Examination",
    tagline: "Top graduate-level officer posts in Central Ministries & Departments.",
    image: "/images/ssc/ssc-cgl.svg",
    qualification: "Bachelor's Degree in any discipline",
    ageLimit: "18 – 32 years (post-wise, relaxation as per rules)",
    majorPosts: [
      "Assistant Section Officer (ASO in CSS, MEA, Railways)",
      "Income Tax Inspector & GST / Central Excise Inspector",
      "Sub-Inspector in CBI & NIA",
      "Assistant Audit Officer / Junior Statistical Officer (JSO)",
    ],
    stages: ["Tier I (Qualifying CBT)", "Tier II (Merit CBT + DEST)"],
    examPattern: [
      {
        tier: "Tier I (100 Qs • 200 Marks • 60 Min)",
        details: "Reasoning (25), General Awareness (25), Quantitative Aptitude (25), English (25).",
      },
      {
        tier: "Tier II (Paper I Merit + Typing Test)",
        details: "Maths + Reasoning (180 Marks), English + GA (210 Marks), Computer Knowledge (60 Marks) + DEST.",
      },
    ],
    overview:
      "SSC CGL is India's most sought-after graduate government exam for Group B & C officer posts with high pay levels (Level 4 to Level 8).",
    officialUrl: "https://ssc.gov.in",
  },
  {
    slug: "ssc-chsl",
    shortName: "SSC CHSL",
    fullName: "Combined Higher Secondary (10+2) Level",
    tagline: "Clerical & Data Entry posts for 12th-pass aspirants.",
    image: "/images/ssc/ssc-chsl.svg",
    qualification: "12th Standard (10+2) Pass",
    ageLimit: "18 – 27 years",
    majorPosts: [
      "Lower Division Clerk (LDC)",
      "Junior Secretariat Assistant (JSA)",
      "Data Entry Operator (DEO)",
      "Data Entry Operator Grade 'A'",
    ],
    stages: ["Tier I (CBT)", "Tier II (CBT + Skill/Typing Test)"],
    examPattern: [
      {
        tier: "Tier I (100 Qs • 200 Marks • 60 Min)",
        details: "English (25), General Intelligence (25), Quantitative Aptitude (25), General Awareness (25).",
      },
      {
        tier: "Tier II (Objective + Skill/Typing)",
        details: "Maths + Reasoning (180), English + GA (180), Computer (45) + Skill Test / Typing Test.",
      },
    ],
    overview:
      "SSC CHSL recruits 12th-pass candidates into Central Government ministries, CAG, and attached offices as LDC, JSA, and DEO.",
    officialUrl: "https://ssc.gov.in",
  },
  {
    slug: "ssc-mts",
    shortName: "SSC MTS",
    fullName: "Multi-Tasking (Non-Technical) Staff & Havaldar",
    tagline: "Entry-level Central Govt & CBIC/CBN Havaldar recruitment.",
    image: "/images/ssc/ssc-mts.svg",
    qualification: "10th Class (Matriculation) Pass",
    ageLimit: "18 – 25 / 27 years",
    majorPosts: [
      "Multi-Tasking Staff (MTS) in Central Ministries",
      "Havaldar in CBIC (Central Board of Indirect Taxes & Customs)",
      "Havaldar in CBN (Central Bureau of Narcotics)",
    ],
    stages: ["Single-Stage CBT (Session I + Session II)", "PET/PST (Havaldar only)"],
    examPattern: [
      {
        tier: "Session I (Qualifying, No Negative Marking)",
        details: "Numerical & Mathematical Ability (20 Qs) + Reasoning (20 Qs) — 45 Min.",
      },
      {
        tier: "Session II (Final Merit, −1 Negative)",
        details: "General Awareness (25 Qs) + English Language (25 Qs) — 45 Min.",
      },
    ],
    overview:
      "SSC MTS opens Central Government Group 'C' jobs to 10th-pass candidates through a single-day two-session CBT.",
    officialUrl: "https://ssc.gov.in",
  },
  {
    slug: "ssc-gd",
    shortName: "SSC GD",
    fullName: "Constable (GD) in CAPFs, SSF & Rifleman (GD) in Assam Rifles",
    tagline: "Uniformed Constable recruitment in India's paramilitary forces.",
    image: "/images/ssc/ssc-gd.svg",
    qualification: "10th Class (Matriculation) Pass",
    ageLimit: "18 – 23 years",
    majorPosts: [
      "Constable GD in BSF, CISF, CRPF, SSB, ITBP",
      "Constable in Secretariat Security Force (SSF)",
      "Rifleman (GD) in Assam Rifles",
      "Sepoy in NCB",
    ],
    stages: ["Computer Based Examination (CBE)", "PET / PST", "Medical Exam (DME)"],
    examPattern: [
      {
        tier: "CBE (80 Qs • 160 Marks • 60 Min)",
        details: "Reasoning (20), GK/GA (20), Elementary Maths (20), English/Hindi (20).",
      },
      {
        tier: "Physical & Medical",
        details: "5 km run in 24 min (Male) / 1.6 km in 8.5 min (Female) + Height/Chest PST.",
      },
    ],
    overview:
      "SSC GD recruits thousands of young aspirants every year into India's Central Armed Police Forces (CAPFs) and Assam Rifles.",
    officialUrl: "https://ssc.gov.in",
  },
  {
    slug: "ssc-cpo",
    shortName: "SSC CPO",
    fullName: "Sub-Inspector in Delhi Police & CAPFs",
    tagline: "2-Star Sub-Inspector officer post in Delhi Police & CAPFs.",
    image: "/images/ssc/ssc-cpo.svg",
    qualification: "Bachelor's Degree (+ Driving License for Delhi Police SI Male)",
    ageLimit: "20 – 25 years",
    majorPosts: [
      "Sub-Inspector (Executive) in Delhi Police",
      "Sub-Inspector (GD) in BSF, CISF, CRPF, ITBP, SSB",
    ],
    stages: ["Paper I (CBT)", "PET / PST", "Paper II (English CBT)", "Medical Exam"],
    examPattern: [
      {
        tier: "Paper I (200 Qs • 200 Marks • 2 Hours)",
        details: "Reasoning (50), GK (50), Quantitative Aptitude (50), English (50).",
      },
      {
        tier: "Paper II (200 Qs • 200 Marks • 2 Hours)",
        details: "English Language & Comprehension (200 Questions).",
      },
    ],
    overview:
      "SSC CPO is the direct gateway to becoming a 2-Star Sub-Inspector in Delhi Police or Central Armed Police Forces.",
    officialUrl: "https://ssc.gov.in",
  },
  {
    slug: "ssc-steno",
    shortName: "SSC Stenographer",
    fullName: "Stenographer Grade 'C' & Grade 'D' Examination",
    tagline: "Shorthand & typing specialist posts in Ministries — no Maths!",
    image: "/images/ssc/ssc-steno.svg",
    qualification: "12th Standard (10+2) Pass + Shorthand Skill",
    ageLimit: "18 – 30 yrs (Grade C) / 18 – 27 yrs (Grade D)",
    majorPosts: [
      "Stenographer Grade 'C' (Group B Non-Gazetted)",
      "Stenographer Grade 'D' (Central Ministries / Election Commission / CBI)",
    ],
    stages: ["Computer Based Test (No Maths)", "Skill Test in Stenography (80/100 wpm)"],
    examPattern: [
      {
        tier: "CBT (200 Qs • 200 Marks • 2 Hours)",
        details: "General Intelligence & Reasoning (50), General Awareness (50), English Language (100).",
      },
      {
        tier: "Stenography Skill Test",
        details: "10-minute dictation at 100 wpm (Grade C) or 80 wpm (Grade D) + transcription.",
      },
    ],
    overview:
      "Ideal for 12th-pass aspirants strong in English & Reasoning who want Central Govt ministry postings without Quantitative Aptitude.",
    officialUrl: "https://ssc.gov.in",
  },
];

export function findSscExamBySlug(slug: string): SscExamDetail | undefined {
  return SSC_EXAMS_DETAIL.find((e) => e.slug === slug);
}
