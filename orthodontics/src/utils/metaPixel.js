// Meta Pixel tracking utility for Dr. Benoy Mathew Lingual Orthodontics

const REG_STORAGE_KEY = 'bm_meta_pixel_complete_registration';

// Module-level state survives React 18 StrictMode double-mount in development
let lastTrackedPageViewRoute =
  typeof window !== 'undefined' && window.__metaPixelInitialPageViewRoute
    ? window.__metaPixelInitialPageViewRoute
    : null;

let lastViewContentRoute = null;
let lastCompleteRegRoute = null;
const trackedLeadKeys = new Set();
const lastContactClickByKey = new Map();

function getFbq() {
  if (typeof window === 'undefined') return null;
  return typeof window.fbq === 'function' ? window.fbq : null;
}

function safeSessionGet(key) {
  try {
    return typeof window !== 'undefined' && window.sessionStorage
      ? window.sessionStorage.getItem(key)
      : null;
  } catch {
    return null;
  }
}

function safeSessionSet(key, value) {
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      window.sessionStorage.setItem(key, value);
    }
  } catch {
    // Ignore storage access errors (e.g. private browsing restrictions)
  }
}

function safeSessionRemove(key) {
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      window.sessionStorage.removeItem(key);
    }
  } catch {
    // Ignore storage access errors
  }
}

/**
 * Safely dispatches a Meta Pixel standard event without interrupting app behavior.
 */
function trackEvent(eventName, params = undefined, options = undefined) {
  const fbq = getFbq();
  if (!fbq) return false;

  try {
    if (options) {
      fbq('track', eventName, params || {}, options);
    } else if (params) {
      fbq('track', eventName, params);
    } else {
      fbq('track', eventName);
    }
    return true;
  } catch (err) {
    console.warn('[Meta Pixel] Failed to track event:', eventName, err);
    return false;
  }
}

/**
 * Fires PageView on SPA route transitions without duplicating the initial HTML load PageView.
 */
export function trackSpaPageView(route) {
  if (!route || lastTrackedPageViewRoute === route) {
    return false;
  }
  lastTrackedPageViewRoute = route;
  const fbq = getFbq();
  if (fbq) {
    fbq.allowDuplicatePageViews = true;
  }
  return trackEvent('PageView');
}

/**
 * Fires ViewContent once per visit to the main service landing page ('/').
 */
export function trackViewContent(route) {
  if (route !== '/') {
    lastViewContentRoute = route;
    return false;
  }
  if (lastViewContentRoute === '/') {
    return false;
  }
  lastViewContentRoute = '/';
  return trackEvent('ViewContent', {
    content_name: 'Lingual Orthodontics - Invisible Braces',
    content_category: 'Orthodontic Services',
    content_type: 'service'
  });
}

/**
 * Fires Lead once per validated, successfully submitted consultation form.
 */
export function trackLead({ formLocation = 'hero', submissionKey } = {}) {
  const key = submissionKey || `lead_${Date.now()}`;
  if (trackedLeadKeys.has(key)) {
    return false;
  }
  trackedLeadKeys.add(key);

  // Allow the upcoming thank-you page arrival to record a fresh CompleteRegistration
  safeSessionRemove(REG_STORAGE_KEY);
  lastCompleteRegRoute = null;

  return trackEvent(
    'Lead',
    {
<<<<<<< HEAD
      content_name: 'Free Lingual Orthodontics Consultation',
=======
      content_name: 'Lingual Orthodontics Consultation',
>>>>>>> d99b50b (Remove free consultation references from orthodontics page)
      content_category: 'Lead Generation',
      form_location: formLocation
    },
    { eventID: key }
  );
}

/**
 * Fires CompleteRegistration once when reaching the registration confirmation page.
 */
export function trackCompleteRegistration(route) {
  if (route !== '/thank-you') {
    lastCompleteRegRoute = route;
    return false;
  }
  if (lastCompleteRegRoute === '/thank-you') {
    return false;
  }
  if (safeSessionGet(REG_STORAGE_KEY)) {
    lastCompleteRegRoute = '/thank-you';
    return false;
  }

  lastCompleteRegRoute = '/thank-you';
  safeSessionSet(REG_STORAGE_KEY, String(Date.now()));

  return trackEvent('CompleteRegistration', {
    content_name: 'Lingual Orthodontics Consultation Registration',
    content_category: 'Orthodontic Services',
    status: 'confirmed'
  });
}

/**
 * Fires Contact when a visitor clicks a WhatsApp or phone contact button.
 * Debounces rapid accidental double-clicks within 600ms.
 */
export function trackContact({ method, location }) {
  const dedupeKey = `${method}:${location}`;
  const now = Date.now();
  const lastClick = lastContactClickByKey.get(dedupeKey) || 0;
  if (now - lastClick < 600) {
    return false;
  }
  lastContactClickByKey.set(dedupeKey, now);

  return trackEvent('Contact', {
    content_name:
      method === 'whatsapp'
        ? 'WhatsApp Consultation Click'
        : 'Phone Call Click',
    contact_method: method,
    click_location: location
  });
}
