import { useState } from "react";

export default function Home() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setResults(null);
    const res = await fetch("/api/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, top_k: 6, mode: "balanced" }),
    });
    const data = await res.json();
    setResults(data.recommendations || data.recommendations);
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-bold mb-4">SHL Assessment Recommender</h1>
        <form onSubmit={submit}>
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Paste job description or write a query..."
            className="w-full border p-2 rounded h-36"
          />
          <div className="mt-3 flex gap-2">
            <button className="px-4 py-2 bg-blue-600 text-white rounded">Recommend</button>
            <button type="button" className="px-4 py-2 border rounded" onClick={() => { setQuery(""); setResults(null); }}>Clear</button>
          </div>
        </form>

        <div className="mt-6">
          {loading && <div>Loading...</div>}
          {results && (
            <table className="w-full table-auto border">
              <thead>
                <tr className="text-left">
                  <th className="p-2">Name</th><th className="p-2">URL</th><th className="p-2">Type</th><th className="p-2">Score</th>
                </tr>
              </thead>
              <tbody>
                {results.map((r, i) => (
                  <tr key={i} className="border-t">
                    <td className="p-2">{r.name}</td>
                    <td className="p-2"><a href={r.url} target="_blank" rel="noreferrer" className="text-blue-600">{r.url}</a></td>
                    <td className="p-2">{r.type}</td>
                    <td className="p-2">{r.score.toFixed(3)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
