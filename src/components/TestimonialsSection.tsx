import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    avatar: "/placeholder.svg",
    initials: "SC",
    skill: "Learned Spanish • Taught Web Design",
    rating: 5,
    text: "I traded my web design skills for Spanish lessons with Maria. In 3 months, I went from zero to having conversations in Spanish! The personal connection made learning so much more engaging than any app.",
    location: "San Francisco, USA"
  },
  {
    name: "Ahmed Hassan",
    avatar: "/placeholder.svg",
    initials: "AH", 
    skill: "Learned Guitar • Taught Arabic",
    rating: 5,
    text: "Teaching Arabic while learning guitar was incredible. Not only did I save money, but I made a genuine friend. We still practice together weekly via video calls.",
    location: "Cairo, Egypt"
  },
  {
    name: "Emily Rodriguez",
    avatar: "/placeholder.svg",
    initials: "ER",
    skill: "Learned Coding • Taught Photography",
    rating: 5,
    text: "The skill swap community is amazing! I helped someone master portrait photography while they taught me Python. Now I'm building my own apps and side projects.",
    location: "Mexico City, Mexico"
  },
  {
    name: "James Wilson",
    avatar: "/placeholder.svg", 
    initials: "JW",
    skill: "Learned Cooking • Taught Marketing",
    rating: 5,
    text: "Exchanged marketing expertise for cooking lessons. Best decision ever! I can now cook restaurant-quality meals and helped someone grow their business by 200%.",
    location: "London, UK"
  },
  {
    name: "Priya Patel",
    avatar: "/placeholder.svg",
    initials: "PP",
    skill: "Learned Yoga • Taught Data Science",
    rating: 5,
    text: "The flexibility to learn at my own pace while teaching others was perfect. I found balance through yoga while helping someone transition into data science.",
    location: "Mumbai, India"
  },
  {
    name: "Carlos Silva",
    avatar: "/placeholder.svg",
    initials: "CS",
    skill: "Learned Music Production • Taught Portuguese",
    rating: 5,
    text: "Connected with a music producer who wanted to learn Portuguese. We created an amazing song together while I learned music production. Pure magic!",
    location: "São Paulo, Brazil"
  }
];

const TestimonialsSection = () => {
  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Success Stories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real people sharing real skills and building lasting connections. 
            See how skill swapping has transformed lives around the world.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="group hover:shadow-card transition-all duration-300 hover:-translate-y-1 bg-background border-0"
            >
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Avatar className="h-12 w-12 mr-4">
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                  <Quote className="h-6 w-6 text-primary/30" />
                </div>

                <div className="flex items-center mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <p className="text-foreground mb-4 line-clamp-3">
                  "{testimonial.text}"
                </p>

                <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl p-3">
                  <p className="text-sm font-medium text-primary">
                    {testimonial.skill}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;