import React, { useState } from "react";

import InvoiceHeader from "../components/invoice/InvoiceHeader";
import SearchSection from "../components/invoice/SearchSection";
import PreviousChallanPreview from "../components/invoice/PreviousChallanPreview";
import ConfirmationDialog from "../components/invoice/ConfirmationDialog";
import CustomerDetails from "../components/invoice/CustomerDetails";
import ChallanDetails from "../components/invoice/ChallanDetails";
import ProductTable from "../components/invoice/ProductTable";
import Summary from "../components/invoice/Summary";
import Notes from "../components/invoice/Notes";
import Attachments from "../components/invoice/Attachments";
import InvoiceFooter from "../components/invoice/InvoiceFooter";

import ViewChallanModal from "../components/shared/ViewChallanModal";
import { generateChallanPdf } from "../components/shared/pdfGenerator";

// Company info used when building the printable/PDF document.
// Move this to a config/env file once you have real company data.
const COMPANY = {
  name: "Your Company Name Pvt. Ltd.",
  address: "Company Address Line, City, State - PIN",
  phone: "",
  email: "",
  logoUrl: "",
};

export default function InvoicePage() {
  // ---- Top-level form state ----
  const [challan, setChallan] = useState({ challanNo: "", date: "", challanType: "DELIVERED", siteLocation: "" });
  const [customer, setCustomer] = useState({ name: "", contact: "", address: "" });
  const [items, setItems] = useState([{ cylinderName: "", type: "", capacity: "", qty: 1, unit: "Nos" }]);
  const [deposit, setDeposit] = useState("0.0");
  const [notes, setNotes] = useState("");
  const [attachments, setAttachments] = useState([]);
  const [saving, setSaving] = useState(false);

  // ---- Search / previous challan flow ----
  const [searching, setSearching] = useState(false);
  const [previousChallan, setPreviousChallan] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [viewingChallan, setViewingChallan] = useState(null);

  const totalQuantity = items.reduce((sum, it) => sum + (Number(it.qty) || 0), 0);

  // Replace with a real API call
  const handleFetchChallan = async ({ challanNumber, customerQuery }) => {
    setSearching(true);
    try {
      // const res = await fetch(`/api/challans?number=${challanNumber}&customer=${customerQuery}`);
      // const data = await res.json();
      const data = {
        challanNo: challanNumber || "16",
        date: "2026-08-05",
        challanType: "DELIVERED",
        siteLocation: "Pune",
        deliveryDetails: "-",
        transport: { name: "-", vehicleNo: "-", driverName: "-", driverContact: "-" },
        customer: { name: customerQuery || "Vishal Sable", address: "Dhayari", contact: "9075505434" },
        items: [{ cylinderName: "A1", type: "1", capacity: "-", qty: 2, unit: "Nos" }],
        totalQuantity: 2,
        deposit: "0.0",
        narration: "",
      };
      setPreviousChallan(data);
    } finally {
      setSearching(false);
    }
  };

  const handleSelectPreviousChallan = () => setConfirmOpen(true);

  const handleConfirmLoad = (options) => {
    if (options.loadCustomer) setCustomer(previousChallan.customer);
    if (options.loadProducts) setItems(previousChallan.items);
    if (options.loadNotes) setNotes(previousChallan.narration || "");
    // attachments loading would go here if previousChallan carried files
    setConfirmOpen(false);
  };

  const buildChallanData = () => ({
    company: COMPANY,
    ...challan,
    transport: { name: "-", vehicleNo: "-", driverName: "-", driverContact: "-" },
    customer,
    items,
    totalQuantity,
    deposit,
    narration: notes,
    terms: "Standard terms and conditions apply as per company policy.",
  });

  const handleGeneratePdf = async () => {
    await generateChallanPdf("challan-print-area", `Challan-${challan.challanNo || "draft"}.pdf`);
  };

  const handleSave = () => {
    setSaving(true);
    // TODO: call save API with buildChallanData()
    setTimeout(() => setSaving(false), 800);
  };

  const handleSaveDraft = () => {
    // TODO: call draft-save API
  };

  const handleCancel = () => {
    // TODO: navigate away / reset form
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <InvoiceHeader
        title={challan.challanNo ? `Challan #${challan.challanNo}` : "New Challan"}
        onSave={handleSave}
        onSaveDraft={handleSaveDraft}
        onCancel={handleCancel}
        saving={saving}
      />

      <SearchSection onFetch={handleFetchChallan} loading={searching} />

      <PreviousChallanPreview
        challan={previousChallan}
        onViewDetails={setViewingChallan}
        onSelect={handleSelectPreviousChallan}
      />

      <ConfirmationDialog
        open={confirmOpen}
        onContinue={handleConfirmLoad}
        onCancel={() => setConfirmOpen(false)}
      />

      <CustomerDetails customer={customer} onChange={setCustomer} />

      <ChallanDetails challan={challan} onChange={setChallan} />

      <ProductTable items={items} onChange={setItems} />

      <Summary totalQuantity={totalQuantity} deposit={deposit} onChange={setDeposit} />

      <Notes notes={notes} onChange={setNotes} />

      <Attachments files={attachments} onChange={setAttachments} />

      <InvoiceFooter onSave={handleSave} onSaveDraft={handleSaveDraft} onCancel={handleCancel} saving={saving} />

      {/* View Details modal — also doubles as the PDF source for the CURRENT
          form (not just the fetched previous challan). Pass buildChallanData()
          if you want a "Preview current challan" button elsewhere in the UI. */}
      <ViewChallanModal
        data={viewingChallan}
        onClose={() => setViewingChallan(null)}
        onGeneratePdf={handleGeneratePdf}
      />
    </div>
  );
}
