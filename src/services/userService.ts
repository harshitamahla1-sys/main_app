import { 
  collection, 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  query, 
  where, 
  getDocs,
  Timestamp 
} from 'firebase/firestore';
import { db } from '@/lib/firebase';

export interface UserProfile {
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

export interface SkillListing {
  id?: string;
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

// User Profile Functions
export const createUserProfile = async (uid: string, data: Partial<UserProfile>) => {
  const userRef = doc(db, 'users', uid);
  const timestamp = Timestamp.now();
  
  // Build profile object, only including fields that have values
  const userProfile: any = {
    uid,
    email: data.email || '',
    displayName: data.displayName || '',
    bio: data.bio || '',
    skillsToTeach: data.skillsToTeach || [],
    skillsToLearn: data.skillsToLearn || [],
    rating: 0,
    totalReviews: 0,
    createdAt: timestamp,
    updatedAt: timestamp
  };

  // Only add optional fields if they have values (not undefined)
  if (data.photoURL) userProfile.photoURL = data.photoURL;
  if (data.location) userProfile.location = data.location;
  if (data.timezone) userProfile.timezone = data.timezone;
  if (data.availability) userProfile.availability = data.availability;

  await setDoc(userRef, userProfile);
  return userProfile as UserProfile;
};

export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
  const userRef = doc(db, 'users', uid);
  const userSnap = await getDoc(userRef);
  
  if (userSnap.exists()) {
    return userSnap.data() as UserProfile;
  }
  return null;
};

export const updateUserProfile = async (uid: string, data: Partial<UserProfile>) => {
  const userRef = doc(db, 'users', uid);
  await updateDoc(userRef, {
    ...data,
    updatedAt: Timestamp.now()
  });
};

// Skill Listing Functions
export const createSkillListing = async (listing: Omit<SkillListing, 'id' | 'createdAt' | 'updatedAt'>) => {
  const timestamp = Timestamp.now();
  const skillListingsRef = collection(db, 'skillListings');
  const newListingRef = doc(skillListingsRef);
  
  const skillListing: SkillListing = {
    ...listing,
    id: newListingRef.id,
    createdAt: timestamp,
    updatedAt: timestamp
  };

  await setDoc(newListingRef, skillListing);
  return skillListing;
};

export const getSkillListings = async (filters?: {
  category?: string;
  level?: string;
  location?: string;
}) => {
  const skillListingsRef = collection(db, 'skillListings');
  let q = query(skillListingsRef);

  if (filters?.category && filters.category !== 'all') {
    q = query(q, where('category', '==', filters.category));
  }
  
  if (filters?.level && filters.level !== 'all') {
    q = query(q, where('level', '==', filters.level));
  }

  const querySnapshot = await getDocs(q);
  const listings: SkillListing[] = [];
  
  querySnapshot.forEach((doc) => {
    listings.push(doc.data() as SkillListing);
  });

  return listings;
};

export const getUserSkillListings = async (userId: string) => {
  const skillListingsRef = collection(db, 'skillListings');
  const q = query(skillListingsRef, where('userId', '==', userId));
  
  const querySnapshot = await getDocs(q);
  const listings: SkillListing[] = [];
  
  querySnapshot.forEach((doc) => {
    listings.push(doc.data() as SkillListing);
  });

  return listings;
};

export const updateSkillListing = async (listingId: string, data: Partial<SkillListing>) => {
  const listingRef = doc(db, 'skillListings', listingId);
  await updateDoc(listingRef, {
    ...data,
    updatedAt: Timestamp.now()
  });
};
