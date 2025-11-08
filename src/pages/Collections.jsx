// src/pages/Collections.jsx
import { useEffect, useState } from 'react';
import { getCollections, saveCollections } from '../utils/storage';
import { Link } from 'react-router-dom';

export default function Collections() {
  const [collections, setCollections] = useState({});

  useEffect(() => {
    setCollections(getCollections());
  }, []);

  const removeFromCollection = (colName, id) => {
    const col = collections[colName] || [];
    const next = col.filter(r => r.id !== id);
    const nextCollections = { ...collections, [colName]: next };
    saveCollections(nextCollections);
    setCollections(nextCollections);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
      <h2 className="text-3xl font-extrabold">Collections</h2>
      {Object.keys(collections).length === 0 && (
        <p className="mt-4 text-gray-600">No collections saved yet. Bookmark recipes to create collections.</p>
      )}
      <div className="mt-6 space-y-6">
        {Object.entries(collections).map(([name, items]) => (
          <section key={name} className="rounded-2xl border-2 border-gray-200 p-4 glass-enhanced">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold">{name} ({items.length})</h3>
            </div>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map(r => (
                <div key={r.id} className="p-3 border rounded-lg bg-white/40">
                  <Link to={`/recipe/${r.id}`} className="font-medium text-brand-600">{r.name}</Link>
                  <div className="mt-2 flex items-center gap-2">
                    <button onClick={() => removeFromCollection(name, r.id)} className="text-sm text-red-600">Remove</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
