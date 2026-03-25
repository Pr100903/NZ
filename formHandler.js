const form = document.getElementById("applicationForm")
const submitButton = document.getElementById("submitBtn")
const statusMessage = document.getElementById("statusMessage")

// Backend API URL - Change if hosting elsewhere
const API_URL = 'http://localhost:3000/api/submit-form'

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
  statusMessage.textContent = "Submitting form..."
  statusMessage.style.color = "blue"

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    })

    const result = await response.json()

    if (response.ok) {
      statusMessage.textContent = result.message || "Application submitted successfully!"
      statusMessage.style.color = "green"
      form.reset()
    } else {
      statusMessage.textContent = "Submission failed: " + (result.message || "Unknown error")
      statusMessage.style.color = "red"
    }
  } catch (error) {
    console.error(error)
    statusMessage.textContent = "Submission failed: " + error.message + ". Make sure the Node.js server is running on port 3000."
    statusMessage.style.color = "red"
  } finally {
    submitButton.disabled = false
    submitButton.textContent = "Submit"
  }
})