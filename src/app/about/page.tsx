import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#0a0f1c] text-slate-100 p-6 max-w-3xl mx-auto space-y-4">
      <Link href="/" className="text-emerald-400 font-bold underline">← Back to Govt Exams Hub</Link>
      <h1 className="text-3xl font-black">About NextSem Govt Exams Hub</h1>
      <p className="text-slate-300 leading-relaxed">
        NextSem Govt Exams Hub (`govt.nextsem.online`) organizes official Government Job exam syllabi,
        recruitment advertisements, and previous year question papers for UPSC, SSC, Banking, Railway,
        State PCS, and Teaching aspirants — curated by Er. Manoj Kumar.
      </p>
    </main>
  );
}
