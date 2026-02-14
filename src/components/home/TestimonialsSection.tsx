import { Star, Quote } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Chen",
      role: "Software Developer at Google",
      avatar: "SC",
      content: "EduFlow transformed my career. I went from knowing nothing about coding to landing my dream job at Google in just 8 months. The courses are incredibly well-structured and the instructors are world-class.",
      rating: 5,
      course: "Web Development Bootcamp"
    },
    {
      id: 2,
      name: "Marcus Johnson",
      role: "UX Designer at Airbnb",
      avatar: "MJ",
      content: "The design courses on EduFlow are exceptional. The hands-on projects helped me build a portfolio that impressed hiring managers. I couldn't recommend it more highly.",
      rating: 5,
      course: "UI/UX Design Masterclass"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Data Scientist at Netflix",
      avatar: "ER",
      content: "The machine learning courses were exactly what I needed to transition into data science. The instructors explain complex concepts in a way that's easy to understand and apply.",
      rating: 5,
      course: "Machine Learning A-Z"
    },
  ];

  return (
    <section className="py-20 lg:py-28 gradient-subtle overflow-hidden">
      <div className="container">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Success Stories
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Join Millions of{" "}
            <span className="text-gradient">Happy Learners</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Discover how EduFlow has helped students and professionals achieve their goals 
            and transform their careers.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="relative bg-card rounded-2xl p-8 border border-border/50 hover:border-primary/30 hover:shadow-card transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 -left-2">
                <div className="h-12 w-12 rounded-full gradient-primary flex items-center justify-center shadow-lg">
                  <Quote className="h-5 w-5 text-primary-foreground" />
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4 pt-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-accent fill-accent" />
                ))}
              </div>

              {/* Content */}
              <p className="text-foreground/90 leading-relaxed mb-6">
                "{testimonial.content}"
              </p>

              {/* Course Badge */}
              <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-6">
                {testimonial.course}
              </div>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4 border-t border-border">
                <div className="h-12 w-12 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-semibold">
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: "4.7", label: "Average Rating" },
            { value: "50M+", label: "Students Worldwide" },
            { value: "200K+", label: "Courses Available" },
            { value: "95%", label: "Satisfaction Rate" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-gradient">{stat.value}</p>
              <p className="text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
