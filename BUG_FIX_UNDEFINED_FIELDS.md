# 🐛 Bug Fix: Firestore "Unsupported field value: undefined"

## Problem
When users signed up, they got this error:
```
Sign up failed
Function setDoc() called with invalid data.
Unsupported field value: undefined (found in field photoURL in document users/xq7yFmSWS3hwKOyhH94ssS0rN2)
```

## Root Cause
Firestore **does not accept `undefined` values**. When we passed `photoURL: undefined`, it threw an error.

## Solution
Only include fields in the Firestore document if they have actual values.

### Files Fixed:

#### 1. `src/services/userService.ts`
**Before:**
```typescript
const userProfile: UserProfile = {
  uid,
  email: data.email || '',
  displayName: data.displayName || '',
  photoURL: data.photoURL,  // ❌ Could be undefined
  location: data.location,   // ❌ Could be undefined
  // ...
};
```

**After:**
```typescript
const userProfile: any = {
  uid,
  email: data.email || '',
  displayName: data.displayName || '',
  // ... required fields
};

// ✅ Only add optional fields if they exist
if (data.photoURL) userProfile.photoURL = data.photoURL;
if (data.location) userProfile.location = data.location;
if (data.timezone) userProfile.timezone = data.timezone;
if (data.availability) userProfile.availability = data.availability;
```

#### 2. `src/contexts/AuthContext.tsx`
**Before:**
```typescript
await createUserProfile(userCredential.user.uid, {
  email: userCredential.user.email || email,
  displayName: displayName,
  photoURL: userCredential.user.photoURL || undefined,  // ❌ Passes undefined
  skillsToTeach: [],
  skillsToLearn: []
});
```

**After:**
```typescript
const profileData: any = {
  email: userCredential.user.email || email,
  displayName: displayName,
  skillsToTeach: [],
  skillsToLearn: []
};

// ✅ Only add photoURL if it exists
if (userCredential.user.photoURL) {
  profileData.photoURL = userCredential.user.photoURL;
}

await createUserProfile(userCredential.user.uid, profileData);
```

## Testing
1. Sign out if currently signed in
2. Click "Join Now"
3. Create a new account
4. ✅ Should work without errors
5. Check Firebase Console → Firestore → users collection
6. ✅ Profile should be created successfully

## Firestore Best Practice
**Never pass `undefined` to Firestore. Either:**
1. Don't include the field at all (recommended)
2. Use `null` instead of `undefined`
3. Use a default value (empty string, empty array, etc.)

## Status
✅ **FIXED** - Users can now sign up successfully and profiles are created in Firestore!
