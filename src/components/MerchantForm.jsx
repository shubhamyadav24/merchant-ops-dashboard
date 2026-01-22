
import React, { useState } from "react";

export default function MerchantForm({ merchant = {}, onSubmit, onClose }) {
  const [name, setName] = useState(merchant.name || "");
  const [country, setCountry] = useState(merchant.country || "");
  const [monthlyVolume, setMonthlyVolume] = useState(merchant.monthlyVolume || "");
  const [chargebackRatio, setChargebackRatio] = useState(merchant.chargebackRatio || 0);
  const [status, setStatus] = useState(merchant.status || "inactive");
  const [riskLevel, setRiskLevel] = useState(merchant.riskLevel || "low");

  const [touched, setTouched] = useState({});


  const errors = {
    name: !name || name.length < 3 ? "Name must be at least 3 characters" : "",
    country: !country ? "Country is required" : "",
    monthlyVolume: monthlyVolume <= 0 ? "Monthly volume must be > 0" : "",
  };
  const isValid = !errors.name && !errors.country && !errors.monthlyVolume;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;

 
    if (status === "active" && riskLevel === "high") {
      const confirmed = window.confirm(
        "⚠ This merchant is HIGH RISK. Are you sure you want to activate?"
      );
      if (!confirmed) return;
    }

    
    if (status === "active" && chargebackRatio > 2) {
      alert(
        "⚠ Warning: This merchant's chargeback ratio is above 2%!"
      );
    }

    onSubmit({
      ...merchant,
      name,
      country,
      monthlyVolume: Number(monthlyVolume),
      chargebackRatio: Number(chargebackRatio),
      status,
      riskLevel,
    });

    onClose();
  };

  return (
    <div className="modal-overlay fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="modal bg-white p-6 rounded shadow-lg w-full max-w-md max-h-[85vh] overflow-y-auto">
        <h2 className="text-xl font-bold mb-4 text-center">
          {merchant.id ? "Edit" : "Add"} Merchant
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
         
          <div className="flex gap-3">
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">Name:</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                onBlur={() => setTouched({ ...touched, name: true })}
                className={`border p-2 w-full rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                  touched.name && errors.name ? "border-red-500" : "border-gray-300"
                }`}
              />
              {touched.name && errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
              )}
            </div>

            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">Country:</label>
              <input
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                onBlur={() => setTouched({ ...touched, country: true })}
                className={`border p-2 w-full rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                  touched.country && errors.country ? "border-red-500" : "border-gray-300"
                }`}
              />
              {touched.country && errors.country && (
                <p className="text-red-500 text-sm mt-1">{errors.country}</p>
              )}
            </div>
          </div>

        
          <div className="flex gap-3">
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">Monthly Volume:</label>
              <input
                type="number"
                value={monthlyVolume}
                onChange={(e) => setMonthlyVolume(e.target.value)}
                onBlur={() => setTouched({ ...touched, monthlyVolume: true })}
                className={`border p-2 w-full rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                  touched.monthlyVolume && errors.monthlyVolume ? "border-red-500" : "border-gray-300"
                }`}
              />
              {touched.monthlyVolume && errors.monthlyVolume && (
                <p className="text-red-500 text-sm mt-1">{errors.monthlyVolume}</p>
              )}
            </div>

            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">Chargeback Ratio (%):</label>
              <input
                type="number"
                value={chargebackRatio}
                onChange={(e) => setChargebackRatio(e.target.value)}
                className="border p-2 w-full rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>

          <div className="flex gap-3">
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">Status:</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="border p-2 w-full rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>

            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">Risk Level:</label>
              <select
                value={riskLevel}
                onChange={(e) => setRiskLevel(e.target.value)}
                className="border p-2 w-full rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

        
          <div className="flex justify-end gap-2 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!isValid}
              className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50 hover:bg-blue-600"
            >
              {merchant.id ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
