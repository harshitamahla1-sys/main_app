import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { getUserProfile, createUserProfile } from "@/services/userService";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import { Loader2, CheckCircle, XCircle } from "lucide-react";

const FirestoreTestPage = () => {
  const { currentUser } = useAuth();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const fetchProfile = async () => {
    if (!currentUser) {
      setError("Please sign in first");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const userProfile = await getUserProfile(currentUser.uid);
      setProfile(userProfile);
      if (userProfile) {
        setSuccess("Profile found in Firestore!");
      } else {
        setError("Profile not found in Firestore");
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const createProfile = async () => {
    if (!currentUser) {
      setError("Please sign in first");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      await createUserProfile(currentUser.uid, {
        email: currentUser.email || '',
        displayName: currentUser.displayName || 'User',
        photoURL: currentUser.photoURL || undefined,
        skillsToTeach: ['React', 'TypeScript'],
        skillsToLearn: ['Python', 'Photography']
      });
      setSuccess("Profile created successfully!");
      await fetchProfile();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (currentUser) {
      fetchProfile();
    }
  }, [currentUser]);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Firestore Connection Test</h1>

          {/* Auth Status */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Authentication Status</CardTitle>
            </CardHeader>
            <CardContent>
              {currentUser ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="font-medium">Signed In</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <p><strong>UID:</strong> {currentUser.uid}</p>
                    <p><strong>Email:</strong> {currentUser.email}</p>
                    <p><strong>Display Name:</strong> {currentUser.displayName || 'Not set'}</p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <XCircle className="h-5 w-5 text-red-500" />
                  <span>Not signed in. Please sign in to test Firestore.</span>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Firestore Profile */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Firestore User Profile</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-2">
                  <Button onClick={fetchProfile} disabled={loading || !currentUser}>
                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Fetch Profile
                  </Button>
                  <Button onClick={createProfile} disabled={loading || !currentUser} variant="outline">
                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Create Profile
                  </Button>
                </div>

                {error && (
                  <div className="p-4 bg-destructive/10 text-destructive rounded-lg flex items-start gap-2">
                    <XCircle className="h-5 w-5 mt-0.5" />
                    <div>
                      <p className="font-medium">Error</p>
                      <p className="text-sm">{error}</p>
                    </div>
                  </div>
                )}

                {success && (
                  <div className="p-4 bg-green-500/10 text-green-700 dark:text-green-400 rounded-lg flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 mt-0.5" />
                    <div>
                      <p className="font-medium">Success</p>
                      <p className="text-sm">{success}</p>
                    </div>
                  </div>
                )}

                {profile && (
                  <div className="p-4 bg-muted rounded-lg">
                    <h3 className="font-semibold mb-2">Profile Data:</h3>
                    <pre className="text-xs overflow-auto">
                      {JSON.stringify(profile, null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Instructions */}
          <Card>
            <CardHeader>
              <CardTitle>How to Use</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="list-decimal list-inside space-y-2 text-sm">
                <li>Make sure you're signed in (use the navigation menu)</li>
                <li>Click "Fetch Profile" to check if your profile exists in Firestore</li>
                <li>If profile doesn't exist, click "Create Profile" to create one</li>
                <li>Go to Firebase Console → Firestore Database to see the "users" collection</li>
                <li>New signups will automatically create profiles now</li>
              </ol>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default FirestoreTestPage;
