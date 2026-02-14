import { Link } from "react-router-dom";
import { 
  Code, 
  Palette, 
  TrendingUp, 
  Camera, 
  Music, 
  Briefcase,
  HeartPulse,
  Languages,
  ArrowRight
} from "lucide-react";

const CategoriesSection = () => {
  const categories = [
    {
      icon: Code,
      name: "Development",
      courses: "15,400+",
      gradient: "from-blue-500 to-indigo-600",
      path: "/courses?category=development"
    },
    {
      icon: Briefcase,
      name: "Business",
      courses: "8,200+",
      gradient: "from-emerald-500 to-teal-600",
      path: "/courses?category=business"
    },
    {
      icon: Palette,
      name: "Design",
      courses: "6,800+",
      gradient: "from-pink-500 to-rose-600",
      path: "/courses?category=design"
    },
    {
      icon: TrendingUp,
      name: "Marketing",
      courses: "4,500+",
      gradient: "from-orange-500 to-amber-600",
      path: "/courses?category=marketing"
    },
    {
      icon: Camera,
      name: "Photography",
      courses: "3,200+",
      gradient: "from-purple-500 to-violet-600",
      path: "/courses?category=photography"
    },
    {
      icon: Music,
      name: "Music",
      courses: "2,800+",
      gradient: "from-cyan-500 to-blue-600",
      path: "/courses?category=music"
    },
    {
      icon: HeartPulse,
      name: "Health & Fitness",
      courses: "2,400+",
      gradient: "from-red-500 to-pink-600",
      path: "/courses?category=health"
    },
    {
      icon: Languages,
      name: "Languages",
      courses: "1,900+",
      gradient: "from-yellow-500 to-orange-600",
      path: "/courses?category=languages"
    },
  ];

  return (
    <section className="py-20 lg:py-28 gradient-subtle">
      <div className="container">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Explore Categories
            </span>
            <h2 className="text-3xl md:text-4xl font-bold">
              Find Your Path to Success
            </h2>
          </div>
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
          >
            Browse All Courses
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
          {categories.map((category, index) => (
            <Link
              key={category.name}
              to={category.path}
              className="group relative p-6 rounded-2xl bg-card border border-border/50 hover:border-transparent hover:shadow-card-hover transition-all duration-300 overflow-hidden"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {/* Background Gradient on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              
              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <div className={`h-14 w-14 rounded-xl bg-gradient-to-br ${category.gradient} flex items-center justify-center mb-4 shadow-lg group-hover:bg-white/20 transition-colors duration-300`}>
                  <category.icon className="h-7 w-7 text-white" />
                </div>

                {/* Text */}
                <h3 className="text-lg font-semibold mb-1 group-hover:text-white transition-colors">
                  {category.name}
                </h3>
                <p className="text-sm text-muted-foreground group-hover:text-white/80 transition-colors">
                  {category.courses} courses
                </p>

                {/* Arrow */}
                <ArrowRight className="absolute bottom-6 right-6 h-5 w-5 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:text-white transition-all duration-300 transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
