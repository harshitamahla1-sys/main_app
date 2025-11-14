import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Mail, 
  MapPin, 
  Phone,
  Heart 
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <span className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                SkillSwap
              </span>
            </div>
            <p className="text-background/80 mb-6 max-w-md">
              Connect, learn, and grow with people worldwide. Trade your skills for new knowledge 
              and build meaningful relationships in our global learning community.
            </p>
            
            {/* Newsletter */}
            <div className="max-w-md">
              <h4 className="font-semibold mb-3">Stay Updated</h4>
              <div className="flex gap-2">
                <Input 
                  placeholder="Your email address"
                  className="bg-background/10 border-background/20 text-background placeholder:text-background/60"
                />
                <Button variant="secondary">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Platform</h4>
            <div className="space-y-3">
              <a href="#" className="block text-background/80 hover:text-background transition-colors">
                Find Skills
              </a>
              <a href="#" className="block text-background/80 hover:text-background transition-colors">
                Teach Skills
              </a>
              <a href="#" className="block text-background/80 hover:text-background transition-colors">
                Community
              </a>
              <a href="#" className="block text-background/80 hover:text-background transition-colors">
                Success Stories
              </a>
              <a href="#" className="block text-background/80 hover:text-background transition-colors">
                How it Works
              </a>
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <div className="space-y-3">
              <a href="#" className="block text-background/80 hover:text-background transition-colors">
                Help Center
              </a>
              <a href="#" className="block text-background/80 hover:text-background transition-colors">
                Safety Guidelines
              </a>
              <a href="#" className="block text-background/80 hover:text-background transition-colors">
                Terms of Service
              </a>
              <a href="#" className="block text-background/80 hover:text-background transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="block text-background/80 hover:text-background transition-colors">
                Contact Us
              </a>
            </div>

            {/* Contact Info */}
            <div className="mt-6 space-y-2">
              <div className="flex items-center text-sm text-background/80">
                <Mail className="h-4 w-4 mr-2" />
                support@skillswap.com
              </div>
              <div className="flex items-center text-sm text-background/80">
                <Phone className="h-4 w-4 mr-2" />
                +1 (555) 123-4567
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-background/20" />

        {/* Bottom section */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center text-sm text-background/80 mb-4 md:mb-0">
            <span>Made with</span>
            <Heart className="h-4 w-4 mx-1 fill-red-500 text-red-500" />
            <span>for the learning community</span>
          </div>
          
          {/* Social Links */}
          <div className="flex space-x-4">
            <Button variant="ghost" size="icon" className="text-background/80 hover:text-background hover:bg-background/10">
              <Facebook className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-background/80 hover:text-background hover:bg-background/10">
              <Twitter className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-background/80 hover:text-background hover:bg-background/10">
              <Instagram className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-background/80 hover:text-background hover:bg-background/10">
              <Linkedin className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="text-center text-sm text-background/60 mt-6">
          © 2024 SkillSwap. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;