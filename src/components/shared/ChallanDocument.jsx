import React from "react";

/**
 * ChallanDocument
 * Matches a standard Delivery Challan layout (transport, customer, item table,
 * deposit/terms, signature). Pass real data via props — this component has
 * no hardcoded company info.
 *
 * Used in two places:
 *  1. Inside ViewChallanModal — for on-screen preview
 *  2. As the element captured by html2canvas for PDF generation (Option A)
 *
 * Usage:
 *  <ChallanDocument id="challan-print-area" data={challanData} />
 */
export default function ChallanDocument({ id, data }) {
  const {
    company = {},
    challanNo,
    date,
    challanType,
    siteLocation,
    deliveryDetails,
    transport = {},
    customer = {},
    items = [],
    totalQuantity,
    deposit,
    narration,
    terms,
  } = data;

  return (
    <div
      id={id}
      className="bg-white text-sm text-gray-900 border border-gray-800 max-w-3xl mx-auto"
    >
      {/* ---- Header: Company + Challan type badge ---- */}
      <div className="grid grid-cols-1 sm:grid-cols-[auto_1fr_auto] border-b border-gray-800">
        {company.logoUrl && (
          <div className="p-3 flex items-center justify-center border-b sm:border-b-0 sm:border-r border-gray-800">
            <img src={company.logoUrl} alt="logo" className="w-16 h-16 object-contain" />
          </div>
        )}
        <div className="p-3 border-b sm:border-b-0 sm:border-r border-gray-800">
          <h1 className="font-bold text-base uppercase">{company.name}</h1>
          <p className="text-xs leading-snug">{company.address}</p>
          {company.phone && <p className="text-xs">Ph No: {company.phone}</p>}
          {company.email && <p className="text-xs">e-mail: {company.email}</p>}
        </div>
        <div className="p-3 text-xs font-semibold flex flex-col items-start sm:items-end justify-center gap-1">
          <span>ORIGINAL FOR RECIPIENT</span>
          <span className="text-sm">DELIVERY CHALLAN</span>
          {challanType && <span>({challanType})</span>}
        </div>
      </div>

      {/* ---- Transport / Challan meta / Customer ---- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 border-b border-gray-800">
        <div className="p-3 border-b sm:border-b-0 sm:border-r border-gray-800">
          <h2 className="font-semibold mb-1">Transport Detail:</h2>
          <p>Transport : {transport.name || "-"}</p>
          <p>Vehicle No : {transport.vehicleNo || "-"}</p>
          <p>Driver Name : {transport.driverName || "-"}</p>
          <p>Driver Contact : {transport.driverContact || "-"}</p>

          <h2 className="font-semibold mt-3 mb-1">Customer Details:</h2>
          <p>Name : {customer.name}</p>
          <p>Address : {customer.address}</p>
          <p>Contact : {customer.contact}</p>
        </div>
        <div className="p-3 flex flex-col gap-2">
          <p><span className="font-semibold">Challan No :</span> {challanNo} &nbsp; <span className="font-semibold">Date :</span> {date}</p>
          <p><span className="font-semibold">Challan Type :</span> {challanType}</p>
          <p><span className="font-semibold">Site Location :</span> {siteLocation || "-"}</p>
          <p><span className="font-semibold">Delivery Details :</span> {deliveryDetails || "-"}</p>
        </div>
      </div>

      {/* ---- Item Table ---- */}
      <div className="overflow-x-auto border-b border-gray-800">
        <table className="w-full text-xs sm:text-sm min-w-[500px]">
          <thead>
            <tr className="border-b border-gray-800 bg-gray-50">
              <th className="p-2 text-left border-r border-gray-300">#</th>
              <th className="p-2 text-left border-r border-gray-300">Cylinder Name</th>
              <th className="p-2 text-left border-r border-gray-300">Type</th>
              <th className="p-2 text-left border-r border-gray-300">Capacity</th>
              <th className="p-2 text-right border-r border-gray-300">Delivered Qty</th>
              <th className="p-2 text-left">Unit</th>
            </tr>
          </thead>
          <tbody>
            {items.map((it, i) => (
              <tr key={i} className="border-b border-gray-200">
                <td className="p-2 border-r border-gray-200">{i + 1}</td>
                <td className="p-2 border-r border-gray-200">{it.cylinderName}</td>
                <td className="p-2 border-r border-gray-200">{it.type || "-"}</td>
                <td className="p-2 border-r border-gray-200">{it.capacity || "-"}</td>
                <td className="p-2 text-right border-r border-gray-200">{it.qty}</td>
                <td className="p-2">{it.unit}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={4} className="p-2 text-right font-semibold border-r border-gray-300">
                Total Quantity
              </td>
              <td className="p-2 text-right font-semibold border-r border-gray-300">{totalQuantity}</td>
              <td></td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* ---- Deposit / Terms / Signature ---- */}
      <div className="grid grid-cols-1 sm:grid-cols-2">
        <div className="p-3 border-b sm:border-b-0 sm:border-r border-gray-800">
          <p><span className="font-semibold">Deposit:</span> {deposit ?? "0.0"}</p>
          <p><span className="font-semibold">Narration:</span> {narration || ""}</p>

          {terms && (
            <>
              <h3 className="font-semibold mt-3 mb-1">TERMS & CONDITIONS:</h3>
              <p className="text-xs leading-snug">{terms}</p>
            </>
          )}
        </div>
        <div className="p-3 flex flex-col justify-between">
          <div>
            <p className="font-semibold mb-6">Customer Signature</p>
            <p>Name: {customer.name}</p>
            <p>Contact: {customer.contact}</p>
          </div>
          <div className="mt-6 text-right">
            <p className="font-semibold">For {company.name}</p>
            <p className="text-xs">Authorised Signatory</p>
          </div>
        </div>
      </div>
    </div>
  );
}
