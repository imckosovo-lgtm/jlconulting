/**
 * Firebase Firestore contact-form backend.
 *
 * SAFETY MODEL:
 *   - The form MUST be wired to a real Firestore project before any production
 *     deployment. Otherwise `isFirebaseConfigured()` returns false and
 *     `sendContactRequest()` returns `{ success: false, mode: 'unconfigured' }`.
 *     The UI is expected to disable the form in that case.
 *   - There is intentionally NO localStorage fallback. Silently swallowing
 *     a B2B lead is worse than refusing to submit.
 *   - See firestore.rules for the server-side validation (name/email/message
 *     lengths, createdAt == request.time, etc.).
 *
 * SETUP:
 *   1. Create a Firebase project at https://console.firebase.google.com/
 *   2. Add a Web app, copy the firebaseConfig object.
 *   3. Fill in the placeholder values below.
 *   4. Publish the rules from firestore.rules in the Firestore Rules tab.
 */

export const firebaseConfig = {
  apiKey: 'YOUR_FIREBASE_API_KEY',
  authDomain: 'YOUR_PROJECT.firebaseapp.com',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_PROJECT.appspot.com',
  messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
  appId: 'YOUR_APP_ID',
};

const PLACEHOLDER_VALUES = new Set([
  '',
  'YOUR_FIREBASE_API_KEY',
  'YOUR_PROJECT_ID',
  'DEIN_API_KEY',
  'DEIN_PROJECT_ID',
]);

/**
 * Returns true only when the operator has replaced every placeholder in
 * firebaseConfig with real Firebase project credentials. Pure check, no SDK
 * load — so it's safe to call at module init.
 */
export function isFirebaseConfigured(): boolean {
  return !PLACEHOLDER_VALUES.has(firebaseConfig.apiKey) && !PLACEHOLDER_VALUES.has(firebaseConfig.projectId);
}

export type ContactPayload = {
  name: string;
  email: string;
  phone?: string;
  message: string;
};

export type SendResult =
  | { success: true; mode: 'firebase'; id: string }
  | { success: false; mode: 'unconfigured' | 'firebase'; error: string };

/**
 * Submit a contact request to Firestore.
 *
 * The Firebase SDK is loaded dynamically on first use so that visitors who
 * never reach the form don't pay the ~250 kB cost of firebase-app +
 * firebase-firestore on initial paint.
 */
export async function sendContactRequest(payload: ContactPayload): Promise<SendResult> {
  if (!isFirebaseConfigured()) {
    return {
      success: false,
      mode: 'unconfigured',
      error: 'Das Kontaktformular ist derzeit nicht aktiv. Bitte kontaktieren Sie uns telefonisch oder per E-Mail.',
    };
  }

  try {
    const { initializeApp, getApps, getApp } = await import('firebase/app');
    const { getFirestore, collection, addDoc } = await import('firebase/firestore');

    const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    const db = getFirestore(app);
    const docRef = await addDoc(collection(db, 'anfragen'), {
      ...payload,
      createdAt: new Date(),
    });
    return { success: true, mode: 'firebase', id: docRef.id };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown Firestore error';
    return {
      success: false,
      mode: 'firebase',
      error: `Fehler beim Speichern: ${message}`,
    };
  }
}