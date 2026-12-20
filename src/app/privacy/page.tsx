import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#0a0f1c] text-slate-100 p-6 max-w-3xl mx-auto space-y-4">
      <Link href="/" className="text-emerald-400 font-bold underline">← Back to Govt Exams Hub</Link>
      <h1 className="text-3xl font-black">Privacy Policy</h1>
      <p className="text-slate-300 leading-relaxed">
        NextSem Govt Exams Hub stores custom resource entries locally in your browser (`localStorage`)
        and links directly to official exam portals and public Google Drive study documents.
      </p>
    </main>
  );
}
