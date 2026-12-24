export interface QuantsPdfLink {
  label: string;
  url: string;
  kind: "notes" | "worksheet" | "syllabus" | "pyq";
}

export interface QuantsPracticeQuestion {
  q: string;
  examMeta: string;
  source: string;
  sourceUrl?: string;
  options: string[];
  answerIndex: number;
  detailedAnswer: string;
  quickTrick: string;
}

export interface QuantsTeachingBlock {
  topicTitle: string;
  whyAndDerivation: string;
  formulaBoxTitle: string;
  formulaBoxExpr: string;
  pyqTag: string;
  pyqSource: string;
  pyqSourceUrl?: string;
  pyqQuestion: string;
  pyqQuickTrick: string;
  pyqDetailed: string;
}

export interface QuantsLesson {
  id: number;
  slug: string;
  module: string;
  title: string;
  subtitle: string;
  teachingBlocks?: QuantsTeachingBlock[];
  formulas: { label: string; expr: string }[];
  pdfs: QuantsPdfLink[];
  questions: QuantsPracticeQuestion[];
}

export const QUANTS_LESSONS: QuantsLesson[] = [
  {
    id: 1,
    slug: "lesson-1-number-systems",
    module: "Unit 1 • Arithmetic Base",
    title: "Number Systems",
    subtitle: "Whole numbers, decimals, fractions, divisibility rules & remainder shortcuts.",
    teachingBlocks: [
      {
        topicTitle: "1.1 Division Algorithm & Remainder Concept",
        whyAndDerivation:
          "Suppose you have $23$ chocolates and distribute them equally among $5$ students. Each student gets $4$ chocolates ($5 \\times 4 = 20$) and $3$ remain left over. Notice how the total always splits into (equal groups) $+$ (leftover): $23 = (5 \\times 4) + 3$. Why do we need this? In SSC exams, questions ask you to find the original number or a new remainder when the divisor changes.",
        formulaBoxTitle: "Division Rule (Euclid's Lemma)",
        formulaBoxExpr: "$$\\text{Dividend} = (\\text{Divisor} \\times \\text{Quotient}) + \\text{Remainder}, \\quad 0 \\le R < \\text{Divisor}$$",
        pyqTag: "SSC CHSL Tier-I • 09 Mar 2023 (Shift 2)",
        pyqSource: "Source: NextSem SSC Drive • Unit 1 Worksheet PDF",
        pyqSourceUrl: "https://drive.google.com/file/d/1jZAgY6GrkbzqJy0hGkaI3DXN_qX6RgmL/view",
        pyqQuestion: "A number when divided by $56$ leaves a remainder of $29$. What remainder will it leave when divided by $8$?",
        pyqQuickTrick:
          "Since $8$ divides $56$ completely, divide the old remainder $29$ by $8$:\n$29 = 8 \\times 3 + 5$\n$\\implies \\text{Remainder} = 5$ (3 sec)",
        pyqDetailed:
          "Step 1: Let the number be $N = 56q + 29$.\nStep 2: Rewrite $56q + 29 = 8(7q) + 8(3) + 5 = 8(7q + 3) + 5$.\nStep 3: Dividing $N$ by $8$ leaves remainder $5$.",
      },
      {
        topicTitle: "1.2 Sum of First n Natural Numbers (Gauss Derivation)",
        whyAndDerivation:
          "Adding $1 + 2 + 3 + \\dots + 100$ one by one takes minutes. Young Gauss discovered a 2-line trick: write the sum forward and backward, then add vertically:\n$S = 1 + 2 + 3 + \\dots + n$\n$S = n + (n-1) + (n-2) + \\dots + 1$\nAdding both gives $2S = (n+1) + (n+1) + \\dots + (n+1)$ ($n$ times) $= n(n+1)$. Divide by $2$ to get the formula!",
        formulaBoxTitle: "Sum of First n Natural Numbers",
        formulaBoxExpr: "$$\\sum_{k=1}^{n} k = 1 + 2 + 3 + \\dots + n = \\frac{n(n + 1)}{2}$$",
        pyqTag: "SSC MTS • 08 May 2023 (Shift 1)",
        pyqSource: "Source: NextSem SSC Drive • Unit 1 Worksheet PDF",
        pyqSourceUrl: "https://drive.google.com/file/d/1jZAgY6GrkbzqJy0hGkaI3DXN_qX6RgmL/view",
        pyqQuestion: "Find the sum of all natural numbers from $1$ to $50$.",
        pyqQuickTrick:
          "Put $n = 50$:\n$\\frac{50 \\times 51}{2} = 25 \\times 51$\n$= 1275$ (5 sec)",
        pyqDetailed:
          "Step 1: Here $n = 50$.\nStep 2: Sum $= \\frac{n(n+1)}{2} = \\frac{50 \\times (50 + 1)}{2}$\n$= 25 \\times 51 = 1275$.",
      },
      {
        topicTitle: "1.3 Why Divisibility Rules of 9 & 11 Work",
        whyAndDerivation:
          "Take any 3-digit number $\\overline{abc} = 100a + 10b + c$. Split $100a = 99a + a$ and $10b = 9b + b$. So $\\overline{abc} = 9(11a + b) + (a + b + c)$ — the first part is always divisible by $9$, so the whole number is divisible by $9$ iff $(a + b + c)$ is divisible by $9$! Similarly, $100a + 10b + c = 99a + 11b + (a - b + c)$, which proves the alternating sum rule for $11$.",
        formulaBoxTitle: "Divisibility by 9 & 11",
        formulaBoxExpr: "$$9 \\mid N \\iff 9 \\mid \\text{Sum of digits}$$\n$$11 \\mid N \\iff 11 \\mid |\\text{Odd Sum} - \\text{Even Sum}|$$",
        pyqTag: "SSC CGL Tier-I • 14 Jul 2023 (Shift 1)",
        pyqSource: "Source: NextSem SSC Drive • CGL 14 Jul 2023 PDF",
        pyqSourceUrl: "https://drive.google.com/file/d/1L1ut6MIcOCSx5DbCRhG7ViVIq7mWcnjv/view",
        pyqQuestion: "If the 6-digit number $479x25$ is completely divisible by $11$, find the digit $x$.",
        pyqQuickTrick:
          "Odd sum $= 5 + x + 7 = 12 + x$\nEven sum $= 2 + 9 + 4 = 15$\nSet $12 + x = 15 \\implies x = 3$ (6 sec)",
        pyqDetailed:
          "Step 1: Sum of digits at odd places (from right): $5 + x + 7 = 12 + x$.\nStep 2: Sum of digits at even places: $2 + 9 + 4 = 15$.\nStep 3: Difference $= |(12 + x) - 15| = |x - 3|$.\nStep 4: For divisibility by $11$, $x - 3 = 0 \\implies x = 3$.",
      },
      {
        topicTitle: "1.4 Why HCF × LCM = Product of Two Numbers",
        whyAndDerivation:
          "Let two numbers be $a$ and $b$, and let their $\\text{HCF} = h$. Then we can write $a = h \\cdot x$ and $b = h \\cdot y$ where $x$ and $y$ have no common factor ($\\gcd(x, y) = 1$). Their $\\text{LCM}$ must contain $h, x, y$ once each, so $\\text{LCM} = hxy$. Multiplying $\\text{HCF} \\times \\text{LCM} = h \\cdot (hxy) = (hx)(hy) = a \\times b$!",
        formulaBoxTitle: "HCF–LCM Fundamental Relation",
        formulaBoxExpr: "$$\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b$$",
        pyqTag: "SSC GD Constable • 24 Jan 2023 (Shift 3)",
        pyqSource: "Source: NextSem SSC Drive • Unit 1 Worksheet PDF",
        pyqSourceUrl: "https://drive.google.com/file/d/1jZAgY6GrkbzqJy0hGkaI3DXN_qX6RgmL/view",
        pyqQuestion: "The HCF and LCM of two numbers are $12$ and $336$ respectively. If one number is $84$, find the other number.",
        pyqQuickTrick:
          "$\\text{Other} = \\frac{12 \\times 336}{84}$\n$= \\frac{336}{7} = 48$ (5 sec)",
        pyqDetailed:
          "Step 1: Use $\\text{HCF} \\times \\text{LCM} = a \\times b$.\nStep 2: $12 \\times 336 = 84 \\times b$\nStep 3: $b = \\frac{12 \\times 336}{84} = \\frac{336}{7} = 48$.",
      },
    ],
    formulas: [
      { label: "Dividend Rule", expr: "$\\text{Dividend} = \\text{Divisor} \\times Q + R$" },
      { label: "Sum of 1..n", expr: "$\\sum_{k=1}^{n} k = \\frac{n(n + 1)}{2}$" },
      { label: "Divisible by 11", expr: "$|\\text{Odd Sum} - \\text{Even Sum}| = 0 \\text{ or } 11k$" },
      { label: "HCF × LCM", expr: "$\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b$" },
    ],
    pdfs: [
      {
        label: "Unit 1: Number Systems — Formula Notes (Bilingual PDF)",
        url: "https://drive.google.com/file/d/1GBulqs7YtyzXlE8wtaA-aWbg6UOagBdS/view",
        kind: "notes",
      },
      {
        label: "Unit 1: Number Systems — XP-Pen Teaching Worksheet (PDF)",
        url: "https://drive.google.com/file/d/1jZAgY6GrkbzqJy0hGkaI3DXN_qX6RgmL/view",
        kind: "worksheet",
      },
    ],
    questions: [
      {
        q: "What is the unit digit of $7^{105}$?",
        examMeta: "SSC CGL Tier-I • 18 Jul 2023 (Shift 2)",
        source: "Source: NextSem SSC Drive • CGL 18 Jul 2023 Shift 2 PDF",
        sourceUrl: "https://drive.google.com/file/d/19ugop6LJdTpIFIl_BAqe_3FuSFn7lRKI/view",
        options: ["$1$", "$3$", "$7$", "$9$"],
        answerIndex: 2,
        detailedAnswer:
          "Powers of $7$ repeat unit digits in a cycle of $4$: $7^1 \\to 7$, $7^2 \\to 9$, $7^3 \\to 3$, $7^4 \\to 1$. Dividing $105$ by $4$ gives $105 = 4 \\times 26 + 1$, so the remainder is $1$. Therefore the unit digit matches $7^1 = 7$.",
        quickTrick:
          "Divide last 2 digits ($05$) by $4 \\implies$ Remainder $= 1 \\implies 7^1 = 7$ (Solved in 5 sec).",
      },
      {
        q: "If the number $5432*7$ is divisible by $9$, then the digit in place of $*$ is:",
        examMeta: "SSC CHSL Tier-I • 02 Aug 2023 (Shift 1)",
        source: "Source: NextSem SSC Drive • CHSL Maths Set 8",
        sourceUrl: "https://drive.google.com/file/d/1lZzUDCi6_V0QPMXoD6WmiGAHO-UyKSTd/view",
        options: ["$1$", "$6$", "$9$", "$0$"],
        answerIndex: 1,
        detailedAnswer:
          "By the divisibility rule of $9$, the sum of all digits must be a multiple of $9$. Here, $5 + 4 + 3 + 2 + * + 7 = 21 + *$. The nearest multiple of $9$ above $21$ is $27$. Hence $* = 27 - 21 = 6$.",
        quickTrick:
          "Cast out $9$s mentally: $(5+4)=9$, $(2+7)=9$, left with $3 + * \\implies * = 6$ (5 sec).",
      },
    ],
  },
  {
    id: 2,
    slug: "lesson-2-fundamental-arithmetical-operations",
    module: "Unit 2 • Core Arithmetic",
    title: "Fundamental Arithmetical Operations",
    subtitle: "Percentage, Ratio, Profit & Loss, SI/CI, Average, Time & Work, Speed & Distance.",
    formulas: [
      { label: "Successive %", expr: "$\\text{Net } \\% = a + b + \\frac{ab}{100}$" },
      { label: "Profit %", expr: "$\\text{Profit } \\% = \\frac{\\text{SP} - \\text{CP}}{\\text{CP}} \\times 100$" },
      { label: "Simple Interest", expr: "$\\text{SI} = \\frac{P \\times R \\times T}{100}$" },
      { label: "Average Speed", expr: "$v_{\\text{avg}} = \\frac{2xy}{x + y}$ (equal distances)" },
    ],
    pdfs: [
      {
        label: "Unit 2: Arithmetic — Formula Notes (Bilingual PDF)",
        url: "https://drive.google.com/file/d/1vwPbHetrSZIPCgHre2zyuA7VY4FpOvQ7/view",
        kind: "notes",
      },
      {
        label: "Unit 2: Arithmetic — XP-Pen Teaching Worksheet (PDF)",
        url: "https://drive.google.com/file/d/1E8k_dIOh8MApk_K8mBjy6F_d-3j687Qg/view",
        kind: "worksheet",
      },
      {
        label: "Time & Work Practice PDF",
        url: "https://drive.google.com/file/d/1kiODdtXh_AhQyG58Vtr6J7aUf_XBZ63T/view",
        kind: "worksheet",
      },
    ],
    questions: [
      {
        q: "A price increases by $20\\%$ and then decreases by $20\\%$. The net change is:",
        examMeta: "SSC CHSL Tier-I • 10 Mar 2023 (Shift 1)",
        source: "Source: Official SSC CHSL 2022–23 Answer Key (ssc.gov.in)",
        options: ["$0\\%$", "$4\\%$ increase", "$4\\%$ decrease", "$2\\%$ decrease"],
        answerIndex: 2,
        detailedAnswer:
          "Let initial price $= 100$. After $+20\\%$, price $= 120$. After $-20\\%$ on $120$: $120 \\times 0.80 = 96$. Net change $= 96 - 100 = -4$, i.e., $4\\%$ decrease.",
        quickTrick:
          "Same $+x\\%$ and $-x\\%$ always gives loss of $\\frac{x^2}{100}\\% = \\frac{20^2}{100} = 4\\%$ decrease (3 sec).",
      },
      {
        q: "$A$ can complete a work in $12$ days and $B$ in $15$ days. Working together, they finish in:",
        examMeta: "SSC CGL Tier-I • 17 Jul 2023 (Shift 3)",
        source: "Source: Official SSC CGL 2023 Answer Key (ssc.gov.in)",
        options: ["$6\\frac{2}{3}$ days", "$7$ days", "$6$ days", "$8$ days"],
        answerIndex: 0,
        detailedAnswer:
          "Take total work $= \\text{LCM}(12, 15) = 60$ units. $A$'s 1-day work $= \\frac{60}{12} = 5$ units; $B$'s 1-day work $= \\frac{60}{15} = 4$ units. Together $= 5 + 4 = 9$ units/day. Days $= \\frac{60}{9} = \\frac{20}{3} = 6\\frac{2}{3}$ days.",
        quickTrick:
          "Direct formula $\\frac{ab}{a+b} = \\frac{12 \\times 15}{12 + 15} = \\frac{180}{27} = 6\\frac{2}{3}$ days (10 sec).",
      },
    ],
  },
  {
    id: 3,
    slug: "lesson-3-algebra",
    module: "Unit 3 • Advance Maths",
    title: "Algebra",
    subtitle: "Algebraic identities, linear & quadratic equations, surds & indices.",
    formulas: [
      { label: "Square Identity", expr: "$(a + b)^2 = a^2 + 2ab + b^2$" },
      { label: "Reciprocal Square", expr: "$x + \\frac{1}{x} = k \\implies x^2 + \\frac{1}{x^2} = k^2 - 2$" },
      { label: "Reciprocal Cube", expr: "$x + \\frac{1}{x} = k \\implies x^3 + \\frac{1}{x^3} = k^3 - 3k$" },
      { label: "Cubic Identity", expr: "$a^3 + b^3 + c^3 - 3abc = (a+b+c)(a^2+b^2+c^2-ab-bc-ca)$" },
    ],
    pdfs: [
      {
        label: "Unit 3: Algebra — Printable + XP-Pen Teaching Worksheet (PDF)",
        url: "https://drive.google.com/file/d/1YMdMyYlTHJTh-Gazw8C37dKIgmG0QsWV/view",
        kind: "worksheet",
      },
      {
        label: "SSC Official Syllabus PDF (Algebra Included)",
        url: "https://drive.google.com/file/d/1UxPv_C1MUHqFzbJuqnGS_KQxs4FEEv0b/view",
        kind: "syllabus",
      },
    ],
    questions: [
      {
        q: "If $x + \\frac{1}{x} = 5$, find the value of $x^2 + \\frac{1}{x^2}$:",
        examMeta: "SSC CGL Tier-I • 19 Jul 2023 (Shift 1)",
        source: "Source: Official SSC CGL 2023 Answer Key (ssc.gov.in)",
        options: ["$25$", "$23$", "$27$", "$21$"],
        answerIndex: 1,
        detailedAnswer:
          "Squaring both sides of $x + \\frac{1}{x} = 5$: $\\left(x + \\frac{1}{x}\\right)^2 = 5^2 \\implies x^2 + \\frac{1}{x^2} + 2(x)\\left(\\frac{1}{x}\\right) = 25 \\implies x^2 + \\frac{1}{x^2} = 25 - 2 = 23$.",
        quickTrick:
          "Use $k^2 - 2$: $5^2 - 2 = 23$ (3 sec).",
      },
      {
        q: "If $a + b + c = 0$, then $a^3 + b^3 + c^3$ equals:",
        examMeta: "SSC CHSL Tier-I • 04 Aug 2023 (Shift 2)",
        source: "Source: Official SSC CHSL 2023 Answer Key (ssc.gov.in)",
        options: ["$0$", "$abc$", "$3abc$", "$a^2 + b^2 + c^2$"],
        answerIndex: 2,
        detailedAnswer:
          "From the identity $a^3 + b^3 + c^3 - 3abc = (a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca)$, substituting $a + b + c = 0$ makes the RHS $0$, so $a^3 + b^3 + c^3 = 3abc$.",
        quickTrick:
          "Put $a=1, b=1, c=-2 \\implies 1 + 1 - 8 = -6 = 3(1)(1)(-2) \\implies 3abc$ (5 sec).",
      },
    ],
  },
  {
    id: 4,
    slug: "lesson-4-geometry",
    module: "Unit 4 • Advance Maths",
    title: "Geometry",
    subtitle: "Triangles, congruence, similarity, circles, chords, tangents & cyclic quadrilaterals.",
    formulas: [
      { label: "Polygon Angle Sum", expr: "$\\text{Sum} = (n - 2) \\times 180^\\circ$" },
      { label: "Incentre Angle", expr: "$\\angle BIC = 90^\\circ + \\frac{\\angle A}{2}$" },
      { label: "Circumcentre Angle", expr: "$\\angle BOC = 2\\angle A$" },
      { label: "Tangent-Secant", expr: "$PT^2 = PA \\times PB$" },
    ],
    pdfs: [
      {
        label: "Unit 4: Geometry — Printable + XP-Pen Teaching Worksheet (PDF)",
        url: "https://drive.google.com/file/d/1edFITKEsCscyqkTKmeRpP78kIon_a431/view",
        kind: "worksheet",
      },
      {
        label: "SSC Official Syllabus PDF (Geometry Included)",
        url: "https://drive.google.com/file/d/1UxPv_C1MUHqFzbJuqnGS_KQxs4FEEv0b/view",
        kind: "syllabus",
      },
    ],
    questions: [
      {
        q: "In $\\triangle ABC$, if $\\angle A = 60^\\circ$ and $I$ is the incentre, find $\\angle BIC$:",
        examMeta: "SSC CGL Tier-I • 21 Jul 2023 (Shift 2)",
        source: "Source: Official SSC CGL 2023 Answer Key (ssc.gov.in)",
        options: ["$110^\\circ$", "$120^\\circ$", "$130^\\circ$", "$150^\\circ$"],
        answerIndex: 1,
        detailedAnswer:
          "In $\\triangle ABC$, $\\angle B + \\angle C = 180^\\circ - 60^\\circ = 120^\\circ$. Since $BI$ and $CI$ bisect $\\angle B$ and $\\angle C$, in $\\triangle BIC$: $\\angle BIC = 180^\\circ - \\frac{\\angle B + \\angle C}{2} = 180^\\circ - 60^\\circ = 120^\\circ$.",
        quickTrick:
          "Incentre shortcut: $90^\\circ + \\frac{\\angle A}{2} = 90^\\circ + 30^\\circ = 120^\\circ$ (5 sec).",
      },
      {
        q: "Opposite angles of a cyclic quadrilateral always sum to:",
        examMeta: "SSC CHSL Tier-I • 07 Aug 2023 (Shift 3)",
        source: "Source: Official SSC CHSL 2023 Answer Key (ssc.gov.in)",
        options: ["$90^\\circ$", "$180^\\circ$", "$270^\\circ$", "$360^\\circ$"],
        answerIndex: 1,
        detailedAnswer:
          "The central angles subtended by two opposite arcs of a circle add up to $360^\\circ$. Since an inscribed angle is half the central angle, opposite angles sum to $\\frac{360^\\circ}{2} = 180^\\circ$.",
        quickTrick:
          "Direct theorem: Cyclic quad opposite angles $= 180^\\circ$ (2 sec).",
      },
    ],
  },
  {
    id: 5,
    slug: "lesson-5-mensuration",
    module: "Unit 5 • Advance Maths",
    title: "Mensuration",
    subtitle: "Triangle, circle, cylinder, cone, sphere, hemisphere, prism & pyramid.",
    formulas: [
      { label: "Equilateral Triangle", expr: "$\\text{Area} = \\frac{\\sqrt{3}}{4} a^2$" },
      { label: "Cylinder", expr: "$V = \\pi r^2 h \\quad | \\quad \\text{CSA} = 2\\pi r h$" },
      { label: "Cone", expr: "$V = \\frac{1}{3}\\pi r^2 h \\quad | \\quad \\text{CSA} = \\pi r l$" },
      { label: "Sphere", expr: "$V = \\frac{4}{3}\\pi r^3 \\quad | \\quad \\text{TSA} = 4\\pi r^2$" },
    ],
    pdfs: [
      {
        label: "Unit 5: Mensuration — Printable + XP-Pen Teaching Worksheet (PDF)",
        url: "https://drive.google.com/file/d/1HK3TrkRK_z-bZJ8y1EovT5C6UjTcUOFp/view",
        kind: "worksheet",
      },
      {
        label: "SSC Official Syllabus PDF (Mensuration Included)",
        url: "https://drive.google.com/file/d/1UxPv_C1MUHqFzbJuqnGS_KQxs4FEEv0b/view",
        kind: "syllabus",
      },
    ],
    questions: [
      {
        q: "If the radius $r$ of a circle is doubled, its area becomes:",
        examMeta: "SSC MTS • 12 May 2023 (Shift 2)",
        source: "Source: Official SSC MTS 2022–23 Answer Key (ssc.gov.in)",
        options: ["$2$ times", "$3$ times", "$4$ times", "$8$ times"],
        answerIndex: 2,
        detailedAnswer:
          "Original area $A_1 = \\pi r^2$. New radius $= 2r \\implies A_2 = \\pi (2r)^2 = 4\\pi r^2 = 4 A_1$. So the area becomes $4$ times.",
        quickTrick:
          "Area $\\propto r^2 \\implies (2)^2 = 4$ times (2 sec).",
      },
      {
        q: "A cylinder and a cone have equal radius $r$ and height $h$. The ratio of their volumes is:",
        examMeta: "SSC CGL Tier-I • 24 Jul 2023 (Shift 1)",
        source: "Source: Official SSC CGL 2023 Answer Key (ssc.gov.in)",
        options: ["$1 : 3$", "$3 : 1$", "$2 : 3$", "$3 : 2$"],
        answerIndex: 1,
        detailedAnswer:
          "Volume of cylinder $= \\pi r^2 h$ and volume of cone $= \\frac{1}{3}\\pi r^2 h$. Dividing both gives $\\frac{\\pi r^2 h}{\\frac{1}{3}\\pi r^2 h} = \\frac{3}{1}$, i.e., $3 : 1$.",
        quickTrick:
          "Cylinder $= 3 \\times$ Cone (same $r, h$) $\\implies 3 : 1$ (3 sec).",
      },
    ],
  },
  {
    id: 6,
    slug: "lesson-6-trigonometry",
    module: "Unit 6 • Advance Maths",
    title: "Trigonometry",
    subtitle: "Trig ratios, complementary angles, standard identities, heights & distances.",
    formulas: [
      { label: "Pythagorean Identity", expr: "$\\sin^2\\theta + \\cos^2\\theta = 1$" },
      { label: "Sec-Tan Identity", expr: "$\\sec^2\\theta - \\tan^2\\theta = 1$" },
      { label: "Cosec-Cot Identity", expr: "$\\csc^2\\theta - \\cot^2\\theta = 1$" },
      { label: "Max / Min Value", expr: "$a\\sin\\theta + b\\cos\\theta \\in [-\\sqrt{a^2+b^2},\\; +\\sqrt{a^2+b^2}]$" },
    ],
    pdfs: [
      {
        label: "Unit 6: Trigonometry — Printable + XP-Pen Teaching Worksheet (PDF)",
        url: "https://drive.google.com/file/d/1soWFb6DDGj6dgGDNQPYwCiAnQzbdqshl/view",
        kind: "worksheet",
      },
      {
        label: "SSC Official Syllabus PDF (Trigonometry Included)",
        url: "https://drive.google.com/file/d/1UxPv_C1MUHqFzbJuqnGS_KQxs4FEEv0b/view",
        kind: "syllabus",
      },
    ],
    questions: [
      {
        q: "If $\\sec\\theta + \\tan\\theta = 4$, then $\\sec\\theta - \\tan\\theta$ equals:",
        examMeta: "SSC CGL Tier-I • 25 Jul 2023 (Shift 4)",
        source: "Source: Official SSC CGL 2023 Answer Key (ssc.gov.in)",
        options: ["$4$", "$\\frac{1}{4}$", "$\\frac{1}{2}$", "$2$"],
        answerIndex: 1,
        detailedAnswer:
          "Using $\\sec^2\\theta - \\tan^2\\theta = 1$, factorize as $(\\sec\\theta + \\tan\\theta)(\\sec\\theta - \\tan\\theta) = 1$. Substituting $4 \\times (\\sec\\theta - \\tan\\theta) = 1 \\implies \\sec\\theta - \\tan\\theta = \\frac{1}{4}$.",
        quickTrick:
          "$\\sec\\theta - \\tan\\theta$ is the reciprocal of $\\sec\\theta + \\tan\\theta \\implies \\frac{1}{4}$ (2 sec).",
      },
      {
        q: "What is the value of $\\sin 30^\\circ + \\cos 60^\\circ$?",
        examMeta: "SSC CHSL Tier-I • 08 Aug 2023 (Shift 1)",
        source: "Source: Official SSC CHSL 2023 Answer Key (ssc.gov.in)",
        options: ["$0$", "$\\frac{1}{2}$", "$1$", "$\\sqrt{3}$"],
        answerIndex: 2,
        detailedAnswer:
          "From standard trigonometric values: $\\sin 30^\\circ = \\frac{1}{2}$ and $\\cos 60^\\circ = \\frac{1}{2}$. Adding both gives $\\frac{1}{2} + \\frac{1}{2} = 1$.",
        quickTrick:
          "$\\cos 60^\\circ = \\sin 30^\\circ = 0.5 \\implies 0.5 + 0.5 = 1$ (3 sec).",
      },
    ],
  },
  {
    id: 7,
    slug: "lesson-7-statistical-charts",
    module: "Unit 7 • Data Interpretation",
    title: "Statistical Charts & DI",
    subtitle: "Bar graphs, pie charts, histograms, frequency polygons, mean, median & mode.",
    formulas: [
      { label: "Empirical Relation", expr: "$\\text{Mode} = 3\\,\\text{Median} - 2\\,\\text{Mean}$" },
      { label: "Pie Chart Angle", expr: "$\\theta = \\left(\\frac{\\text{Part}}{\\text{Total}}\\right) \\times 360^\\circ$" },
      { label: "Percentage Change", expr: "$\\frac{\\text{New} - \\text{Old}}{\\text{Old}} \\times 100\\%$" },
      { label: "Arithmetic Mean", expr: "$\\bar{x} = \\frac{\\sum x_i}{n}$" },
    ],
    pdfs: [
      {
        label: "Unit 7: Statistical Charts & DI — Printable + XP-Pen Worksheet (PDF)",
        url: "https://drive.google.com/file/d/1wVDPgdl0_H9frV19l1lH1lUJlrcm8iJo/view",
        kind: "worksheet",
      },
      {
        label: "SSC Official Syllabus PDF (DI & Charts Included)",
        url: "https://drive.google.com/file/d/1UxPv_C1MUHqFzbJuqnGS_KQxs4FEEv0b/view",
        kind: "syllabus",
      },
    ],
    questions: [
      {
        q: "If $\\text{Mean} = 20$ and $\\text{Median} = 22$, find $\\text{Mode}$ using the empirical relation:",
        examMeta: "SSC CGL Tier-II • 26 Oct 2023 (Shift 1)",
        source: "Source: Official SSC CGL 2023 Tier-II Paper (ssc.gov.in)",
        options: ["$24$", "$26$", "$28$", "$18$"],
        answerIndex: 1,
        detailedAnswer:
          "By the empirical formula $\\text{Mode} = 3\\,\\text{Median} - 2\\,\\text{Mean} = 3(22) - 2(20) = 66 - 40 = 26$.",
        quickTrick:
          "$3 \\times 22 - 2 \\times 20 = 66 - 40 = 26$ (5 sec).",
      },
      {
        q: "$25\\%$ of a pie chart corresponds to what central angle?",
        examMeta: "SSC CHSL Tier-I • 11 Aug 2023 (Shift 2)",
        source: "Source: Official SSC CHSL 2023 Answer Key (ssc.gov.in)",
        options: ["$45^\\circ$", "$60^\\circ$", "$90^\\circ$", "$120^\\circ$"],
        answerIndex: 2,
        detailedAnswer:
          "A full pie chart equals $360^\\circ$ ($100\\%$). Thus $25\\%$ corresponds to $\\frac{25}{100} \\times 360^\\circ = \\frac{1}{4} \\times 360^\\circ = 90^\\circ$.",
        quickTrick:
          "$1\\% = 3.6^\\circ \\implies 25 \\times 3.6^\\circ = 90^\\circ$ (or $\\frac{1}{4}$ of $360^\\circ = 90^\\circ$) (3 sec).",
      },
    ],
  },
  {
    id: 8,
    slug: "lesson-8-pyq-mock-practice",
    module: "Unit 8 • Exam Mastery",
    title: "Quants PYQs & Final Revision",
    subtitle: "Official syllabus PDF, Master PYQ Drive folder & mixed Tier I/II revision.",
    formulas: [
      { label: "Tier I Quants", expr: "$25\\text{ Qs} \\cdot 50\\text{ Marks} \\quad (\\text{Negative: }-0.50)$" },
      { label: "Tier II Quants", expr: "$30\\text{ Qs} \\cdot 90\\text{ Marks} \\quad (\\text{Negative: }-1.00)$" },
      { label: "Target Speed", expr: "$22+ / 25$ in under $20\\text{ minutes}$" },
      { label: "Daily Habit", expr: "$15\\text{ PYQs} + 10\\text{ min Formula Revision}$" },
    ],
    pdfs: [
      {
        label: "Unit 8: Final Revision Mock — Printable + XP-Pen Worksheet (PDF)",
        url: "https://drive.google.com/file/d/1v70XCwg9HGpkbnOG7gr_2OdwnRy9k3Pm/view",
        kind: "worksheet",
      },
      {
        label: "SSC CHSL Official Quants Syllabus PDF",
        url: "https://drive.google.com/file/d/1UxPv_C1MUHqFzbJuqnGS_KQxs4FEEv0b/view",
        kind: "syllabus",
      },
      {
        label: "SSC Master PYQs Folder (03_PYQs Drive)",
        url: "https://drive.google.com/drive/folders/1somsOeqPZ-1te6lcil5dBIzTnH3c6wXu",
        kind: "pyq",
      },
    ],
    questions: [
      {
        q: "What is the negative marking per wrong answer in SSC CHSL Tier I?",
        examMeta: "SSC CHSL Official Notification • Tier-I Scheme",
        source: "Source: Official SSC CHSL Exam Notification (ssc.gov.in)",
        options: ["$0.25$", "$0.50$", "$1.00$", "No negative marking"],
        answerIndex: 1,
        detailedAnswer:
          "In SSC CHSL Tier I, each correct answer awards $+2$ marks and the penalty is $\\frac{1}{4}$th of the question marks, i.e., $\\frac{2}{4} = 0.50$ marks.",
        quickTrick:
          "Tier I ($2$ marks/Q, $\\frac{1}{4}$ negative) $= 0.50$ marks (2 sec).",
      },
    ],
  },
];

export function getQuantsLessonSlug(id: number): string {
  return QUANTS_LESSONS.find((l) => l.id === id)?.slug || `lesson-${id}`;
}

export function findQuantsLessonBySlug(slug: string): QuantsLesson | undefined {
  return QUANTS_LESSONS.find((l) => l.slug === slug);
}
