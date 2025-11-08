"use client";

import { useState } from 'react';
import { useStore } from '@/lib/store';

export default function WorkerForm({ contractorId }: { contractorId: string }) {
  const [name, setName] = useState("");
  const [rate, setRate] = useState<number>(0);
  const addWorker = useStore(s => s.addWorker);

  return (
    <form
      className="flex gap-2 items-end"
      onSubmit={(e) => {
        e.preventDefault();
        if (!name.trim() || rate <= 0) return;
        addWorker(contractorId, { name: name.trim(), dayRate: rate });
        setName("");
        setRate(0);
      }}
    >
      <div className="flex flex-col">
        <label className="text-sm text-gray-600">Worker name</label>
        <input
          className="border rounded px-3 py-2"
          placeholder="e.g. John"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="flex flex-col">
        <label className="text-sm text-gray-600">Day rate</label>
        <input
          type="number"
          className="border rounded px-3 py-2 w-32"
          placeholder="e.g. 50"
          value={Number.isNaN(rate) ? "" : rate}
          onChange={(e) => setRate(parseFloat(e.target.value))}
        />
      </div>
      <button className="bg-green-600 text-white px-4 py-2 rounded">Add worker</button>
    </form>
  );
}
