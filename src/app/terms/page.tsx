import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#0a0f1c] text-slate-100 p-6 max-w-3xl mx-auto space-y-4">
      <Link href="/" className="text-emerald-400 font-bold underline">← Back to Govt Exams Hub</Link>
      <h1 className="text-3xl font-black">Terms of Service</h1>
      <p className="text-slate-300 leading-relaxed">
        All syllabi, advertisements, and previous year question papers linked on NextSem Govt Exams Hub
        are provided for educational exam preparation. Always verify official dates on the respective
        conducting commission website.
      </p>
    </main>
  );
}
