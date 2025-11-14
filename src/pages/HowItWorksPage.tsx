import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Users, 
  MessageSquare, 
  BookOpen,
  ArrowRight,
  CheckCircle,
  Star,
  Shield,
  Globe,
  Heart,
  Lightbulb,
  Coffee
} from "lucide-react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const HowItWorksPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-20 pb-12 bg-gradient-to-br from-accent/20 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
              How{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                SkillSwap
              </span>{" "}
              Works
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Join a global community where knowledge flows freely. Learn, teach, and grow together 
              without spending a penny – just your passion for sharing skills.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/find-skills">
                <Button variant="hero" size="lg">
                  Start Learning
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/teach">
                <Button variant="outline" size="lg">
                  Start Teaching
                  <BookOpen className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Simple Steps to Start Skill Trading
              </h2>
              <p className="text-lg text-muted-foreground">
                Get started in just a few minutes and begin your skill-sharing journey
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Step 1 */}
              <Card className="text-center bg-gradient-card border-0 relative">
                <CardContent className="p-6">
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold">
                      1
                    </div>
                  </div>
                  <div className="mt-4 mb-4">
                    <div className="inline-flex p-3 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 mb-4">
                      <Users className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">Join the Community</h3>
                  <p className="text-muted-foreground text-sm">
                    Create your free account and tell us what you can teach and what you want to learn
                  </p>
                </CardContent>
              </Card>

              {/* Step 2 */}
              <Card className="text-center bg-gradient-card border-0 relative">
                <CardContent className="p-6">
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-secondary text-secondary-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold">
                      2
                    </div>
                  </div>
                  <div className="mt-4 mb-4">
                    <div className="inline-flex p-3 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 mb-4">
                      <Search className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">Find Your Match</h3>
                  <p className="text-muted-foreground text-sm">
                    Browse skills or get matched with teachers who want to learn what you can teach
                  </p>
                </CardContent>
              </Card>

              {/* Step 3 */}
              <Card className="text-center bg-gradient-card border-0 relative">
                <CardContent className="p-6">
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold">
                      3
                    </div>
                  </div>
                  <div className="mt-4 mb-4">
                    <div className="inline-flex p-3 rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 mb-4">
                      <MessageSquare className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">Connect & Plan</h3>
                  <p className="text-muted-foreground text-sm">
                    Message each other, plan your sessions, and agree on the skill exchange terms
                  </p>
                </CardContent>
              </Card>

              {/* Step 4 */}
              <Card className="text-center bg-gradient-card border-0 relative">
                <CardContent className="p-6">
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-secondary text-secondary-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold">
                      4
                    </div>
                  </div>
                  <div className="mt-4 mb-4">
                    <div className="inline-flex p-3 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 mb-4">
                      <BookOpen className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">Learn & Teach</h3>
                  <p className="text-muted-foreground text-sm">
                    Start your skill exchange sessions and enjoy learning something new while sharing your expertise
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gradient-to-br from-accent/10 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Why Choose SkillSwap?
              </h2>
              <p className="text-lg text-muted-foreground">
                Join thousands of learners and teachers who are transforming their lives through skill sharing
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="bg-gradient-card border-0">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="inline-flex p-2 rounded-lg bg-primary/10 mr-4">
                      <Heart className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg text-foreground">Completely Free</h3>
                  </div>
                  <p className="text-muted-foreground">
                    No money changes hands. Trade skills directly with other passionate learners and teachers.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-card border-0">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="inline-flex p-2 rounded-lg bg-secondary/10 mr-4">
                      <Globe className="h-6 w-6 text-secondary" />
                    </div>
                    <h3 className="font-semibold text-lg text-foreground">Global Community</h3>
                  </div>
                  <p className="text-muted-foreground">
                    Connect with people from around the world and learn about different cultures while trading skills.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-card border-0">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="inline-flex p-2 rounded-lg bg-primary/10 mr-4">
                      <Shield className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg text-foreground">Safe & Secure</h3>
                  </div>
                  <p className="text-muted-foreground">
                    Verified profiles, reviews, and secure messaging ensure a safe learning environment for everyone.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-card border-0">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="inline-flex p-2 rounded-lg bg-secondary/10 mr-4">
                      <Lightbulb className="h-6 w-6 text-secondary" />
                    </div>
                    <h3 className="font-semibold text-lg text-foreground">Learn Anything</h3>
                  </div>
                  <p className="text-muted-foreground">
                    From programming to cooking, music to languages - explore hundreds of skill categories.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-card border-0">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="inline-flex p-2 rounded-lg bg-primary/10 mr-4">
                      <Coffee className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg text-foreground">Flexible Schedule</h3>
                  </div>
                  <p className="text-muted-foreground">
                    Learn and teach at your own pace. Schedule sessions that work for both you and your skill partner.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-card border-0">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="inline-flex p-2 rounded-lg bg-secondary/10 mr-4">
                      <Star className="h-6 w-6 text-secondary" />
                    </div>
                    <h3 className="font-semibold text-lg text-foreground">Quality Assured</h3>
                  </div>
                  <p className="text-muted-foreground">
                    Rate and review your skill partners to maintain high quality teaching and learning experiences.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-muted-foreground">
                Everything you need to know about skill swapping
              </p>
            </div>

            <div className="space-y-6">
              <Card className="bg-gradient-card border-0">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-2" />
                    How does skill trading work?
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    You offer to teach a skill you know in exchange for learning a skill you want. For example, 
                    if you can teach guitar and want to learn Spanish, you'll be matched with someone who can 
                    teach Spanish and wants to learn guitar.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-card border-0">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-2" />
                    Is SkillSwap really free?
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Yes! SkillSwap is completely free. No subscription fees, no hidden costs. We believe knowledge 
                    should be accessible to everyone. You only "pay" with your time and expertise.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-card border-0">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-2" />
                    What if I can't find someone to trade with?
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Our matching algorithm helps connect compatible skill partners. If you can't find a direct trade, 
                    you can also teach your skill to earn "skill credits" that you can use to learn from others.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-card border-0">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-2" />
                    How do I know if a teacher is qualified?
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Every teacher has a profile with their experience, reviews from previous students, and skill 
                    verification badges. You can also preview their teaching style through introduction videos.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-card border-0">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-2" />
                    Can I learn and teach multiple skills?
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Absolutely! You can list multiple skills you can teach and multiple skills you want to learn. 
                    The more skills you offer, the more opportunities you'll have for exchanges.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Ready to Start Your{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Skill Journey?
              </span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join thousands of learners and teachers already trading skills on SkillSwap
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Link to="/find-skills">
                <Button variant="hero" size="lg" className="w-full sm:w-auto">
                  Browse Skills
                  <Search className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/teach">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Share Your Skills
                  <BookOpen className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-1">10K+</div>
                <div className="text-sm text-muted-foreground">Active Members</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary mb-1">500+</div>
                <div className="text-sm text-muted-foreground">Skills Available</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-1">98%</div>
                <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HowItWorksPage;