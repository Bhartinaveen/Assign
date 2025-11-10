export default function ResultsTable({ results }){
  if(!results) return null;
  return (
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
  );
}