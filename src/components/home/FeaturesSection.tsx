import { 
  Video, 
  Award, 
  Clock, 
  Users, 
  Laptop, 
  MessageCircle,
  Sparkles,
  Globe
} from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: Video,
      title: "Expert-Led Video Courses",
      description: "Learn from industry professionals with HD video lessons, practical projects, and real-world examples.",
      color: "primary"
    },
    {
      icon: Award,
      title: "Verified Certificates",
      description: "Earn recognized certificates upon completion to showcase your achievements to employers.",
      color: "accent"
    },
    {
      icon: Clock,
      title: "Learn at Your Pace",
      description: "Access content 24/7. Study whenever and wherever works best for you with lifetime access.",
      color: "success"
    },
    {
      icon: Users,
      title: "Community Support",
      description: "Join a vibrant community of learners. Collaborate, discuss, and grow together.",
      color: "info"
    },
    {
      icon: Laptop,
      title: "Hands-On Projects",
      description: "Apply what you learn with practical projects that build real portfolio pieces.",
      color: "warning"
    },
    {
      icon: MessageCircle,
      title: "Instructor Q&A",
      description: "Get your questions answered directly by instructors and teaching assistants.",
      color: "primary"
    },
    {
      icon: Sparkles,
      title: "AI-Powered Learning",
      description: "Personalized recommendations and learning paths tailored to your goals and progress.",
      color: "accent"
    },
    {
      icon: Globe,
      title: "Global Access",
      description: "Learn in your language with courses available in 50+ languages worldwide.",
      color: "info"
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, string> = {
      primary: "bg-primary/10 text-primary",
      accent: "bg-accent/10 text-accent",
      success: "bg-success/10 text-success",
      info: "bg-info/10 text-info",
      warning: "bg-warning/10 text-warning",
    };
    return colors[color] || colors.primary;
  };

  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Everything You Need to{" "}
            <span className="text-gradient">Succeed</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Our platform is designed to provide the best learning experience with 
            cutting-edge features that help you achieve your goals.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-card transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className={`h-12 w-12 rounded-xl ${getColorClasses(feature.color)} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="h-6 w-6" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>

              {/* Hover Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
