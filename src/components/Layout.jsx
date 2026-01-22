export default function Layout({ children, page, setPage }) {
  return (
    <div className="app">
      
      <header className="topbar">
        Merchant Ops Dashboard
      </header>

     
      <div className="body">
      
        <aside className="sidebar">
          <button
            className={page === "dashboard" ? "active" : ""}
            onClick={() => setPage("dashboard")}
          >
            📊 Dashboard
          </button>

          <button
            className={page === "merchants" ? "active" : ""}
            onClick={() => setPage("merchants")}
          >
            🧾 Merchants
          </button>
        </aside>

        <main className="content">
          {children}
        </main>
      </div>
    </div>
  );
}
