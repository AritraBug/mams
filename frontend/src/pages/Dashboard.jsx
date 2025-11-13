import { useEffect, useState } from "react";

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    setData({
      opening: 200,
      closing: 170,
      net: -30,
      expended: 10,
      movements: [
        { date: "2025-01-05", type: "Purchase", item: "Rifle", qty: 20, base: "Base Alpha" },
        { date: "2025-01-06", type: "Transfer Out", item: "Pistol", qty: 5, base: "Base Bravo" },
        { date: "2025-01-07", type: "Transfer In", item: "Ammo Box", qty: 50, base: "Base Alpha" },
      ]
    });
  }, []);

  if (!data) return <p className="text-gray-400 text-xl">Loading dashboard...</p>;

  return (
    <div className="space-y-10">

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          ["Opening Balance", data.opening, "bg-green-700"],
          ["Closing Balance", data.closing, "bg-blue-700"],
          ["Net Movement", data.net, "bg-yellow-700"],
          ["Expended", data.expended, "bg-red-700"],
        ].map(([title, value, color], i) => (
          <div
            key={i}
            className={`${color} p-6 rounded-xl shadow-xl text-white`}
          >
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="text-4xl font-bold mt-4">{value}</p>
          </div>
        ))}
      </div>

      {/* Movement Table */}
      <div className="bg-[#2d2f31] rounded-xl p-6 border border-gray-700 shadow-xl">
        <h3 className="text-xl font-bold text-[#c8b46a] mb-6">Recent Movements</h3>

        <table className="w-full text-left">
          <thead className="text-gray-300 border-b border-gray-600">
            <tr>
              <th className="py-2">Date</th>
              <th>Type</th>
              <th>Equipment</th>
              <th>Qty</th>
              <th>Base</th>
            </tr>
          </thead>
          <tbody>
            {data.movements.map((m, i) => (
              <tr key={i} className="border-b border-gray-700">
                <td className="py-3">{m.date}</td>
                <td>
                  <span className={`
                    px-3 py-1 rounded text-sm font-semibold text-white
                    ${m.type === "Purchase" && "bg-green-700"}
                    ${m.type === "Transfer Out" && "bg-red-700"}
                    ${m.type === "Transfer In" && "bg-blue-700"}
                  `}>
                    {m.type}
                  </span>
                </td>
                <td>{m.item}</td>
                <td>{m.qty}</td>
                <td>{m.base}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}
