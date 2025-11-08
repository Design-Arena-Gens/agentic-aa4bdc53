"use client";

import { useState } from 'react';
import { useAgent } from '@/lib/agent';

export default function AgentPanel() {
  const [input, setInput] = useState("");
  const [log, setLog] = useState<string[]>([]);
  const agent = useAgent();

  function handleEnter() {
    if (!input.trim()) return;
    const result = agent.run(input.trim());
    setLog(prev => ["> " + input.trim(), result, ...prev].slice(0, 30));
    setInput("");
  }

  return (
    <div className="border rounded p-4 space-y-3 bg-gray-50">
      <div className="font-medium">AI Command Agent</div>
      <input
        className="border rounded px-3 py-2 w-full"
        placeholder="e.g. add worker John rate 80 to contractor Alpha"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleEnter()}
      />
      <div className="text-xs text-gray-600">Examples: "add contractor Alpha", "add worker John rate 80 to Alpha", "present John on 2025-11-08", "pay 100 to John"</div>
      <button className="bg-black text-white px-3 py-2 rounded" onClick={handleEnter}>Run</button>
      <div className="text-sm max-h-64 overflow-auto space-y-1">
        {log.map((l, i) => (
          <div key={i} className={l.startsWith('>') ? 'text-gray-700' : 'text-green-700'}>{l}</div>
        ))}
      </div>
    </div>
  );
}
