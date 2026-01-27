// Firebase Configuration
// =====================================================
// IMPORTANT: Replace these placeholder values with your actual Firebase project configuration
// 
// HOW TO GET YOUR FIREBASE CONFIG:
// 1. Go to Firebase Console: https://console.firebase.google.com/
// 2. Create a new project or select an existing project
// 3. Click on the gear icon (⚙️) next to "Project Overview" and select "Project settings"
// 4. Scroll down to "Your apps" section
// 5. Click on the web icon (</>) to add a web app if you haven't already
// 6. Copy the firebaseConfig object and replace the values below
// =====================================================

const firebaseConfig = {
    apiKey: "AIzaSyBzYOTUJJGMB4NL7oKn0dly5G5SO3rnPOs",
    authDomain: "sgbridal.firebaseapp.com",
    projectId: "sgbridal",
    storageBucket: "sgbridal.firebasestorage.app",
    messagingSenderId: "1074614961851",
    appId: "1:1074614961851:web:09b440200bb690e0650b9e",
    measurementId: "G-QM1T8EBF50"
};

// Initialize Firebase
let db = null;
let auth = null;

try {
    firebase.initializeApp(firebaseConfig);
    db = firebase.firestore();
    auth = firebase.auth();
    console.log('Firebase initialized successfully');
} catch (error) {
    console.error('Firebase initialization error:', error);
}

// =====================================================
// FIREBASE AUTHENTICATION SERVICE
// =====================================================
window.FirebaseAuth = {
    // Sign in with email and password
    async signIn(email, password) {
        try {
            const userCredential = await auth.signInWithEmailAndPassword(email, password);
            return { success: true, user: userCredential.user };
        } catch (error) {
            console.error('Sign in error:', error);
            let errorMessage = 'Invalid email or password.';
            
            switch (error.code) {
                case 'auth/user-not-found':
                    errorMessage = 'No account found with this email.';
                    break;
                case 'auth/wrong-password':
                    errorMessage = 'Incorrect password.';
                    break;
                case 'auth/invalid-email':
                    errorMessage = 'Invalid email address.';
                    break;
                case 'auth/user-disabled':
                    errorMessage = 'This account has been disabled.';
                    break;
                case 'auth/too-many-requests':
                    errorMessage = 'Too many failed attempts. Please try again later.';
                    break;
            }
            
            return { success: false, error: errorMessage };
        }
    },
    
    // Sign out
    async signOut() {
        try {
            await auth.signOut();
            return { success: true };
        } catch (error) {
            console.error('Sign out error:', error);
            return { success: false, error: error.message };
        }
    },
    
    // Get current user
    getCurrentUser() {
        return auth.currentUser;
    },
    
    // Check if user has admin role
    async checkAdminRole(uid) {
        try {
            const adminDoc = await db.collection('admins').doc(uid).get();
            if (adminDoc.exists && adminDoc.data().role === 'admin') {
                return true;
            }
            return false;
        } catch (error) {
            console.error('Error checking admin role:', error);
            return false;
        }
    },
    
    // Listen to auth state changes
    onAuthStateChanged(callback) {
        return auth.onAuthStateChanged(callback);
    }
};

// Firebase Helper Functions
window.FirebaseService = {
    // Check if Firebase is properly configured
    isConfigured() {
        return db !== null && firebaseConfig.apiKey !== "YOUR_API_KEY_HERE";
    },

    // Save contact form data
    async saveContactForm(formData) {
        try {
            if (!this.isConfigured()) {
                throw new Error('Firebase is not configured. Please add your Firebase credentials to firebase-config.js');
            }
            
            const docRef = await db.collection('contact-submissions').add({
                ...formData,
                timestamp: firebase.firestore.FieldValue.serverTimestamp(),
                status: 'new',
                read: false
            });
            console.log('Contact form submitted with ID: ', docRef.id);
            return { success: true, id: docRef.id };
        } catch (error) {
            console.error('Error submitting contact form: ', error);
            return { success: false, error: error.message };
        }
    },

    // Save booking form data
    async saveBookingForm(formData) {
        try {
            if (!this.isConfigured()) {
                throw new Error('Firebase is not configured. Please add your Firebase credentials to firebase-config.js');
            }
            
            const docRef = await db.collection('booking-requests').add({
                ...formData,
                timestamp: firebase.firestore.FieldValue.serverTimestamp(),
                status: 'pending',
                read: false
            });
            console.log('Booking form submitted with ID: ', docRef.id);
            return { success: true, id: docRef.id };
        } catch (error) {
            console.error('Error submitting booking form: ', error);
            return { success: false, error: error.message };
        }
    },

    // Get all contact submissions (admin use)
    async getContactSubmissions() {
        try {
            if (!this.isConfigured()) {
                throw new Error('Firebase is not configured');
            }
            
            const querySnapshot = await db.collection('contact-submissions')
                .orderBy('timestamp', 'desc')
                .get();
            
            const submissions = [];
            querySnapshot.forEach((doc) => {
                submissions.push({ id: doc.id, ...doc.data() });
            });
            
            return { success: true, data: submissions };
        } catch (error) {
            console.error('Error getting contact submissions: ', error);
            return { success: false, error: error.message };
        }
    },

    // Get all booking requests (admin use)
    async getBookingRequests() {
        try {
            if (!this.isConfigured()) {
                throw new Error('Firebase is not configured');
            }
            
            const querySnapshot = await db.collection('booking-requests')
                .orderBy('timestamp', 'desc')
                .get();
            
            const requests = [];
            querySnapshot.forEach((doc) => {
                requests.push({ id: doc.id, ...doc.data() });
            });
            
            return { success: true, data: requests };
        } catch (error) {
            console.error('Error getting booking requests: ', error);
            return { success: false, error: error.message };
        }
    },

    // Update submission status (admin use)
    async updateStatus(collection, docId, status) {
        try {
            if (!this.isConfigured()) {
                throw new Error('Firebase is not configured');
            }
            
            await db.collection(collection).doc(docId).update({
                status: status,
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            });
            
            return { success: true };
        } catch (error) {
            console.error('Error updating status: ', error);
            return { success: false, error: error.message };
        }
    },

    // Mark as read (admin use)
    async markAsRead(collection, docId) {
        try {
            if (!this.isConfigured()) {
                throw new Error('Firebase is not configured');
            }
            
            await db.collection(collection).doc(docId).update({
                read: true,
                readAt: firebase.firestore.FieldValue.serverTimestamp()
            });
            
            return { success: true };
        } catch (error) {
            console.error('Error marking as read: ', error);
            return { success: false, error: error.message };
        }
    },

    // Delete a document (admin use)
    async deleteDocument(collection, docId) {
        try {
            if (!this.isConfigured()) {
                throw new Error('Firebase is not configured');
            }
            
            await db.collection(collection).doc(docId).delete();
            return { success: true };
        } catch (error) {
            console.error('Error deleting document: ', error);
            return { success: false, error: error.message };
        }
    }
};

// =====================================================
// FIREBASE SETUP INSTRUCTIONS
// =====================================================
// 
// STEP 1: Create Firebase Project
// - Go to https://console.firebase.google.com/
// - Click "Create a project" or select an existing project
// - Follow the setup wizard
//
// STEP 2: Add Web App
// - In your Firebase project, click the gear icon ⚙️ > Project settings
// - Scroll to "Your apps" and click the web icon (</>)
// - Register your app with a nickname (e.g., "SG Bridal Website")
// - Copy the firebaseConfig object provided
// - Replace the placeholder values above with your actual config
//
// STEP 3: Enable Authentication
// - In Firebase Console, go to "Build" > "Authentication"
// - Click "Get started"
// - Enable "Email/Password" sign-in method
// - Go to "Users" tab and click "Add user"
// - Create an admin user with email and password
// - Copy the User UID (you'll need it in Step 5)
//
// STEP 4: Create Firestore Database
// - In Firebase Console, go to "Build" > "Firestore Database"
// - Click "Create database"
// - Choose "Start in production mode"
// - Select a location closest to your users (e.g., europe-west1 for Ghana)
//
// STEP 5: Create Admin User in Firestore
// - In Firestore Database, click "Start collection"
// - Collection ID: "admins"
// - Document ID: (paste the User UID from Step 3)
// - Add field: "role" = "admin" (string)
// - Add field: "email" = "your-admin@email.com" (string)
// - Add field: "createdAt" = (current timestamp)
// - Click "Save"
//
// STEP 6: Set Security Rules
// - Go to Firestore Database > Rules
// - Replace the default rules with:
//
// rules_version = '2';
// service cloud.firestore {
//   match /databases/{database}/documents {
//     
//     // Helper function to check if user is admin
//     function isAdmin() {
//       return request.auth != null && 
//              exists(/databases/$(database)/documents/admins/$(request.auth.uid)) &&
//              get(/databases/$(database)/documents/admins/$(request.auth.uid)).data.role == 'admin';
//     }
//     
//     // Admin users collection - only admins can read
//     match /admins/{userId} {
//       allow read: if request.auth != null && request.auth.uid == userId;
//       allow write: if false; // Only manually via Firebase Console
//     }
//     
//     // Contact submissions - anyone can create, only admins can read/update
//     match /contact-submissions/{document=**} {
//       allow create: if true;
//       allow read, update: if isAdmin();
//       allow delete: if isAdmin();
//     }
//     
//     // Booking requests - anyone can create, only admins can read/update
//     match /booking-requests/{document=**} {
//       allow create: if true;
//       allow read, update: if isAdmin();
//       allow delete: if isAdmin();
//     }
//   }
// }
//
// STEP 7: Create Indexes (if needed)
// - The app will prompt you in the console if indexes are required
// - Click the link in the error message to create the needed indexes
//
// =====================================================
// ADMIN LOGIN URL: admin-login.html
// =====================================================