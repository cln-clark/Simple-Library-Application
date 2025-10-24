
import admin from "firebase-admin";
import dotenv from "dotenv";

dotenv.config();

let db: admin.firestore.Firestore;

export const initFirebase = () => {
  if (!admin.apps.length) {
    if (!process.env.FIREBASE_SERVICE_ACCOUNT_BASE64) {
      throw new Error("FIREBASE_SERVICE_ACCOUNT_BASE64 not set in .env");
    }

    const serviceAccountJson = Buffer.from(process.env.FIREBASE_SERVICE_ACCOUNT_BASE64, 'base64').toString('utf-8');
    const serviceAccount = JSON.parse(serviceAccountJson);

    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });

    db = admin.firestore();
    console.log("Firebase initialized");
  }
  return db;
};

export const getDb = () => {
  if (!db) throw new Error("Firebase not initialized");
  return db;
};
