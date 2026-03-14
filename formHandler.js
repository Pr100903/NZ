// Startup diagnostics
window.addEventListener("load", function() {
  const errors = []
  
  if (!form) errors.push("❌ Form element not found")
  if (!submitButton) errors.push("❌ Submit button not found")
  if (!statusMessage) errors.push("❌ Status message element not found")
  if (typeof generatePDF === "undefined") errors.push("❌ generatePDF function not loaded")
  if (typeof sendEmail === "undefined") errors.push("❌ sendEmail function not loaded")
  if (typeof emailjs === "undefined") errors.push("⚠️ EmailJS library not loaded yet (may load async)")
  if (typeof window.jspdf === "undefined") errors.push("⚠️ jsPDF library not loaded yet (may load async)")
  if (typeof CONFIG === "undefined") errors.push("❌ CONFIG object not loaded from config.js")
  
  if (errors.length > 0) {
    if (statusMessage) {
      statusMessage.textContent = "Setup Issues:\n" + errors.join("\n")
      statusMessage.style.color = "red"
    }
    console.error("Form setup issues:", errors)
  } else {
    console.log("✓ All form dependencies loaded successfully")
  }
})

const form = document.getElementById("applicationForm")
const submitButton = document.getElementById("submitBtn")
const statusMessage = document.getElementById("statusMessage")

// Debug: Check if form is found
if (!form) {
  console.error("Form not found!")
  document.body.innerHTML += "<p style='color:red;'>ERROR: Form element not found</p>"
}

if (!submitButton) {
  console.error("Submit button not found!")
}

if (!statusMessage) {
  console.error("Status message element not found!")
}

// Check if required functions exist
if (typeof generatePDF === "undefined") {
  console.error("generatePDF function not loaded")
}

if (typeof sendEmail === "undefined") {
  console.error("sendEmail function not loaded")
}

form?.addEventListener("submit", async function (e) {
  e.preventDefault()
  console.log("Form submitted!")

  const data = {
    authPerson: document.getElementById("authPerson").value.trim(),
    jobTitle: document.getElementById("jobTitle").value.trim(),
    registeredName: document.getElementById("registeredName").value.trim(),
    tradingName: document.getElementById("tradingName").value.trim(),
    contactName: document.getElementById("contactName").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    email: document.getElementById("email").value.trim()
  }

  submitButton.disabled = true
  submitButton.textContent = "Sending..."
  statusMessage.textContent = "Generating PDF and sending email..."

  try {
    const pdf = generatePDF(data)
    await sendEmail(data, pdf)

    statusMessage.textContent = "Application submitted successfully."
    form.reset()
  } catch (error) {
    console.error(error)
    statusMessage.textContent = "Submission failed: " + error.message
  } finally {
    submitButton.disabled = false
    submitButton.textContent = "Submit"
  }
})