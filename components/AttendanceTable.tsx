"use client";

import { format, parseISO } from 'date-fns';
import { useMemo, useState } from 'react';
import { useStore } from '@/lib/store';

export default function AttendanceTable({ contractorId }: { contractorId: string }) {
  const { contractors, markPresence, recordPayment } = useStore();
  const contractor = contractors.find(c => c.id === contractorId);
  const [date, setDate] = useState<string>(new Date().toISOString().slice(0,10));
  const [payment, setPayment] = useState<Record<string, number>>({});

  const rows = useMemo(() => contractor?.workers ?? [], [contractor]);

  if (!contractor) return null;

  const totalWages = rows.reduce((acc, w) => acc + w.presentDates.length * w.dayRate, 0);
  const totalPaid = rows.reduce((acc, w) => acc + w.payments.reduce((p, r) => p + r.amount, 0), 0);

  return (
    <div className="mt-4">
      <div className="flex items-center justify-between mb-2">
        <div className="text-sm text-gray-600">Date</div>
        <input type="date" className="border rounded px-2 py-1" value={date} onChange={e => setDate(e.target.value)} />
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full border text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-2 border">Worker</th>
              <th className="p-2 border">Rate</th>
              <th className="p-2 border">Present days</th>
              <th className="p-2 border">Wages</th>
              <th className="p-2 border">Paid</th>
              <th className="p-2 border">Balance</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(w => {
              const wages = w.presentDates.length * w.dayRate;
              const paid = w.payments.reduce((a, r) => a + r.amount, 0);
              const balance = wages - paid;
              return (
                <tr key={w.id}>
                  <td className="p-2 border">{w.name}</td>
                  <td className="p-2 border">{w.dayRate.toFixed(2)}</td>
                  <td className="p-2 border">{w.presentDates.map(d => format(parseISO(d), 'dd MMM')).join(', ')}</td>
                  <td className="p-2 border">{wages.toFixed(2)}</td>
                  <td className="p-2 border">{paid.toFixed(2)}</td>
                  <td className={`p-2 border ${balance > 0 ? 'text-red-600' : 'text-green-700'}`}>{balance.toFixed(2)}</td>
                  <td className="p-2 border">
                    <div className="flex gap-2 items-center">
                      <button className="px-2 py-1 rounded bg-blue-600 text-white" onClick={() => markPresence(contractor.id, w.id, date, true)}>Mark present</button>
                      <button className="px-2 py-1 rounded bg-gray-200" onClick={() => markPresence(contractor.id, w.id, date, false)}>Undo present</button>
                      <input
                        type="number"
                        placeholder="Pay amount"
                        className="border rounded px-2 py-1 w-28"
                        value={payment[w.id] ?? ''}
                        onChange={(e) => setPayment({ ...payment, [w.id]: parseFloat(e.target.value) })}
                      />
                      <button
                        className="px-2 py-1 rounded bg-green-600 text-white"
                        onClick={() => {
                          const amt = payment[w.id];
                          if (!amt || isNaN(amt) || amt <= 0) return;
                          recordPayment(contractor.id, w.id, amt, date);
                          setPayment({ ...payment, [w.id]: 0 });
                        }}
                      >Pay</button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="bg-gray-50 font-medium">
              <td className="p-2 border" colSpan={3}>Totals</td>
              <td className="p-2 border">{totalWages.toFixed(2)}</td>
              <td className="p-2 border">{totalPaid.toFixed(2)}</td>
              <td className="p-2 border" colSpan={2}>{(totalWages - totalPaid).toFixed(2)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
