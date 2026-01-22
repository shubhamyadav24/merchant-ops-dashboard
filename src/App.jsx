import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import Merchants from "./pages/Merchants";
import Layout from "./components/Layout";
import { merchantsData } from "./pages/Merchants";

function App() {
  const [page, setPage] = useState("dashboard");
  const [merchants, setMerchants] = useState(merchantsData);

  return (
    <Layout page={page} setPage={setPage}>
      {page === "dashboard" && <Dashboard merchants={merchants} />}
      {page === "merchants" && (
        <Merchants merchants={merchants} setMerchants={setMerchants} />
      )}
    </Layout>
  );
}

export default App;
