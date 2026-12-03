import { useState, useEffect } from "react";
import { apiRequest } from "../services/api";

function Journal() {
  const [entry, setEntry] = useState("");
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchEntries() {
        try {
          const data = await apiRequest("/data/journal");
      
          const oldEntries = JSON.parse(
            localStorage.getItem("journal") || "[]"
          );
      
          const migratedIds = JSON.parse(
            localStorage.getItem("journalMigratedIds") || "[]"
          );
      
          const migratedEntries = [];
      
          for (const oldEntry of oldEntries) {
            const oldId = String(oldEntry.id);
      
            if (migratedIds.includes(oldId)) continue;
      
            const migrated = await apiRequest("/data/journal", {
              method: "POST",
              body: JSON.stringify({
                content: oldEntry.text,
              }),
            });
      
            migratedEntries.push(migrated);
      
            migratedIds.push(oldId);
      
            localStorage.setItem(
              "journalMigratedIds",
              JSON.stringify(migratedIds)
            );
          }
      
          setEntries([...data, ...migratedEntries]);
      
          localStorage.removeItem("journal");
          localStorage.removeItem("journalMigratedIds");
      
          setError("");
        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      }

    fetchEntries();
  }, []);

  async function addEntry() {
    if (!entry.trim()) return;

    try {
      const newEntry = await apiRequest("/data/journal", {
        method: "POST",
        body: JSON.stringify({ content: entry }),
      });

      setEntries((prev) => [newEntry, ...prev]);
      setEntry("");
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteEntry(id) {
    try {
      await apiRequest(`/data/journal/${id}`, {
        method: "DELETE",
      });

      setEntries((prev) =>
        prev.filter((item) => item.id !== id)
      );
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="journal-section" id="journal">
      <h2>My Journal</h2>
      <p>A little space for your thoughts.</p>

      <textarea
        placeholder="Write about your day..."
        value={entry}
        onChange={(e) => setEntry(e.target.value)}
      />

      <button onClick={addEntry}>Save Entry</button>

      {error && <p className="auth-message">{error}</p>}

      <div className="journal-list">
        {loading ? (
          <p>Loading journal...</p>
        ) : entries.length === 0 ? (
          <p className="empty-message">
            Your journal is empty. Write your first entry today!
          </p>
        ) : (
          entries.map((item) => (
            <div className="journal-item" key={item.id}>
              <p>
                {new Date(item.createdAt).toLocaleString()}
              </p>

              <div>{item.content}</div>

              <button onClick={() => deleteEntry(item.id)}>
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Journal;