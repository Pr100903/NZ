function generatePDF(data) {
  const jspdfLib = window.jspdf

  if (!jspdfLib || !jspdfLib.jsPDF) {
    throw new Error("jsPDF library did not load.")
  }

  const { jsPDF } = jspdfLib
  const doc = new jsPDF()

  doc.setFontSize(18)
  doc.text("NZ Essentials - Application Form", 20, 20)

  doc.setFontSize(12)
  let y = 35

  const fields = [
    { label: "Name of Authorised Person:", value: data.authPerson || "-" },
    { label: "Job Title:", value: data.jobTitle || "-" },
    { label: "Registered Name of the Entity:", value: data.registeredName || "-" },
    { label: "Trading Name:", value: data.tradingName || "-" },
    { label: "Main Contact Name:", value: data.contactName || "-" },
    { label: "Phone Number:", value: data.phone || "-" },
    { label: "Email Address:", value: data.email || "-" }
  ]

  fields.forEach(field => {
    doc.text(`${field.label} ${field.value}`, 20, y)
    y += 8
  })

  const dataUri = doc.output("datauristring")

  return {
    fileName: "application-form.pdf",
    dataUri,
    base64: dataUri.includes(",") ? dataUri.split(",")[1] : ""
  }
}