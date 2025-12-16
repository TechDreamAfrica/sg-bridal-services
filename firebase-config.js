// Firebase Configuration
// Replace these values with your actual Firebase project configuration
const firebaseConfig = {
    apiKey: "your-api-key-here",
    authDomain: "your-project-id.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-project-id.appspot.com",
    messagingSenderId: "your-sender-id",
    appId: "your-app-id"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Firestore
const db = firebase.firestore();

// Firebase Helper Functions
window.FirebaseService = {
    // Save contact form data
    async saveContactForm(formData) {
        try {
            const docRef = await db.collection('contact-submissions').add({
                ...formData,
                timestamp: firebase.firestore.FieldValue.serverTimestamp(),
                status: 'new'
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
            const docRef = await db.collection('booking-requests').add({
                ...formData,
                timestamp: firebase.firestore.FieldValue.serverTimestamp(),
                status: 'pending'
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
    }
};

// Instructions for setup:
// 1. Go to Firebase Console (https://console.firebase.google.com/)
// 2. Create a new project or select existing project
// 3. Go to Project Settings > General > Your apps
// 4. Add a web app and copy the configuration
// 5. Replace the firebaseConfig object above with your actual values
// 6. Go to Firestore Database and create a database in production mode
// 7. Set up security rules for your collections