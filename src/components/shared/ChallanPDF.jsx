import React from "react";
import { Document, Page, Text, View, StyleSheet, Image, PDFDownloadLink } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: { padding: 24, fontSize: 9, fontFamily: "Helvetica" },
  headerRow: { flexDirection: "row", borderWidth: 1, borderColor: "#222" },
  logoBox: { width: 70, padding: 6, borderRightWidth: 1, borderColor: "#222", alignItems: "center", justifyContent: "center" },
  companyBox: { flex: 1, padding: 6, borderRightWidth: 1, borderColor: "#222" },
  badgeBox: { width: 140, padding: 6, alignItems: "flex-end", justifyContent: "center" },
  companyName: { fontSize: 12, fontWeight: 700, textTransform: "uppercase", marginBottom: 2 },
  small: { fontSize: 8, lineHeight: 1.3 },
  bold: { fontWeight: 700 },
  twoCol: { flexDirection: "row", borderLeftWidth: 1, borderRightWidth: 1, borderBottomWidth: 1, borderColor: "#222" },
  col: { flex: 1, padding: 6 },
  colBorderRight: { borderRightWidth: 1, borderColor: "#222" },
  sectionTitle: { fontSize: 9, fontWeight: 700, marginBottom: 3, marginTop: 6 },
  table: { borderLeftWidth: 1, borderRightWidth: 1, borderBottomWidth: 1, borderColor: "#222" },
  tableHeaderRow: { flexDirection: "row", backgroundColor: "#f2f2f2", borderBottomWidth: 1, borderColor: "#222" },
  tableRow: { flexDirection: "row", borderBottomWidth: 1, borderColor: "#ddd" },
  th: { padding: 4, fontWeight: 700, borderRightWidth: 1, borderColor: "#ccc" },
  td: { padding: 4, borderRightWidth: 1, borderColor: "#eee" },
  cSr: { width: 24 },
  cName: { flex: 2 },
  cType: { flex: 1 },
  cCap: { flex: 1 },
  cQty: { width: 60, textAlign: "right" },
  cUnit: { width: 50 },
  footerRow: { flexDirection: "row", borderLeftWidth: 1, borderRightWidth: 1, borderBottomWidth: 1, borderColor: "#222" },
  footerCol: { flex: 1, padding: 6 },
});

export default function ChallanPDF({ data }) {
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
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.headerRow}>
          {company.logoUrl && (
            <View style={styles.logoBox}>
              <Image src={company.logoUrl} style={{ width: 40, height: 40 }} />
            </View>
          )}
          <View style={styles.companyBox}>
            <Text style={styles.companyName}>{company.name}</Text>
            <Text style={styles.small}>{company.address}</Text>
            {company.phone && <Text style={styles.small}>Ph No: {company.phone}</Text>}
            {company.email && <Text style={styles.small}>e-mail: {company.email}</Text>}
          </View>
          <View style={styles.badgeBox}>
            <Text style={[styles.small, styles.bold]}>ORIGINAL FOR RECIPIENT</Text>
            <Text style={[styles.bold, { fontSize: 10 }]}>DELIVERY CHALLAN</Text>
            {challanType && <Text style={styles.small}>({challanType})</Text>}
          </View>
        </View>

        {/* Transport / Customer / Meta */}
        <View style={styles.twoCol}>
          <View style={[styles.col, styles.colBorderRight]}>
            <Text style={styles.sectionTitle}>Transport Detail:</Text>
            <Text>Transport : {transport.name || "-"}</Text>
            <Text>Vehicle No : {transport.vehicleNo || "-"}</Text>
            <Text>Driver Name : {transport.driverName || "-"}</Text>
            <Text>Driver Contact : {transport.driverContact || "-"}</Text>

            <Text style={styles.sectionTitle}>Customer Details:</Text>
            <Text>Name : {customer.name}</Text>
            <Text>Address : {customer.address}</Text>
            <Text>Contact : {customer.contact}</Text>
          </View>
          <View style={styles.col}>
            <Text><Text style={styles.bold}>Challan No :</Text> {challanNo}   <Text style={styles.bold}>Date :</Text> {date}</Text>
            <Text style={{ marginTop: 3 }}><Text style={styles.bold}>Challan Type :</Text> {challanType}</Text>
            <Text style={{ marginTop: 3 }}><Text style={styles.bold}>Site Location :</Text> {siteLocation || "-"}</Text>
            <Text style={{ marginTop: 3 }}><Text style={styles.bold}>Delivery Details :</Text> {deliveryDetails || "-"}</Text>
          </View>
        </View>

        {/* Item table */}
        <View style={styles.table}>
          <View style={styles.tableHeaderRow}>
            <Text style={[styles.th, styles.cSr]}>#</Text>
            <Text style={[styles.th, styles.cName]}>Cylinder Name</Text>
            <Text style={[styles.th, styles.cType]}>Type</Text>
            <Text style={[styles.th, styles.cCap]}>Capacity</Text>
            <Text style={[styles.th, styles.cQty]}>Delivered Qty</Text>
            <Text style={[styles.th, styles.cUnit, { borderRightWidth: 0 }]}>Unit</Text>
          </View>
          {items.map((it, i) => (
            <View style={styles.tableRow} key={i}>
              <Text style={[styles.td, styles.cSr]}>{i + 1}</Text>
              <Text style={[styles.td, styles.cName]}>{it.cylinderName}</Text>
              <Text style={[styles.td, styles.cType]}>{it.type || "-"}</Text>
              <Text style={[styles.td, styles.cCap]}>{it.capacity || "-"}</Text>
              <Text style={[styles.td, styles.cQty]}>{it.qty}</Text>
              <Text style={[styles.td, styles.cUnit, { borderRightWidth: 0 }]}>{it.unit}</Text>
            </View>
          ))}
          <View style={styles.tableRow}>
            <Text style={[styles.td, { flex: 4, textAlign: "right", fontWeight: 700 }]}>Total Quantity</Text>
            <Text style={[styles.td, styles.cQty, { fontWeight: 700 }]}>{totalQuantity}</Text>
            <Text style={[styles.td, styles.cUnit, { borderRightWidth: 0 }]}></Text>
          </View>
        </View>

        {/* Deposit / Terms / Signature */}
        <View style={styles.footerRow}>
          <View style={[styles.footerCol, styles.colBorderRight]}>
            <Text><Text style={styles.bold}>Deposit:</Text> {deposit ?? "0.0"}</Text>
            <Text><Text style={styles.bold}>Narration:</Text> {narration || ""}</Text>
            {terms && (
              <>
                <Text style={styles.sectionTitle}>TERMS & CONDITIONS:</Text>
                <Text style={styles.small}>{terms}</Text>
              </>
            )}
          </View>
          <View style={styles.footerCol}>
            <Text style={[styles.bold, { marginBottom: 24 }]}>Customer Signature</Text>
            <Text>Name: {customer.name}</Text>
            <Text>Contact: {customer.contact}</Text>
            <Text style={[styles.bold, { marginTop: 24, textAlign: "right" }]}>For {company.name}</Text>
            <Text style={[styles.small, { textAlign: "right" }]}>Authorised Signatory</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
}

/**
 * Ready-to-use download button.
 * <ChallanPDFDownloadButton data={challanData} fileName="Challan-16.pdf" />
 */
export function ChallanPDFDownloadButton({ data, fileName = "challan.pdf" }) {
  return (
    <PDFDownloadLink document={<ChallanPDF data={data} />} fileName={fileName}>
      {({ loading }) => (
        <button className="px-3 py-1.5 text-xs sm:text-sm bg-blue-600 text-white rounded">
          {loading ? "Preparing PDF..." : "Download PDF"}
        </button>
      )}
    </PDFDownloadLink>
  );
}
