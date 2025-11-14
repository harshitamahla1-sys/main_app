# Firebase Setup Guide

## Firebase Configuration

Your app is now connected to Firebase with the following services:

- **Authentication** - Email/Password and Google Sign-In
- **Firestore Database** - User profiles and skill listings
- **Storage** - For user avatars and media (configured but not yet used)
- **Analytics** - Track user engagement

## Firebase Console Setup Required

To make authentication work, you need to enable the following in your Firebase Console:

### 1. Enable Authentication Methods

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **quiz-63f91**
3. Navigate to **Authentication** → **Sign-in method**
4. Enable the following providers:
   - **Email/Password** - Click "Enable" and save
   - **Google** - Click "Enable", add your support email, and save

### 2. Set up Firestore Database

1. Navigate to **Firestore Database**
2. Click **Create database**
3. Choose **Start in production mode** (we'll add security rules later)
4. Select your preferred location (e.g., `us-central1`)
5. Click **Enable**

### 3. Firestore Security Rules

After creating the database, update the security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection
    match /users/{userId} {
      allow read: if true; // Anyone can read user profiles
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Skill listings collection
    match /skillListings/{listingId} {
      allow read: if true; // Anyone can browse skills
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && 
        request.auth.uid == resource.data.userId;
    }
  }
}
```

### 4. Configure Authorized Domains (for Google Sign-In)

1. Go to **Authentication** → **Settings** → **Authorized domains**
2. Add your domains:
   - `localhost` (already added by default)
   - Your production domain when you deploy

## Environment Variables

The Firebase configuration is stored in `.env` file. **Never commit this file to Git!**

Current configuration:
- Project ID: `quiz-63f91`
- Auth Domain: `quiz-63f91.firebaseapp.com`

## Data Structure

### User Profile (Firestore: `users` collection)

```typescript
{
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  bio?: string;
  skillsToTeach: string[];
  skillsToLearn: string[];
  location?: string;
  timezone?: string;
  availability?: string;
  rating?: number;
  totalReviews?: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

### Skill Listing (Firestore: `skillListings` collection)

```typescript
{
  id: string;
  userId: string;
  title: string;
  category: string;
  level: string;
  duration: string;
  location: string;
  description: string;
  tags: string[];
  wantsToLearn: string[];
  availability?: string;
  timezone?: string;
  preferences?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

## Testing Authentication

1. Restart your dev server: `npm run dev`
2. Click "Join Now" in the navigation
3. Create an account with email/password or Google
4. You should see your avatar in the navigation after signing in

## Next Steps

- [ ] Enable Email/Password authentication in Firebase Console
- [ ] Enable Google Sign-In in Firebase Console
- [ ] Create Firestore database
- [ ] Add Firestore security rules
- [ ] Test sign up and sign in
- [ ] Create user profile page
- [ ] Integrate skill listings with Firestore

## Troubleshooting

**Error: "Firebase: Error (auth/operation-not-allowed)"**
- Solution: Enable the authentication method in Firebase Console

**Error: "Missing or insufficient permissions"**
- Solution: Update Firestore security rules as shown above

**Google Sign-In not working**
- Solution: Make sure your domain is added to authorized domains in Firebase Console
