"use client";

import { useEffect, useMemo, useState } from 'react';
import ContractorForm from '@/components/ContractorForm';
import WorkerForm from '@/components/WorkerForm';
import AttendanceTable from '@/components/AttendanceTable';
import AgentPanel from '@/components/AgentPanel';
import { useStore } from '@/lib/store';

export default function Page() {
  const { contractors, load, clearAll } = useStore();
  const [selected, setSelected] = useState<string | null>(null);

  // persistence
  useEffect(() => {
    const saved = localStorage.getItem('contractor-agent:data');
    if (saved) {
      try { load(JSON.parse(saved)); } catch {}
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    localStorage.setItem('contractor-agent:data', JSON.stringify(contractors));
  }, [contractors]);

  useEffect(() => {
    if (!selected && contractors[0]) setSelected(contractors[0].id);
  }, [contractors, selected]);

  const current = useMemo(() => contractors.find(c => c.id === selected) ?? null, [contractors, selected]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <ContractorForm />
        <div className="flex items-center gap-2">
          <button className="text-sm border px-3 py-2 rounded" onClick={() => {
            if (confirm('Clear all data?')) clearAll();
          }}>Clear all</button>
        </div>
      </div>

      {contractors.length > 0 && (
        <div className="flex items-center gap-3">
          <label className="text-sm text-gray-600">Contractor</label>
          <select className="border rounded px-3 py-2" value={selected ?? ''} onChange={e => setSelected(e.target.value)}>
            {contractors.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
      )}

      {current && (
        <div className="space-y-4">
          <WorkerForm contractorId={current.id} />
          <AttendanceTable contractorId={current.id} />
        </div>
      )}

      <AgentPanel />

      <div className="text-xs text-gray-500">
        Data is stored locally in your browser. Use the agent to quickly add workers, mark presence, and record payments.
      </div>
    </div>
  );
}
