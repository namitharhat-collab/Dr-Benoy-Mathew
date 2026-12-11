// Configuration settings for Dr. Benoy Mathew Lingual Orthodontics Landing Page

export const CONFIG = {
  // Dr. Benoy Mathew's official clinic contact details
  WHATSAPP_NUMBER: "919567400301", // Clean digits for WhatsApp API
  PHONE: "+91 95674 00301",
  EMAIL: "Hello@drbenoymathew.com",
  ADDRESS: "Door No. 56/3441, 1st Floor, GCDA Shopping Complex, Panampilly Nagar, Cochin – 682036",
  
  // Google Sheets Integration URL
  // Paste your deployed Google Apps Script Web App URL here (from google-apps-script.js)
  // e.g. "https://script.google.com/macros/s/AKfycby.../exec"
  GOOGLE_SHEET_WEBAPP_URL: "https://script.google.com/macros/s/AKfycbwQ95iIuRsPuL79jGAwNYpnmLqqXDoJ7RuopTZpc1lup6FIfkV4Tq0uvhKBN5keQDl_/exec",

  // Default WhatsApp message template
<<<<<<< HEAD
  WHATSAPP_MESSAGE: "Hello Dr. Benoy Mathew, I would like to book a free consultation for Lingual Orthodontics (invisible braces behind the teeth).",
=======
  WHATSAPP_MESSAGE: "Hello Dr. Benoy Mathew, I would like to book a consultation for Lingual Orthodontics (invisible braces behind the teeth).",
>>>>>>> d99b50b (Remove free consultation references from orthodontics page)
  
  // Navigation anchors
  NAV_LINKS: [
    { label: "About Lingual", href: "#about" },
    { label: "Why Lingual", href: "#benefits" },
    { label: "Is It For You?", href: "#candidate" },
    { label: "The Expert", href: "#doctor" },
    { label: "FAQs", href: "#faq" },
  ]
};

// Form Submission Handler with direct Google Sheets Integration
export const submitLead = async (leadData) => {
  console.log('[LEAD CAPTURED] Processing consultation lead:', leadData);

  const payload = {
    name: leadData.name || '',
    whatsapp: leadData.whatsapp || '',
    location: leadData.location || '',
    email: leadData.email || '',
    formLocation: leadData.formLocation || 'Hero Section',
    submittedAt: leadData.submittedAt || new Date().toISOString()
  };

  // If a Google Sheets Web App URL is configured, send lead data directly to Google Sheets
  if (CONFIG.GOOGLE_SHEET_WEBAPP_URL && CONFIG.GOOGLE_SHEET_WEBAPP_URL.trim() !== '') {
    try {
      console.log('[GOOGLE SHEETS] Dispatching lead to Google Sheets Web App...');
      // Note: 'no-cors' mode is required because Google Apps Script responds with a 302 redirect
      await fetch(CONFIG.GOOGLE_SHEET_WEBAPP_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload)
      });
      console.log('[GOOGLE SHEETS] Lead successfully transmitted to Google Sheet!');
    } catch (sheetError) {
      console.error('[GOOGLE SHEETS ERROR] Could not transmit to Google Sheet:', sheetError);
    }
  } else {
    console.info('[GOOGLE SHEETS NOTICE] GOOGLE_SHEET_WEBAPP_URL is not set yet. Follow instructions in google-apps-script.js to activate.');
  }

  // Artificial short delay for smooth UI transition
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
<<<<<<< HEAD
        message: "Thank you! Your free consultation request has been received.",
=======
        message: "Thank you! Your consultation request has been received.",
>>>>>>> d99b50b (Remove free consultation references from orthodontics page)
        data: payload
      });
    }, 500);
  });
};
