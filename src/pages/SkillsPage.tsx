import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Search, 
  Filter, 
  MapPin, 
  Clock, 
  Star,
  Users,
  Video,
  MessageSquare,
  SlidersHorizontal
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useMemo } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const mockSkills = [
  {
    id: 1,
    title: "Learn Spanish Conversation",
    teacher: {
      name: "Maria Rodriguez",
      avatar: "/placeholder.svg",
      initials: "MR",
      rating: 4.9,
      totalReviews: 127
    },
    category: "Languages",
    level: "Beginner",
    duration: "1 hour",
    location: "Online",
    description: "Native Spanish speaker offering conversational practice. I'll help you build confidence in speaking Spanish through engaging conversations about daily life, culture, and travel.",
    wantsToLearn: ["Web Design", "Photography"],
    tags: ["Conversational", "Cultural Exchange", "Beginner Friendly"]
  },
  {
    id: 2,
    title: "Guitar Lessons for Beginners",
    teacher: {
      name: "Alex Johnson",
      avatar: "/placeholder.svg", 
      initials: "AJ",
      rating: 4.8,
      totalReviews: 89
    },
    category: "Music",
    level: "Beginner",
    duration: "45 mins",
    location: "Local • San Francisco",
    description: "Learn acoustic guitar from scratch! I'll teach you chords, strumming patterns, and your first songs. Perfect for complete beginners who want to start their musical journey.",
    wantsToLearn: ["Cooking", "Italian"],
    tags: ["Acoustic Guitar", "Music Theory", "Song Playing"]
  },
  {
    id: 3,
    title: "React & Web Development",
    teacher: {
      name: "Sarah Kim",
      avatar: "/placeholder.svg",
      initials: "SK", 
      rating: 5.0,
      totalReviews: 156
    },
    category: "Programming",
    level: "Intermediate",
    duration: "2 hours",
    location: "Online",
    description: "Frontend developer with 5 years experience. I'll teach you modern React, hooks, state management, and help you build real projects for your portfolio.",
    wantsToLearn: ["Piano", "French"],
    tags: ["React", "JavaScript", "Portfolio Building"]
  },
  {
    id: 4,
    title: "Digital Photography Basics",
    teacher: {
      name: "Mike Chen",
      avatar: "/placeholder.svg",
      initials: "MC",
      rating: 4.7,
      totalReviews: 203
    },
    category: "Photography",
    level: "Beginner",
    duration: "1.5 hours", 
    location: "Local • New York",
    description: "Professional photographer teaching composition, lighting, and camera settings. We'll practice with your camera (DSLR or mirrorless) in various lighting conditions.",
    wantsToLearn: ["Marketing", "Business"],
    tags: ["DSLR", "Composition", "Lighting"]
  },
  {
    id: 5,
    title: "Yoga & Mindfulness Practice",
    teacher: {
      name: "Emma Thompson",
      avatar: "/placeholder.svg",
      initials: "ET",
      rating: 4.9,
      totalReviews: 174
    },
    category: "Fitness",
    level: "All Levels",
    duration: "1 hour",
    location: "Online",
    description: "Certified yoga instructor offering gentle flows and mindfulness techniques. Perfect for stress relief and building flexibility. All experience levels welcome.",
    wantsToLearn: ["Graphic Design", "Spanish"],
    tags: ["Hatha Yoga", "Meditation", "Stress Relief"]
  },
  {
    id: 6,
    title: "Italian Cooking Masterclass",
    teacher: {
      name: "Giuseppe Rossi",
      avatar: "/placeholder.svg",
      initials: "GR", 
      rating: 4.8,
      totalReviews: 91
    },
    category: "Cooking",
    level: "Intermediate",
    duration: "2 hours",
    location: "Local • Chicago",
    description: "Learn authentic Italian recipes passed down through generations. We'll make fresh pasta, perfect sauces, and traditional desserts in my home kitchen.",
    wantsToLearn: ["English", "Photography"],
    tags: ["Authentic Recipes", "Pasta Making", "Traditional"]
  }
];

const SkillsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLevel, setSelectedLevel] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [showFilters, setShowFilters] = useState(false);

  // Filter skills based on search and filters
  const filteredSkills = useMemo(() => {
    return mockSkills.filter(skill => {
      const matchesSearch = searchQuery === "" || 
        skill.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesCategory = selectedCategory === "all" || 
        skill.category.toLowerCase() === selectedCategory;
      
      const matchesLevel = selectedLevel === "all" || 
        skill.level.toLowerCase() === selectedLevel.toLowerCase();
      
      const matchesLocation = selectedLocation === "all" ||
        (selectedLocation === "online" && skill.location.toLowerCase().includes("online")) ||
        (selectedLocation === "local" && !skill.location.toLowerCase().includes("online"));
      
      return matchesSearch && matchesCategory && matchesLevel && matchesLocation;
    });
  }, [searchQuery, selectedCategory, selectedLevel, selectedLocation]);

  const categories = ["all", "languages", "music", "programming", "photography", "fitness", "cooking"];
  const levels = ["all", "beginner", "intermediate", "advanced"];
  const locations = ["all", "online", "local"];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Header Section */}
      <section className="pt-20 pb-8 bg-gradient-to-br from-accent/20 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-8">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Find Your Perfect{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Skill Partner
              </span>
            </h1>
            <p className="text-lg text-muted-foreground mb-6">
              Browse thousands of skills and connect with passionate teachers ready to trade knowledge
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-6">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input 
                  placeholder="Search for skills, categories, or teachers..."
                  className="pl-12 pr-16 h-12 text-base rounded-xl border-2 focus:border-primary"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <SlidersHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Advanced Filters */}
            {showFilters && (
              <div className="max-w-4xl mx-auto mb-6 p-4 bg-gradient-card rounded-xl border">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Category</label>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map(category => (
                          <SelectItem key={category} value={category}>
                            {category.charAt(0).toUpperCase() + category.slice(1)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Level</label>
                    <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {levels.map(level => (
                          <SelectItem key={level} value={level}>
                            {level.charAt(0).toUpperCase() + level.slice(1)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Location</label>
                    <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {locations.map(location => (
                          <SelectItem key={location} value={location}>
                            {location.charAt(0).toUpperCase() + location.slice(1)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            )}

            {/* Quick Filters */}
            <div className="flex flex-wrap gap-2 justify-center mb-4">
              <Badge 
                variant={selectedCategory === "all" ? "default" : "secondary"} 
                className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                onClick={() => setSelectedCategory("all")}
              >
                All Categories
              </Badge>
              <Badge 
                variant={selectedLocation === "online" ? "default" : "outline"} 
                className="cursor-pointer hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
                onClick={() => setSelectedLocation("online")}
              >
                Online Only
              </Badge>
              <Badge 
                variant={selectedLocation === "local" ? "default" : "outline"} 
                className="cursor-pointer hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
                onClick={() => setSelectedLocation("local")}
              >
                Local
              </Badge>
              <Badge 
                variant={selectedLevel === "beginner" ? "default" : "outline"} 
                className="cursor-pointer hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
                onClick={() => setSelectedLevel("beginner")}
              >
                Beginner Friendly
              </Badge>
            </div>

            {/* Results Count */}
            <div className="text-center text-muted-foreground mb-6">
              Showing {filteredSkills.length} of {mockSkills.length} skills
            </div>
          </div>
        </div>
      </section>

      {/* Skills Grid */}
      <section className="py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSkills.length > 0 ? (
              filteredSkills.map((skill) => (
              <Card 
                key={skill.id}
                className="group cursor-pointer transition-all duration-300 hover:shadow-card hover:-translate-y-1 bg-gradient-card border-0"
              >
                <CardContent className="p-6">
                  {/* Teacher Info */}
                  <div className="flex items-center mb-4">
                    <Avatar className="h-12 w-12 mr-3">
                      <AvatarImage src={skill.teacher.avatar} alt={skill.teacher.name} />
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {skill.teacher.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">{skill.teacher.name}</h4>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" />
                        {skill.teacher.rating} ({skill.teacher.totalReviews})
                      </div>
                    </div>
                  </div>

                  {/* Skill Title */}
                  <h3 className="font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                    {skill.title}
                  </h3>

                  {/* Skill Details */}
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {skill.duration}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {skill.location}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-foreground mb-4 line-clamp-3 text-sm">
                    {skill.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {skill.tags.map((tag, index) => (
                      <Badge 
                        key={index}
                        variant="outline" 
                        className="text-xs"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Wants to Learn */}
                  <div className="bg-gradient-to-r from-secondary/10 to-primary/10 rounded-lg p-3 mb-4">
                    <p className="text-xs font-medium text-muted-foreground mb-1">Wants to learn:</p>
                    <div className="flex gap-1">
                      {skill.wantsToLearn.map((want, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {want}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Button className="flex-1" size="sm">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Connect
                    </Button>
                    <Button variant="outline" size="sm">
                      <Video className="h-4 w-4 mr-2" />
                      Preview
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
            ) : (
              <div className="col-span-full text-center py-12">
                <div className="text-muted-foreground mb-4">
                  <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p className="text-lg font-medium">No skills found</p>
                  <p className="text-sm">Try adjusting your search or filters</p>
                </div>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                    setSelectedLevel("all");
                    setSelectedLocation("all");
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Load More Skills
              <Users className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SkillsPage;