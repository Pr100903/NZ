async function runDiagnostics() {
  const output = document.getElementById("diagOutput")
  const results = []

  results.push("=== EmailJS Diagnostics ===\n")

  // Check config
  if (typeof CONFIG === "undefined") {
    results.push("❌ CONFIG not loaded (config.js missing or not loaded)")
  } else {
    results.push("✓ CONFIG object found")

    if (!CONFIG.EMAILJS_PUBLIC_KEY) {
      results.push("❌ EMAILJS_PUBLIC_KEY is empty")
    } else {
      results.push(`✓ EMAILJS_PUBLIC_KEY: ${CONFIG.EMAILJS_PUBLIC_KEY}`)
    }

    if (!CONFIG.SERVICE_ID) {
      results.push("❌ SERVICE_ID is empty")
    } else {
      results.push(`✓ SERVICE_ID: ${CONFIG.SERVICE_ID}`)
    }

    if (!CONFIG.TEMPLATE_ID) {
      results.push("❌ TEMPLATE_ID is empty")
    } else {
      results.push(`✓ TEMPLATE_ID: ${CONFIG.TEMPLATE_ID}`)
    }
  }

  // Check EmailJS library
  if (typeof emailjs === "undefined") {
    results.push("❌ EmailJS library not loaded")
  } else {
    results.push("✓ EmailJS library loaded")
  }

  // Check jsPDF library
  if (typeof window.jspdf === "undefined") {
    results.push("❌ jsPDF library not loaded")
  } else {
    results.push("✓ jsPDF library loaded")
  }

  results.push("\n=== Next Steps ===\n")

  const issues = results.filter(r => r.includes("❌")).length
  if (issues === 0) {
    results.push("✓ All libraries and config are loaded correctly.")
    results.push("\nIf submit still fails with 'service ID not found', you need to:")
    results.push("1. Go to https://dashboard.emailjs.com/admin")
    results.push("2. Under 'Email Services', click 'Add Service'")
    results.push("3. Connect Gmail, Outlook, or another email provider")
    results.push("4. Copy the SERVICE_ID from Email Services and paste into config.js")
    results.push("5. Verify the TEMPLATE_ID in Email Templates matches config.js")
    results.push("6. Try form submit again")
  } else {
    results.push(`❌ Found ${issues} configuration issues. See above.`)
    results.push("\nFix all ❌ items and reload the page, then try again.")
  }

  output.textContent = results.join("\n")
}
