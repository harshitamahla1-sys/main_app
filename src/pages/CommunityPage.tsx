import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Users, 
  MessageSquare, 
  Heart, 
  TrendingUp,
  Calendar,
  Award,
  BookOpen
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const CommunityPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Header Section */}
      <section className="pt-20 pb-8 bg-gradient-to-br from-accent/20 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Join Our{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Community
              </span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Connect with passionate learners and teachers from around the world. Share experiences, 
              ask questions, and grow together.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 max-w-3xl mx-auto">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-1">10K+</div>
                <div className="text-sm text-muted-foreground">Members</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary mb-1">2.5K</div>
                <div className="text-sm text-muted-foreground">Active Today</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-1">500+</div>
                <div className="text-sm text-muted-foreground">Discussions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary mb-1">150+</div>
                <div className="text-sm text-muted-foreground">Countries</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Discussions */}
      <section className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-foreground">Trending Discussions</h2>
              <Button variant="outline">
                <MessageSquare className="h-4 w-4 mr-2" />
                Start Discussion
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Discussion Card 1 */}
              <Card className="bg-gradient-card border-0 hover:shadow-card transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center">
                      <Avatar className="h-10 w-10 mr-3">
                        <AvatarImage src="/placeholder.svg" />
                        <AvatarFallback className="bg-primary text-primary-foreground">JD</AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-semibold text-foreground">Jane Doe</h4>
                        <p className="text-xs text-muted-foreground">2 hours ago</p>
                      </div>
                    </div>
                    <Badge variant="secondary">Programming</Badge>
                  </div>
                  <CardTitle className="text-lg">Best practices for teaching React to beginners?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4">
                    I'm starting to teach React and want to know what approaches work best for complete beginners...
                  </p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <MessageSquare className="h-4 w-4 mr-1" />
                      24 replies
                    </div>
                    <div className="flex items-center">
                      <Heart className="h-4 w-4 mr-1" />
                      156 likes
                    </div>
                    <div className="flex items-center">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      Trending
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Discussion Card 2 */}
              <Card className="bg-gradient-card border-0 hover:shadow-card transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center">
                      <Avatar className="h-10 w-10 mr-3">
                        <AvatarImage src="/placeholder.svg" />
                        <AvatarFallback className="bg-secondary text-secondary-foreground">MS</AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-semibold text-foreground">Maria Santos</h4>
                        <p className="text-xs text-muted-foreground">5 hours ago</p>
                      </div>
                    </div>
                    <Badge variant="secondary">Languages</Badge>
                  </div>
                  <CardTitle className="text-lg">How to stay motivated when learning a new language?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4">
                    I've been learning Spanish for 3 months but finding it hard to stay consistent...
                  </p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <MessageSquare className="h-4 w-4 mr-1" />
                      18 replies
                    </div>
                    <div className="flex items-center">
                      <Heart className="h-4 w-4 mr-1" />
                      89 likes
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Discussion Card 3 */}
              <Card className="bg-gradient-card border-0 hover:shadow-card transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center">
                      <Avatar className="h-10 w-10 mr-3">
                        <AvatarImage src="/placeholder.svg" />
                        <AvatarFallback className="bg-primary text-primary-foreground">AK</AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-semibold text-foreground">Alex Kim</h4>
                        <p className="text-xs text-muted-foreground">1 day ago</p>
                      </div>
                    </div>
                    <Badge variant="secondary">Music</Badge>
                  </div>
                  <CardTitle className="text-lg">Success story: Learned guitar in 3 months!</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4">
                    Just wanted to share my journey learning guitar through SkillSwap. Found an amazing teacher...
                  </p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <MessageSquare className="h-4 w-4 mr-1" />
                      32 replies
                    </div>
                    <div className="flex items-center">
                      <Heart className="h-4 w-4 mr-1" />
                      234 likes
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Discussion Card 4 */}
              <Card className="bg-gradient-card border-0 hover:shadow-card transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center">
                      <Avatar className="h-10 w-10 mr-3">
                        <AvatarImage src="/placeholder.svg" />
                        <AvatarFallback className="bg-secondary text-secondary-foreground">TC</AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-semibold text-foreground">Tom Chen</h4>
                        <p className="text-xs text-muted-foreground">2 days ago</p>
                      </div>
                    </div>
                    <Badge variant="secondary">Cooking</Badge>
                  </div>
                  <CardTitle className="text-lg">Looking for Italian cooking partner in NYC</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4">
                    I can teach authentic Chinese cooking and want to learn Italian cuisine. Anyone in NYC area?
                  </p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <MessageSquare className="h-4 w-4 mr-1" />
                      12 replies
                    </div>
                    <div className="flex items-center">
                      <Heart className="h-4 w-4 mr-1" />
                      45 likes
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Community Features */}
      <section className="py-12 bg-gradient-to-br from-accent/10 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
              Community Features
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-gradient-card border-0 text-center">
                <CardContent className="p-6">
                  <div className="inline-flex p-3 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 mb-4">
                    <Calendar className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">Events & Meetups</h3>
                  <p className="text-muted-foreground text-sm">
                    Join virtual and local events to connect with other learners and teachers
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-card border-0 text-center">
                <CardContent className="p-6">
                  <div className="inline-flex p-3 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 mb-4">
                    <Award className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">Achievements</h3>
                  <p className="text-muted-foreground text-sm">
                    Earn badges and recognition as you teach and learn new skills
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-card border-0 text-center">
                <CardContent className="p-6">
                  <div className="inline-flex p-3 rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 mb-4">
                    <BookOpen className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">Resource Library</h3>
                  <p className="text-muted-foreground text-sm">
                    Access shared learning materials, guides, and tips from the community
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CommunityPage;
