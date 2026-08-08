import React from "react";

/**
 * CustomerDetails
 * Controlled form — parent (InvoicePage) owns the state so it can be
 * pre-filled from a previous challan via the Confirmation Dialog.
 */
export default function CustomerDetails({ customer, onChange }) {
  const set = (field) => (e) => onChange({ ...customer, [field]: e.target.value });

  return (
    <div className="bg-white border rounded-lg p-4 m-4">
      <h2 className="font-semibold text-gray-800 mb-3">Customer Details</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <input
          value={customer.name || ""}
          onChange={set("name")}
          placeholder="Customer Name"
          className="border rounded px-3 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          value={customer.contact || ""}
          onChange={set("contact")}
          placeholder="Contact Number"
          className="border rounded px-3 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          value={customer.address || ""}
          onChange={set("address")}
          placeholder="Address"
          className="border rounded px-3 py-2 text-sm w-full sm:col-span-2 lg:col-span-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
  );
}
