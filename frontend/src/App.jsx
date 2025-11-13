import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Purchases from "./pages/Purchases";
import Transfers from "./pages/Transfers";
import Assignments from "./pages/Assignments";
import Layout from "./layout/Layout";

export default function App() {
  // REMOVE LOGIN AND TOKEN COMPLETELY

  return (
    <BrowserRouter>
      <Layout role="Commander">
        <Routes>
          <Route path="/" element={<h1 className='text-white'>Dashboard Test</h1>} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/purchases" element={<Purchases />} />
          <Route path="/transfers" element={<Transfers />} />
          <Route path="/assignments" element={<Assignments />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
