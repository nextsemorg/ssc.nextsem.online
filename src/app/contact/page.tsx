import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#0a0f1c] text-slate-100 p-6 max-w-3xl mx-auto space-y-4">
      <Link href="/" className="text-emerald-400 font-bold underline">← Back to Govt Exams Hub</Link>
      <h1 className="text-3xl font-black">Contact Support</h1>
      <p className="text-slate-300 leading-relaxed">
        For syllabus updates, broken PDF links, or exam requests, email{" "}
        <a href="mailto:nextsem.academy@gmail.com" className="text-emerald-400 underline">
          nextsem.academy@gmail.com
        </a>.
      </p>
    </main>
  );
}
