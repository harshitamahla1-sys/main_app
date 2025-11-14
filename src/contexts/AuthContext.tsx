import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import {
  User,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup
} from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { createUserProfile, getUserProfile } from '@/services/userService';

interface AuthContextType {
  currentUser: User | null;
  loading: boolean;
  signup: (email: string, password: string, displayName: string, skillsToTeach?: string[], skillsToLearn?: string[]) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  loginWithGoogle: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const signup = async (email: string, password: string, displayName: string, skillsToTeach: string[] = [], skillsToLearn: string[] = []) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    if (userCredential.user) {
      await updateProfile(userCredential.user, { displayName });
      
      // Create user profile in Firestore
      const profileData: any = {
        email: userCredential.user.email || email,
        displayName: displayName,
        skillsToTeach: skillsToTeach,
        skillsToLearn: skillsToLearn
      };
      
      // Only add photoURL if it exists
      if (userCredential.user.photoURL) {
        profileData.photoURL = userCredential.user.photoURL;
      }
      
      await createUserProfile(userCredential.user.uid, profileData);
    }
  };

  const login = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
  };

  const logout = async () => {
    await signOut(auth);
  };

  const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    const userCredential = await signInWithPopup(auth, provider);
    
    // Check if user profile exists, if not create it
    if (userCredential.user) {
      const existingProfile = await getUserProfile(userCredential.user.uid);
      
      if (!existingProfile) {
        const profileData: any = {
          email: userCredential.user.email || '',
          displayName: userCredential.user.displayName || 'User',
          skillsToTeach: [],
          skillsToLearn: []
        };
        
        // Only add photoURL if it exists
        if (userCredential.user.photoURL) {
          profileData.photoURL = userCredential.user.photoURL;
        }
        
        await createUserProfile(userCredential.user.uid, profileData);
      }
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value: AuthContextType = {
    currentUser,
    loading,
    signup,
    login,
    logout,
    loginWithGoogle
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
