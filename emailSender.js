let emailJsInitialized = false

function getConfigValue(value) {
    return typeof value === "string" ? value.trim() : ""
}

function getEmailJsConfig() {
    const publicKey = getConfigValue(CONFIG && CONFIG.EMAILJS_PUBLIC_KEY)
    const serviceId = getConfigValue(CONFIG && CONFIG.SERVICE_ID)
    const templateId = getConfigValue(CONFIG && CONFIG.TEMPLATE_ID)

    if (!publicKey) {
        throw new Error("Missing EmailJS public key in config.js")
    }

    if (!serviceId) {
        throw new Error("Missing EmailJS service ID in config.js")
    }

    if (!templateId) {
        throw new Error("Missing EmailJS template ID in config.js")
    }

    return { publicKey, serviceId, templateId }
}

function initializeEmailJs() {
    if (emailJsInitialized) {
        return
    }

    if (typeof emailjs === "undefined") {
        throw new Error("EmailJS library did not load.")
    }

    if (typeof CONFIG === "undefined") {
        throw new Error("App config was not loaded.")
    }

    const { publicKey } = getEmailJsConfig()

    emailjs.init({
        publicKey
    })

    emailJsInitialized = true
}

async function sendEmail(data, pdfFile) {
    initializeEmailJs()
    const { serviceId, templateId } = getEmailJsConfig()

    const now = new Date()
    const formattedTime = now.toLocaleString()

    const templateParams = {
        title: "NZ Essentials Application Form",
        authPerson: data.authPerson,
        jobTitle: data.jobTitle,
        registeredName: data.registeredName,
        tradingName: data.tradingName,
        contactName: data.contactName,
        phone: data.phone,
        email: data.email,
        to_email: data.email,
        time: formattedTime
    }

    // Add PDF as template variable if available
    if (pdfFile && pdfFile.base64) {
        templateParams.pdf_base64 = pdfFile.base64
        templateParams.pdf_filename = pdfFile.fileName || "application-form.pdf"
    }

    try {
        return await emailjs.send(
            serviceId,
            templateId,
            templateParams
        )
    } catch (error) {
        const rawDetails = error && error.text ? error.text : (error && error.message ? error.message : "Unknown EmailJS error")

        // Some EmailJS setups use default_service; try it automatically when configured ID is invalid.
        if (String(rawDetails).toLowerCase().includes("service id not found") && serviceId !== "default_service") {
            try {
                return await emailjs.send(
                    "default_service",
                    templateId,
                    templateParams
                )
            } catch (fallbackError) {
                const fallbackDetails = fallbackError && fallbackError.text ? fallbackError.text : (fallbackError && fallbackError.message ? fallbackError.message : "Unknown EmailJS fallback error")
                throw new Error("EmailJS send failed: " + fallbackDetails)
            }
        }

        throw new Error("EmailJS send failed: " + rawDetails)
    }
}