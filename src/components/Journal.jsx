import { useState, useEffect } from "react";

function Journal() {
  const [entry, setEntry] = useState("");

  const [entries, setEntries] = useState(() => {
    return JSON.parse(localStorage.getItem("journal")) || [];
  });

  useEffect(() => {
    localStorage.setItem("journal", JSON.stringify(entries));
  }, [entries]);

  function addEntry() {
    if (!entry.trim()) return;

    const newEntry = {
      id: Date.now(),
      text: entry,
      date: new Date().toLocaleString()
    };

    setEntries([newEntry, ...entries]);
    setEntry("");
  }

  function deleteEntry(id) {
    setEntries(entries.filter((item) => item.id !== id));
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

      <div className="journal-list">
  {entries.length === 0 ? (
    <p className="empty-message">
      Your journal is empty. Write your first entry today!
    </p>
  ) : (
    entries.map((item) => (
      <div className="journal-item" key={item.id}>
        <p>{item.date}</p>
        <div>{item.text}</div>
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