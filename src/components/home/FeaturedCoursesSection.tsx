import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import CourseCard, { CourseCardProps } from "@/components/course/CourseCard";

const FeaturedCoursesSection = () => {
  const featuredCourses: CourseCardProps[] = [
    {
      id: "1",
      title: "The Complete 2024 Web Development Bootcamp",
      instructor: "Dr. Angela Yu",
      rating: 4.7,
      reviewCount: 324500,
      price: 14.99,
      originalPrice: 99.99,
      duration: "65 hours",
      lessons: 438,
      students: 892000,
      level: "All Levels",
      category: "Development",
      isBestseller: true,
    },
    {
      id: "2",
      title: "Machine Learning A-Z: AI, Python & R + ChatGPT",
      instructor: "Kirill Eremenko",
      rating: 4.5,
      reviewCount: 178200,
      price: 16.99,
      originalPrice: 119.99,
      duration: "44 hours",
      lessons: 382,
      students: 654000,
      level: "Intermediate",
      category: "Data Science",
      isBestseller: true,
    },
    {
      id: "3",
      title: "Complete Figma Masterclass: UI/UX Design",
      instructor: "Daniel Walter Scott",
      rating: 4.8,
      reviewCount: 45600,
      price: 12.99,
      originalPrice: 84.99,
      duration: "28 hours",
      lessons: 195,
      students: 178000,
      level: "Beginner",
      category: "Design",
      isNew: true,
    },
    {
      id: "4",
      title: "The Complete Digital Marketing Course - 12 in 1",
      instructor: "Rob Percival",
      rating: 4.5,
      reviewCount: 92400,
      price: 13.99,
      originalPrice: 89.99,
      duration: "38 hours",
      lessons: 286,
      students: 412000,
      level: "All Levels",
      category: "Marketing",
    },
    {
      id: "5",
      title: "React - The Complete Guide 2024",
      instructor: "Maximilian Schwarzmüller",
      rating: 4.6,
      reviewCount: 198000,
      price: 15.99,
      originalPrice: 109.99,
      duration: "68 hours",
      lessons: 512,
      students: 789000,
      level: "Intermediate",
      category: "Development",
      isBestseller: true,
    },
    {
      id: "6",
      title: "AWS Certified Solutions Architect Associate",
      instructor: "Stephane Maarek",
      rating: 4.7,
      reviewCount: 156000,
      price: 17.99,
      originalPrice: 129.99,
      duration: "27 hours",
      lessons: 342,
      students: 534000,
      level: "Intermediate",
      category: "IT & Software",
    },
    {
      id: "7",
      title: "Photography Masterclass: Complete Guide",
      instructor: "Phil Ebiner",
      rating: 4.6,
      reviewCount: 78900,
      price: 11.99,
      originalPrice: 74.99,
      duration: "24 hours",
      lessons: 168,
      students: 298000,
      level: "Beginner",
      category: "Photography",
    },
    {
      id: "8",
      title: "Complete Python Developer in 2024",
      instructor: "Andrei Neagoie",
      rating: 4.6,
      reviewCount: 112000,
      price: 14.99,
      originalPrice: 94.99,
      duration: "31 hours",
      lessons: 324,
      students: 456000,
      level: "All Levels",
      category: "Development",
      isNew: true,
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Featured Courses
            </span>
            <h2 className="text-3xl md:text-4xl font-bold">
              Top Courses to Get You Started
            </h2>
          </div>
          <Link to="/courses">
            <Button variant="outline" className="gap-2">
              View All Courses
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        {/* Courses Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCourses.map((course, index) => (
            <div
              key={course.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CourseCard {...course} />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link to="/courses">
            <Button variant="hero" size="lg">
              Explore All Courses
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCoursesSection;
