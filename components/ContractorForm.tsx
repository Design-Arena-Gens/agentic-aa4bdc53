"use client";

import { useState } from 'react';
import { useStore } from '@/lib/store';

export default function ContractorForm() {
  const [name, setName] = useState("");
  const addContractor = useStore(s => s.addContractor);

  return (
    <form
      className="flex gap-2 items-end"
      onSubmit={(e) => {
        e.preventDefault();
        if (!name.trim()) return;
        addContractor(name.trim());
        setName("");
      }}
    >
      <div className="flex flex-col">
        <label className="text-sm text-gray-600">Contractor name</label>
        <input
          className="border rounded px-3 py-2"
          placeholder="e.g. Alpha Plumbing"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <button className="bg-blue-600 text-white px-4 py-2 rounded">Add</button>
    </form>
  );
}
