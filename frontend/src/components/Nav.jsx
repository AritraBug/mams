import { Link } from "react-router-dom";

export default function Nav() {
  return (
    <nav className="bg-gray-900 text-white px-6 py-3 flex justify-between shadow">
      <h1 className="font-bold text-xl">Military Asset System</h1>
      <div className="space-x-4">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/purchases">Purchases</Link>
        <Link to="/transfers">Transfers</Link>
        <Link to="/assignments">Assignments</Link>
      </div>
    </nav>
  );
}
