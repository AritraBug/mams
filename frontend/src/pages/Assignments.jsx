import { useEffect, useState } from "react";

export default function Assignments() {
  const [list, setList] = useState([]);

  useEffect(() => {
    setList([
      { date: "2025-01-10", person: "Lt. Sharma", item: "Rifle", qty: 1, status: "Assigned" },
      { date: "2025-01-11", person: "Cdr. Ashok", item: "Ammo Box", qty: 3, status: "Expended" },
      { date: "2025-01-12", person: "Sgt. Verma", item: "Handgun", qty: 1, status: "Assigned" },
    ]);
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-[#c8b46a]">Assignments</h2>

      <div className="bg-[#2d2f31] p-6 rounded-xl border border-gray-700 shadow-xl">
        <table className="w-full">
          <thead className="text-gray-300 border-b border-gray-600">
            <tr>
              <th className="py-2">Date</th>
              <th>Personnel</th>
              <th>Equipment</th>
              <th>Qty</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {list.map((a, i) => (
              <tr key={i} className="border-b border-gray-700">
                <td className="py-3">{a.date}</td>
                <td>{a.person}</td>
                <td>{a.item}</td>
                <td>{a.qty}</td>
                <td>
                  <span className={`
                    px-3 py-1 rounded text-sm font-semibold text-white
                    ${a.status === "Assigned" ? "bg-green-700" : "bg-red-700"}
                  `}>
                    {a.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}
