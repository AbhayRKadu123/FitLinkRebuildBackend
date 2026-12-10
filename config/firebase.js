
import { initializeApp, cert, getApps } from 'firebase-admin/app';
import { getMessaging } from 'firebase-admin/messaging';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

const serviceAccount = require('./firebase-service-account.json');

const firebaseApp = getApps().length
    ? getApps()[0]
    : initializeApp({
        credential: cert(serviceAccount),
    });

export const messaging = getMessaging(firebaseApp);

console.log('Firebase Admin initialized successfully');
