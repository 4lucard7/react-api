import { useState, useEffect } from "react";

export default function Search({ data }) {
    const [input, setInput] = useState("");
    const [results, setResults] = useState([]);

    useEffect(() => {
        const q = input.trim().toLowerCase();

        if (!Array.isArray(data) || q === "") {
            setResults([]);
            return;
        }

        const filtered = data.filter(
            (i) =>
                (i.title && i.title.toLowerCase().includes(q)) ||
                (i.body && i.body.toLowerCase().includes(q))
        );

        setResults(filtered);
    }, [input, data]);

    return (
        <>
            <div className="search-wrap">
                <input
                    className="search-input"
                    type="text"
                    placeholder="Rechercher les titres ou le contenu..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />
                <div className="meta">{results.length > 0 ? `${results.length} résultat(s)` : ""}</div>
            </div>

            {input && results.length === 0 ? (
                <div className="no-results">
                    Aucun résultat trouvé pour "{input}"
                </div>
            ) : (
                results.length > 0 && (
                    <ul className="results-list">
                        {results.map((r) => (
                            <li key={r.id} className="result-card">
                                <h3 className="result-title">{r.title}</h3>
                                <p className="result-body">{r.body}</p>
                            </li>
                        ))}
                    </ul>
                )
            )}
        </>
    );
}