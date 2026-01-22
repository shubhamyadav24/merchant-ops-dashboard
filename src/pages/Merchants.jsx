import { useState } from "react";
import MerchantTable from "../components/MerchantTable";
import MerchantForm from "../components/MerchantForm";

export const merchantsData = [
  {
    id: 1,
    name: "Amazon",
    country: "India",
    monthlyVolume: 120000,
    chargebackRatio: 1.2,
    status: "active",
    riskLevel: "low",
  },
  {
    id: 2,
    name: "Flipkart",
    country: "India",
    monthlyVolume: 80000,
    chargebackRatio: 0.8,
    status: "active",
    riskLevel: "medium",
  },
  {
    id: 3,
    name: "eBay",
    country: "USA",
    monthlyVolume: 95000,
    chargebackRatio: 1.5,
    status: "inactive",
    riskLevel: "high",
  }
];

export default function MerchantPage() {
  const [merchants, setMerchants] = useState(merchantsData);

  const [showForm, setShowForm] = useState(false);
  const [editingMerchant, setEditingMerchant] = useState(null);


  const handleAdd = () => {
    setEditingMerchant(null); // empty form
    setShowForm(true);
  };

  const handleEdit = (merchant) => {
    setEditingMerchant(merchant);
    setShowForm(true);
  };


  const handleSave = (data) => {
    if (editingMerchant) {
      setMerchants((prev) =>
        prev.map((m) => (m.id === editingMerchant.id ? { ...m, ...data } : m))
      );
    } else {
      setMerchants((prev) => [...prev, { ...data, id: Date.now() }]);
    }
    setShowForm(false);
  };

  return (
    <div className="p-4">
      <MerchantTable
        merchants={merchants}   
        onAdd={handleAdd}        
        onEdit={handleEdit}      
      />

      {showForm && (
        <MerchantForm
          merchant={editingMerchant || {}}
          onSubmit={handleSave}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}
