import { useEffect, useState } from "react";

export default function Transfers() {
  const [list, setList] = useState([]);

  useEffect(() => {
    setList([
      { date: "2025-01-04", from: "Base Alpha", to: "Base Bravo", item: "Pistol", qty: 5 },
      { date: "2025-01-08", from: "Base Charlie", to: "Base Alpha", item: "Ammo Box", qty: 30 },
      { date: "2025-01-20", from: "Base Alpha", to: "Base Delta", item: "Grenades", qty: 15 },
    ]);
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-[#c8b46a]">Transfers</h2>

      <div className="bg-[#2d2f31] p-6 rounded-xl border border-gray-700 shadow-xl">
        <table className="w-full text-left">
          <thead className="text-gray-300 border-b border-gray-600">
            <tr>
              <th className="py-2">Date</th>
              <th>From</th>
              <th>To</th>
              <th>Equipment</th>
              <th>Qty</th>
            </tr>
          </thead>
          <tbody>
            {list.map((t, i) => (
              <tr key={i} className="border-b border-gray-700">
                <td className="py-3">{t.date}</td>
                <td>{t.from}</td>
                <td>{t.to}</td>
                <td>{t.item}</td>
                <td>{t.qty}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}
