import { useEffect, useState } from "react";

export default function Purchases() {
  const [list, setList] = useState([]);

  useEffect(() => {
    setList([
      { date: "2025-01-05", item: "Rifle", qty: 20, base: "Base Alpha" },
      { date: "2025-01-15", item: "Ammo Box", qty: 100, base: "Base Bravo" },
      { date: "2025-01-22", item: "Night Vision Goggles", qty: 12, base: "Base Charlie" },
    ]);
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-[#c8b46a]">Purchases</h2>

      <div className="bg-[#2d2f31] p-6 rounded-xl border border-gray-700 shadow-xl">
        <table className="w-full text-left">
          <thead className="text-gray-300 border-b border-gray-600">
            <tr>
              <th className="py-2">Date</th>
              <th>Equipment</th>
              <th>Qty</th>
              <th>Base</th>
            </tr>
          </thead>
          <tbody>
            {list.map((p, i) => (
              <tr key={i} className="border-b border-gray-700">
                <td className="py-3">{p.date}</td>
                <td>{p.item}</td>
                <td>{p.qty}</td>
                <td>{p.base}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}
