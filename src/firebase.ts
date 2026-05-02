import { initializeApp } from 'firebase/app'
import { initializeFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyCGiJlX_J3lf9gK3mFNyICXO2nt0hYoQvI',
  authDomain: 'axyo-83cbf.firebaseapp.com',
  projectId: 'axyo-83cbf',
  storageBucket: 'axyo-83cbf.firebasestorage.app',
  messagingSenderId: '826385935511',
  appId: '1:826385935511:web:17a64a6acadcb835600dd2',
}

export const firebaseApp = initializeApp(firebaseConfig)

export const firestore = initializeFirestore(firebaseApp, {
  ignoreUndefinedProperties: true,
})
