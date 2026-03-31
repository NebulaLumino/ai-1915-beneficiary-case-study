"use client";
import { useState } from "react";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState({ programName: "", impactStoryType: "", anonymizationLevel: "", tone: "", keyMessage: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.programName || !form.keyMessage) { setError("Please fill in required fields."); return; }
    setError(""); setLoading(true); setResult("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "beneficiary-case-study", ...form }) });
      const data = await res.json();
      setResult(data.result || "No response generated.");
    } catch { setError("Failed to generate. Please try again."); }
    finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white p-6 flex flex-col items-center justify-center">
      <div className="w-full max-w-2xl space-y-6">
        <div style={{ borderLeft: "4px solid hsl(75deg, 70%, 50%)" }} className="pl-4">
          <h1 className="text-3xl font-bold">AI Beneficiary Case Study Generator</h1>
          <p className="text-gray-400 mt-1">Create powerful, ethical beneficiary impact stories and case studies</p>
        </div>
        <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Program Name *</label>
              <input name="programName" value={form.programName} onChange={handleChange} placeholder="e.g. Youth Housing Program" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-lime-500 transition" />
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Story Type</label>
              <select name="impactStoryType" value={form.impactStoryType} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-lime-500 transition">
                <option value="">Select type...</option>
                <option>Individual Transformation</option>
                <option>Family Impact</option>
                <option>Community Change</option>
                <option>Before / After Comparison</option>
                <option>Day-in-the-Life Narrative</option>
                <option>Milestone Achievement</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Anonymization Level</label>
              <select name="anonymizationLevel" value={form.anonymizationLevel} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-lime-500 transition">
                <option value="">Select level...</option>
                <option>Fully Named (with consent)</option>
                <option>First Name Only</option>
                <option>Initials Only</option>
                <option>Fully Anonymous</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Tone</label>
              <select name="tone" value={form.tone} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-lime-500 transition">
                <option value="">Select tone...</option>
                <option>Inspirational</option>
                <option>Hopeful but Realistic</option>
                <option>Empowering</option>
                <option>Humanizing / Dignified</option>
                <option>Urgent / Call to Action</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Key Message *</label>
            <textarea name="keyMessage" value={form.keyMessage} onChange={handleChange} rows={2} placeholder="What is the core message this story should convey? (e.g. stable housing leads to educational success)" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-lime-500 transition resize-none" />
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button onClick={handleSubmit} disabled={loading} style={{ background: "hsl(75deg, 70%, 50%)" }} className="w-full py-3 rounded-lg font-semibold text-gray-900 hover:opacity-90 transition disabled:opacity-50">
            {loading ? "Writing Case Study..." : "Generate Beneficiary Case Study"}
          </button>
        </div>
        {result && (
          <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-6">
            <h2 className="text-lg font-semibold mb-3" style={{ color: "hsl(75deg, 70%, 50%)" }}>Generated Case Study</h2>
            <div className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed">{result}</div>
          </div>
        )}
      </div>
    </main>
  );
}
