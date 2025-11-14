import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { 
  Music, 
  Code, 
  Languages, 
  Palette, 
  Dumbbell, 
  ChefHat, 
  Camera, 
  BookOpen,
  Briefcase,
  Heart,
  Gamepad2,
  Wrench
} from "lucide-react";

const categories = [
  {
    name: "Music",
    icon: Music,
    skills: ["Guitar", "Piano", "Vocals", "Production"],
    color: "from-purple-500 to-pink-500"
  },
  {
    name: "Programming",
    icon: Code,
    skills: ["Web Dev", "Python", "Mobile Apps", "AI/ML"],
    color: "from-blue-500 to-cyan-500"
  },
  {
    name: "Languages",
    icon: Languages,
    skills: ["Spanish", "French", "Mandarin", "Japanese"],
    color: "from-green-500 to-emerald-500"
  },
  {
    name: "Art & Design",
    icon: Palette,
    skills: ["Digital Art", "UI/UX", "Photography", "Illustration"],
    color: "from-orange-500 to-red-500"
  },
  {
    name: "Fitness",
    icon: Dumbbell,
    skills: ["Yoga", "Personal Training", "Dance", "Martial Arts"],
    color: "from-teal-500 to-green-500"
  },
  {
    name: "Cooking",
    icon: ChefHat,
    skills: ["Italian", "Baking", "Vegan", "Asian Cuisine"],
    color: "from-yellow-500 to-orange-500"
  },
  {
    name: "Photography",
    icon: Camera,
    skills: ["Portrait", "Landscape", "Street", "Editing"],
    color: "from-indigo-500 to-purple-500"
  },
  {
    name: "Writing",
    icon: BookOpen,
    skills: ["Creative Writing", "Copywriting", "Blogging", "Poetry"],
    color: "from-pink-500 to-rose-500"
  },
  {
    name: "Business",
    icon: Briefcase,
    skills: ["Marketing", "Sales", "Finance", "Leadership"],
    color: "from-gray-500 to-slate-500"
  },
  {
    name: "Wellness",
    icon: Heart,
    skills: ["Meditation", "Therapy", "Nutrition", "Mindfulness"],
    color: "from-rose-500 to-pink-500"
  },
  {
    name: "Gaming",
    icon: Gamepad2,
    skills: ["Game Design", "Streaming", "Esports", "Development"],
    color: "from-violet-500 to-purple-500"
  },
  {
    name: "DIY & Crafts",
    icon: Wrench,
    skills: ["Woodworking", "Electronics", "Sewing", "Gardening"],
    color: "from-amber-500 to-yellow-500"
  }
];

const SkillCategories = () => {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Explore Skill Categories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From creative arts to technical skills, discover thousands of learning opportunities 
            across diverse categories. What will you master next?
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link key={category.name} to={`/find-skills?category=${category.name.toLowerCase()}`}>
                <Card 
                  className="group cursor-pointer transition-all duration-300 hover:shadow-card hover:-translate-y-2 bg-gradient-card border-0"
                >
                <CardContent className="p-6 text-center">
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${category.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">
                    {category.name}
                  </h3>
                  <div className="flex flex-wrap gap-1 justify-center">
                    {category.skills.map((skill, index) => (
                      <span 
                        key={skill}
                        className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 text-sm text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Explore {category.name} →
                  </div>
                </CardContent>
              </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillCategories;