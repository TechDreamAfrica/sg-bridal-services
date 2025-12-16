# Firebase Setup Guide for Simple & Glorious Bridal Services Website

## Overview
This website integrates with Firebase Firestore to store contact form submissions and booking requests. Follow this guide to set up Firebase for your website.

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or "Add project"
3. Enter project name: `sg-bridal-services` (or your preferred name)
4. Disable Google Analytics (optional for this project)
5. Click "Create project"

## Step 2: Set up Firestore Database

1. In your Firebase project, go to "Firestore Database"
2. Click "Create database"
3. Start in **production mode** (we'll set up security rules later)
4. Choose a location closest to your users (e.g., `nam5` for North America)
5. Click "Done"

## Step 3: Get Firebase Configuration

1. Go to Project Settings (gear icon) > General
2. Scroll to "Your apps" section
3. Click "Web app" icon (</>) to add a web app
4. Enter app name: `sg-bridal-website`
5. Check "Also set up Firebase Hosting" (optional)
6. Click "Register app"
7. Copy the configuration object that looks like this:

```javascript
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef..."
};
```

## Step 4: Update Firebase Configuration File

1. Open `firebase-config.js` in your website folder
2. Replace the placeholder values in `firebaseConfig` with your actual values
3. Save the file

## Step 5: Set up Firestore Security Rules

1. Go to Firestore Database > Rules
2. Replace the default rules with these rules for basic security:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read and write access to contact submissions
    match /contact-submissions/{document} {
      allow write: if true; // Anyone can submit
      allow read: if false; // No one can read (admin only via console)
    }
    
    // Allow read and write access to booking requests
    match /booking-requests/{document} {
      allow write: if true; // Anyone can submit
      allow read: if false; // No one can read (admin only via console)
    }
  }
}
```

3. Click "Publish"

## Step 6: Test the Integration

1. Open your website in a browser
2. Navigate to the Contact page (`contact.html`)
3. Fill out and submit the contact form
4. Navigate to the Booking page (`booking.html`)
5. Fill out and submit the booking form
6. Check Firebase Console > Firestore Database to see the submissions

## Database Collections

The website will automatically create these collections:

### `contact-submissions`
Fields:
- `name` (string): Contact name
- `email` (string): Email address
- `phone` (string): Phone number
- `weddingDate` (string): Wedding date (optional)
- `budget` (string): Budget range (optional)
- `services` (array): Selected services
- `message` (string): Contact message
- `newsletter` (boolean): Newsletter subscription
- `timestamp` (timestamp): Submission time
- `status` (string): "new"

### `booking-requests`
Fields:
- `brideName` (string): Bride's name
- `groomName` (string): Groom's name
- `email` (string): Email address
- `phone` (string): Phone number
- `address` (string): Address (optional)
- `weddingDate` (string): Wedding date
- `alternateDate` (string): Alternate date (optional)
- `weddingTime` (string): Preferred time
- `guestCount` (string): Number of guests
- `venue` (string): Venue preference (optional)
- `budget` (string): Budget range
- `services` (array): Selected services
- `specialRequests` (string): Special requests (optional)
- `weddingVision` (string): Wedding vision (optional)
- `hearAboutUs` (string): How they heard about you
- `consultationPreference` (string): Consultation method
- `agreement` (boolean): Terms agreement
- `newsletter` (boolean): Newsletter subscription
- `timestamp` (timestamp): Submission time
- `status` (string): "pending"

## Managing Submissions

### Viewing Submissions
1. Go to Firebase Console > Firestore Database
2. Click on `contact-submissions` or `booking-requests` collections
3. View all submitted data

### Exporting Data
1. In Firestore, select the collection
2. Use Firebase CLI or third-party tools to export data to CSV/JSON

### Setting up Email Notifications (Optional)
Consider setting up Cloud Functions to send email notifications when new submissions arrive:

1. Enable Cloud Functions in your Firebase project
2. Set up a function to trigger on document creation
3. Use a service like SendGrid or nodemailer to send emails

## Security Best Practices

1. **Limit Write Access**: The current rules allow anyone to write but no one to read
2. **Add Rate Limiting**: Consider implementing rate limiting to prevent spam
3. **Validate Data**: Add server-side validation using Cloud Functions
4. **Monitor Usage**: Keep an eye on Firebase usage to avoid unexpected costs

## Troubleshooting

### Common Issues:
1. **"Firebase not defined" error**: Make sure Firebase scripts are loaded before your custom script
2. **Permission denied**: Check Firestore security rules
3. **Network errors**: Verify internet connection and Firebase configuration

### Testing Locally:
1. Use browser developer tools to check for JavaScript errors
2. Check the Network tab to see if Firebase requests are successful
3. Look at the Console tab for any Firebase-related error messages

## Backup Strategy

1. Set up regular Firestore backups using Firebase CLI
2. Export important data periodically
3. Consider setting up automated backups via Cloud Functions

## Cost Considerations

Firebase Firestore has a generous free tier:
- 1 GiB storage
- 50,000 reads per day
- 20,000 writes per day
- 20,000 deletes per day

For a wedding services website, you're unlikely to exceed these limits.

## Next Steps

1. Set up the Firebase project following this guide
2. Test both forms thoroughly
3. Consider adding admin dashboard to view submissions
4. Set up email notifications for new submissions
5. Implement backup strategy

For support with Firebase setup, visit the [Firebase Documentation](https://firebase.google.com/docs/firestore) or contact your web developer.