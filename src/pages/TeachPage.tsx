import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  BookOpen, 
  Users, 
  Clock, 
  MapPin, 
  Plus, 
  X,
  Star,
  Award,
  Loader2
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { createSkillListing } from "@/services/userService";
import { useToast } from "@/hooks/use-toast";

const skillCategories = [
  "Programming", "Languages", "Music", "Art & Design", "Fitness", 
  "Cooking", "Photography", "Writing", "Business", "Wellness", 
  "Gaming", "DIY & Crafts"
];

const skillLevels = ["Beginner", "Intermediate", "Advanced", "Expert"];

const TeachPage = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  
  // Form state
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState("");
  const [duration, setDuration] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [timezone, setTimezone] = useState("");
  const [availability, setAvailability] = useState("");
  const [preferences, setPreferences] = useState("");
  
  const [skillTags, setSkillTags] = useState<string[]>([]);
  const [wantToLearn, setWantToLearn] = useState<string[]>([]);
  const [currentTag, setCurrentTag] = useState("");
  const [currentWant, setCurrentWant] = useState("");

  const addSkillTag = () => {
    if (currentTag.trim() && !skillTags.includes(currentTag.trim())) {
      setSkillTags([...skillTags, currentTag.trim()]);
      setCurrentTag("");
    }
  };

  const removeSkillTag = (tag: string) => {
    setSkillTags(skillTags.filter(t => t !== tag));
  };

  const addWantToLearn = () => {
    if (currentWant.trim() && !wantToLearn.includes(currentWant.trim())) {
      setWantToLearn([...wantToLearn, currentWant.trim()]);
      setCurrentWant("");
    }
  };

  const removeWantToLearn = (want: string) => {
    setWantToLearn(wantToLearn.filter(w => w !== want));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if user is logged in
    if (!currentUser) {
      toast({
        title: "Authentication required",
        description: "Please sign in to create a skill listing.",
        variant: "destructive",
      });
      return;
    }

    // Validate required fields
    if (!title || !category || !level || !duration || !location || !description) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      await createSkillListing({
        userId: currentUser.uid,
        title,
        category,
        level,
        duration,
        location,
        description,
        tags: skillTags,
        wantsToLearn: wantToLearn,
        availability,
        timezone,
        preferences,
      });

      toast({
        title: "Success!",
        description: "Your skill listing has been published.",
      });

      // Reset form
      setTitle("");
      setCategory("");
      setLevel("");
      setDuration("");
      setLocation("");
      setDescription("");
      setTimezone("");
      setAvailability("");
      setPreferences("");
      setSkillTags([]);
      setWantToLearn([]);

      // Navigate to skills page
      setTimeout(() => navigate("/find-skills"), 1500);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to create skill listing. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Header Section */}
      <section className="pt-20 pb-8 bg-gradient-to-br from-accent/20 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Share Your{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Skills
              </span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Create a skill listing and connect with eager learners. Teaching is the best way to learn!
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-1">500+</div>
                <div className="text-sm text-muted-foreground">Active Teachers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary mb-1">10K+</div>
                <div className="text-sm text-muted-foreground">Skills Exchanged</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-1">4.9★</div>
                <div className="text-sm text-muted-foreground">Avg Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* Basic Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BookOpen className="h-5 w-5 mr-2 text-primary" />
                    Basic Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="skillTitle">Skill Title *</Label>
                      <Input 
                        id="skillTitle"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g., Guitar Lessons for Beginners"
                        required
                        disabled={loading}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="category">Category *</Label>
                      <Select value={category} onValueChange={setCategory} disabled={loading}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                        <SelectContent>
                          {skillCategories.map((category) => (
                            <SelectItem key={category} value={category.toLowerCase()}>
                              {category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="level">Skill Level *</Label>
                      <Select value={level} onValueChange={setLevel} disabled={loading}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select level" />
                        </SelectTrigger>
                        <SelectContent>
                          {skillLevels.map((level) => (
                            <SelectItem key={level} value={level.toLowerCase()}>
                              {level}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="duration">Session Duration *</Label>
                      <Select value={duration} onValueChange={setDuration} disabled={loading}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select duration" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="30min">30 minutes</SelectItem>
                          <SelectItem value="45min">45 minutes</SelectItem>
                          <SelectItem value="1hour">1 hour</SelectItem>
                          <SelectItem value="1.5hour">1.5 hours</SelectItem>
                          <SelectItem value="2hour">2 hours</SelectItem>
                          <SelectItem value="flexible">Flexible</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location">Location *</Label>
                      <Select value={location} onValueChange={setLocation} disabled={loading}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select location" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="online">Online</SelectItem>
                          <SelectItem value="local">Local/In-Person</SelectItem>
                          <SelectItem value="both">Both Options</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description *</Label>
                    <Textarea 
                      id="description"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Describe what you'll teach, your experience, and what students can expect to learn..."
                      rows={4}
                      required
                      disabled={loading}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Skills & Tags */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Award className="h-5 w-5 mr-2 text-secondary" />
                    Skills & Tags
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>Skill Tags</Label>
                    <div className="flex gap-2">
                      <Input 
                        value={currentTag}
                        onChange={(e) => setCurrentTag(e.target.value)}
                        placeholder="Add relevant tags (e.g., beginner-friendly, practical)"
                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkillTag())}
                      />
                      <Button type="button" onClick={addSkillTag} variant="outline">
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {skillTags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="flex items-center gap-1">
                          {tag}
                          <X 
                            className="h-3 w-3 cursor-pointer hover:text-destructive" 
                            onClick={() => removeSkillTag(tag)}
                          />
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <Label>What I Want to Learn</Label>
                    <p className="text-sm text-muted-foreground">
                      List skills you'd like to learn in exchange for teaching your skill
                    </p>
                    <div className="flex gap-2">
                      <Input 
                        value={currentWant}
                        onChange={(e) => setCurrentWant(e.target.value)}
                        placeholder="Skills you want to learn (e.g., photography, cooking)"
                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addWantToLearn())}
                      />
                      <Button type="button" onClick={addWantToLearn} variant="outline">
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {wantToLearn.map((want) => (
                        <Badge key={want} variant="outline" className="flex items-center gap-1">
                          {want}
                          <X 
                            className="h-3 w-3 cursor-pointer hover:text-destructive" 
                            onClick={() => removeWantToLearn(want)}
                          />
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Availability */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Clock className="h-5 w-5 mr-2 text-primary" />
                    Availability & Preferences
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="timezone">Time Zone</Label>
                      <Input 
                        id="timezone"
                        value={timezone}
                        onChange={(e) => setTimezone(e.target.value)}
                        placeholder="e.g., UTC-5 (EST)"
                        disabled={loading}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="availability">General Availability</Label>
                      <Input 
                        id="availability"
                        value={availability}
                        onChange={(e) => setAvailability(e.target.value)}
                        placeholder="e.g., Weekends, Evenings"
                        disabled={loading}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="preferences">Teaching Preferences</Label>
                    <Textarea 
                      id="preferences"
                      value={preferences}
                      onChange={(e) => setPreferences(e.target.value)}
                      placeholder="Any specific preferences, requirements, or additional information..."
                      rows={3}
                      disabled={loading}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Submit */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button type="button" variant="outline" size="lg" className="w-full sm:w-auto">
                  Save as Draft
                </Button>
                <Button type="submit" variant="hero" size="lg" className="w-full sm:w-auto" disabled={loading}>
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {loading ? "Publishing..." : "Publish Skill Listing"}
                  {!loading && <Users className="ml-2 h-4 w-4" />}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TeachPage;