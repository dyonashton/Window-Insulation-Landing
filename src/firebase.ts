import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, serverTimestamp, getDocFromServer, doc } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import firebaseConfig from '../firebase-applet-config.json';

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore with the specific database ID from config
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

/**
 * Tracks a click event to Firestore.
 * @param resourceId - The ID of the resource (e.g., "marketing-video")
 * @param resourceType - The category (video, pdf, promo)
 */
export async function trackClick(resourceId: string, resourceType: 'video' | 'pdf' | 'promo' | 'contact') {
  try {
    // Get campaign ID from URL if present
    const urlParams = new URLSearchParams(window.location.search);
    const campaignId = urlParams.get('utm_campaign') || urlParams.get('campaign') || 'direct';

    // Get IP address (using a public API)
    let ipAddress = 'unknown';
    try {
      const response = await fetch('https://api.ipify.org?format=json');
      const data = await response.json();
      ipAddress = data.ip;
    } catch (e) {
      console.warn('Could not fetch IP');
    }

    // Detect Browser Type
    const ua = navigator.userAgent;
    let browserType = "Other";
    if (ua.indexOf("Firefox") > -1) browserType = "Firefox";
    else if (ua.indexOf("SamsungBrowser") > -1) browserType = "Samsung Browser";
    else if (ua.indexOf("Opera") > -1 || ua.indexOf("OPR") > -1) browserType = "Opera";
    else if (ua.indexOf("Trident") > -1) browserType = "Internet Explorer";
    else if (ua.indexOf("Edge") > -1) browserType = "Edge";
    else if (ua.indexOf("Chrome") > -1) browserType = "Chrome";
    else if (ua.indexOf("Safari") > -1) browserType = "Safari";

    await addDoc(collection(db, 'clicks'), {
      resourceId,
      resourceType,
      timestamp: serverTimestamp(),
      userAgent: navigator.userAgent,
      browserType,
      ipAddress,
      pageUrl: window.location.href,
      campaignId
    });

    // Optional: Push to Google Sheets Script if configured
    const sheetsScriptUrl = import.meta.env.VITE_SHEETS_SCRIPT_URL;
    if (sheetsScriptUrl) {
      fetch(sheetsScriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resourceId,
          resourceType,
          timestamp: new Date().toISOString(),
          ipAddress,
          browserType,
          pageUrl: window.location.href,
          campaignId
        })
      }).catch(e => console.warn('Sheets sync failed', e));
    }
  } catch (error) {
    console.error('Tracking error:', error);
  }
}

// Connection test
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Please check your Firebase configuration. The client appears to be offline.");
    }
  }
}

testConnection();
