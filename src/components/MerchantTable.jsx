import { useState } from "react";

export default function MerchantTable({
  merchants = [], 
  onAdd,
  onEdit,
}) {
  const [search, setSearch] = useState("");
  const [selectedMerchant, setSelectedMerchant] = useState(null);

  const filteredMerchants = merchants.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleRowClick = (merchant) => {
    setSelectedMerchant(merchant);
  };

  return (
    <div className="merchant-table-container">
      <div
        className="top-bar"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1rem",
        }}
      >
        <input
          type="text"
          placeholder="🔍 Search merchant by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "0.5rem", flexGrow: 1, marginRight: "1rem" }}
        />

        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button
            type="button"
            className="btn-primary"
            onClick={() => onAdd && onAdd()} 
          >
            Add
          </button>

          <button
            type="button"
            className="btn-secondary"
            disabled={!selectedMerchant}
            onClick={() => onEdit && onEdit(selectedMerchant)} 
          >
            Edit
          </button>
        </div>
      </div>

      {filteredMerchants.length === 0 ? (
        <p>No merchants found</p>
      ) : (
        <table className="min-w-full border">
          <thead>
            <tr>
              <th>Name</th>
              <th>Country</th>
              <th>Status</th>
              <th>Volume</th>
              <th>Chargeback %</th>
              <th>Risk</th>
            </tr>
          </thead>
          <tbody>
            {filteredMerchants.map((m) => (
              <tr
                key={m.id}
                onClick={() => handleRowClick(m)}
                className={selectedMerchant?.id === m.id ? "selected-row" : ""}
                style={{ cursor: "pointer" }}
              >
                <td>{m.name}</td>
                <td>{m.country}</td>
                <td>{m.status}</td>
                <td>{m.monthlyVolume}</td>
                <td>{m.chargebackRatio}</td>
                <td>{m.riskLevel}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
