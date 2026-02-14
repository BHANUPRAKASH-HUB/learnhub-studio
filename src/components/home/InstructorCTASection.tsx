import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, DollarSign, Users, Globe, Award } from "lucide-react";

const InstructorCTASection = () => {
  const benefits = [
    {
      icon: DollarSign,
      title: "Earn Money",
      description: "Get paid every time a student enrolls in your course"
    },
    {
      icon: Users,
      title: "Reach Millions",
      description: "Access our global community of 50M+ learners"
    },
    {
      icon: Globe,
      title: "Teach Anywhere",
      description: "Create and manage your courses from any device"
    },
    {
      icon: Award,
      title: "Get Support",
      description: "Our team helps you create high-quality content"
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
                Become an Instructor
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Share Your Knowledge,{" "}
                <span className="text-gradient">Inspire Millions</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Turn your expertise into income. Create courses, build your brand, and 
                help students achieve their goals while earning passive income.
              </p>
            </div>

            {/* Benefits Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="flex gap-4">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <Link to="/teach">
              <Button variant="hero" size="lg">
                Start Teaching Today
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="relative bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 lg:p-12">
              {/* Stats Cards */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-card rounded-xl p-6 shadow-card">
                  <p className="text-3xl font-bold text-primary">$2M+</p>
                  <p className="text-sm text-muted-foreground">Paid to instructors monthly</p>
                </div>
                <div className="bg-card rounded-xl p-6 shadow-card">
                  <p className="text-3xl font-bold text-accent">50K+</p>
                  <p className="text-sm text-muted-foreground">Active instructors</p>
                </div>
                <div className="bg-card rounded-xl p-6 shadow-card">
                  <p className="text-3xl font-bold text-success">180+</p>
                  <p className="text-sm text-muted-foreground">Countries reached</p>
                </div>
                <div className="bg-card rounded-xl p-6 shadow-card">
                  <p className="text-3xl font-bold text-info">24/7</p>
                  <p className="text-sm text-muted-foreground">Instructor support</p>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -top-4 -right-4 bg-accent text-accent-foreground rounded-full px-4 py-2 text-sm font-semibold shadow-lg animate-bounce-subtle">
                Top rated platform ⭐
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InstructorCTASection;
