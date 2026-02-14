import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Star,
  Clock,
  BookOpen,
  Users,
  Globe,
  Award,
  Play,
  CheckCircle,
  PlayCircle,
  FileText,
  Download,
  Heart,
  Share2,
  ChevronRight,
  Monitor,
  Infinity,
  MessageCircle,
} from "lucide-react";

const CourseDetail = () => {
  const { id } = useParams();
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Mock course data - in production, this would come from an API
  const course = {
    id: id || "1",
    title: "The Complete 2024 Web Development Bootcamp",
    subtitle: "Become a Full-Stack Web Developer with just ONE course. HTML, CSS, Javascript, Node, React, PostgreSQL, Web3 and DApps",
    instructor: {
      name: "Dr. Angela Yu",
      title: "Lead Instructor at App Brewery",
      avatar: "AY",
      rating: 4.7,
      reviewCount: 2450000,
      students: 2800000,
      courses: 8,
    },
    rating: 4.7,
    reviewCount: 324500,
    students: 892000,
    lastUpdated: "December 2024",
    language: "English",
    subtitles: ["English", "Spanish", "French", "German", "Japanese"],
    price: 14.99,
    originalPrice: 99.99,
    duration: "65 hours",
    lessons: 438,
    level: "All Levels",
    category: "Development",
    description: `Welcome to the Complete Web Development Bootcamp, the only course you need to learn to code and become a full-stack web developer.

With over 65 hours of content and thousands of coding challenges, this is one of the most comprehensive web development courses available online.

The course covers a massive amount of tools and technologies, including:
- Front-End Web Development
- HTML 5, CSS 3, Bootstrap 5
- JavaScript ES6, React.js
- Back-End Web Development
- Node.js, Express.js
- APIs, SQL Databases
- Authentication & Security
- Web3 and DApps Development`,
    whatYouWillLearn: [
      "Build 16+ real-world projects for your professional portfolio",
      "Master HTML5, CSS3, and modern responsive design",
      "Learn JavaScript from basics to advanced ES6+ concepts",
      "Build full-stack applications with Node.js and Express",
      "Create React applications with hooks and modern patterns",
      "Work with databases using SQL and PostgreSQL",
      "Implement user authentication and security best practices",
      "Deploy your applications to production",
    ],
    requirements: [
      "No programming experience needed - I'll teach you everything you need to know",
      "A computer with access to the internet",
      "No paid software required",
      "I'll walk you through, step-by-step how to get all the software installed and set up",
    ],
    modules: [
      {
        id: "1",
        title: "Front-End Web Development",
        lessons: 45,
        duration: "8h 30m",
        items: [
          { type: "video", title: "Introduction to HTML", duration: "12:30" },
          { type: "video", title: "HTML Structure & Elements", duration: "18:45" },
          { type: "video", title: "CSS Fundamentals", duration: "22:15" },
          { type: "quiz", title: "HTML & CSS Quiz", questions: 10 },
          { type: "resource", title: "Cheat Sheet: HTML Tags" },
        ],
      },
      {
        id: "2",
        title: "Introduction to JavaScript",
        lessons: 52,
        duration: "10h 15m",
        items: [
          { type: "video", title: "JavaScript Basics", duration: "15:00" },
          { type: "video", title: "Variables and Data Types", duration: "20:30" },
          { type: "video", title: "Functions & Scope", duration: "25:00" },
          { type: "project", title: "Build a Calculator" },
        ],
      },
      {
        id: "3",
        title: "React.js Development",
        lessons: 68,
        duration: "14h 45m",
        items: [
          { type: "video", title: "Introduction to React", duration: "18:00" },
          { type: "video", title: "Components & Props", duration: "22:00" },
          { type: "video", title: "State Management", duration: "28:00" },
          { type: "project", title: "Build a Todo App" },
        ],
      },
      {
        id: "4",
        title: "Node.js & Express",
        lessons: 45,
        duration: "9h 30m",
        items: [
          { type: "video", title: "Node.js Fundamentals", duration: "16:00" },
          { type: "video", title: "Express.js Framework", duration: "24:00" },
          { type: "video", title: "RESTful APIs", duration: "30:00" },
        ],
      },
      {
        id: "5",
        title: "Databases & SQL",
        lessons: 38,
        duration: "7h 15m",
        items: [
          { type: "video", title: "Introduction to Databases", duration: "14:00" },
          { type: "video", title: "SQL Fundamentals", duration: "22:00" },
          { type: "video", title: "PostgreSQL in Practice", duration: "26:00" },
        ],
      },
    ],
  };

  const discount = Math.round((1 - course.price / course.originalPrice) * 100);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="gradient-dark text-primary-foreground py-12">
          <div className="container">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Course Info */}
              <div className="lg:col-span-2 space-y-6">
                {/* Breadcrumb */}
                <nav className="flex items-center gap-2 text-sm text-primary-foreground/70">
                  <Link to="/courses" className="hover:text-primary-foreground">
                    Courses
                  </Link>
                  <ChevronRight className="h-4 w-4" />
                  <Link to={`/courses?category=${course.category}`} className="hover:text-primary-foreground">
                    {course.category}
                  </Link>
                </nav>

                <h1 className="text-3xl md:text-4xl font-bold">
                  {course.title}
                </h1>

                <p className="text-lg text-primary-foreground/80">
                  {course.subtitle}
                </p>

                {/* Stats */}
                <div className="flex flex-wrap items-center gap-4">
                  <Badge className="bg-accent text-accent-foreground">
                    Bestseller
                  </Badge>
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-accent">{course.rating}</span>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(course.rating)
                              ? "text-accent fill-accent"
                              : "text-primary-foreground/30"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-primary-foreground/70">
                      ({course.reviewCount.toLocaleString()} ratings)
                    </span>
                  </div>
                  <span className="text-primary-foreground/70">
                    {course.students.toLocaleString()} students
                  </span>
                </div>

                {/* Instructor */}
                <div className="flex items-center gap-3">
                  <span className="text-primary-foreground/70">Created by</span>
                  <Link
                    to={`/instructor/${course.instructor.name}`}
                    className="text-info hover:underline"
                  >
                    {course.instructor.name}
                  </Link>
                </div>

                {/* Meta */}
                <div className="flex flex-wrap items-center gap-6 text-sm text-primary-foreground/70">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    Last updated {course.lastUpdated}
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4" />
                    {course.language}
                  </div>
                  <div className="flex items-center gap-2">
                    <MessageCircle className="h-4 w-4" />
                    {course.subtitles.length} subtitles
                  </div>
                </div>
              </div>

              {/* Purchase Card - Desktop */}
              <div className="hidden lg:block">
                <div className="bg-card text-card-foreground rounded-xl shadow-xl p-6 sticky top-24">
                  {/* Video Preview */}
                  <div className="relative aspect-video rounded-lg overflow-hidden mb-6 bg-muted">
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20">
                      <button className="h-16 w-16 rounded-full gradient-primary flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                        <Play className="h-6 w-6 text-primary-foreground ml-1" />
                      </button>
                    </div>
                    <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-foreground/80 to-transparent">
                      <p className="text-primary-foreground text-sm font-medium">
                        Preview this course
                      </p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-3 mb-4">
                    <span className="text-3xl font-bold">${course.price}</span>
                    <span className="text-lg text-muted-foreground line-through">
                      ${course.originalPrice}
                    </span>
                    <Badge variant="destructive">{discount}% off</Badge>
                  </div>

                  {/* Timer */}
                  <p className="text-sm text-destructive mb-4">
                    <Clock className="h-4 w-4 inline mr-1" />
                    <strong>2 days</strong> left at this price!
                  </p>

                  {/* Buttons */}
                  <div className="space-y-3">
                    <Button variant="hero" className="w-full" size="lg">
                      Add to Cart
                    </Button>
                    <Button variant="outline" className="w-full" size="lg">
                      Buy Now
                    </Button>
                  </div>

                  <p className="text-center text-sm text-muted-foreground mt-4">
                    30-Day Money-Back Guarantee
                  </p>

                  {/* Includes */}
                  <div className="mt-6 pt-6 border-t border-border">
                    <h4 className="font-semibold mb-4">This course includes:</h4>
                    <ul className="space-y-3 text-sm">
                      <li className="flex items-center gap-3">
                        <Play className="h-4 w-4 text-muted-foreground" />
                        {course.duration} on-demand video
                      </li>
                      <li className="flex items-center gap-3">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        85 articles
                      </li>
                      <li className="flex items-center gap-3">
                        <Download className="h-4 w-4 text-muted-foreground" />
                        65 downloadable resources
                      </li>
                      <li className="flex items-center gap-3">
                        <Monitor className="h-4 w-4 text-muted-foreground" />
                        Access on mobile and TV
                      </li>
                      <li className="flex items-center gap-3">
                        <Infinity className="h-4 w-4 text-muted-foreground" />
                        Full lifetime access
                      </li>
                      <li className="flex items-center gap-3">
                        <Award className="h-4 w-4 text-muted-foreground" />
                        Certificate of completion
                      </li>
                    </ul>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-center gap-4 mt-6 pt-6 border-t border-border">
                    <button className="flex items-center gap-2 text-sm hover:text-primary transition-colors">
                      <Share2 className="h-4 w-4" />
                      Share
                    </button>
                    <button
                      className={`flex items-center gap-2 text-sm transition-colors ${
                        isWishlisted ? "text-destructive" : "hover:text-primary"
                      }`}
                      onClick={() => setIsWishlisted(!isWishlisted)}
                    >
                      <Heart
                        className={`h-4 w-4 ${isWishlisted ? "fill-current" : ""}`}
                      />
                      {isWishlisted ? "Wishlisted" : "Wishlist"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mobile Purchase Bar */}
        <div className="lg:hidden sticky top-16 z-40 bg-card border-b border-border p-4">
          <div className="container flex items-center justify-between">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold">${course.price}</span>
                <span className="text-muted-foreground line-through text-sm">
                  ${course.originalPrice}
                </span>
              </div>
            </div>
            <Button variant="hero">Add to Cart</Button>
          </div>
        </div>

        {/* Course Content */}
        <section className="py-12">
          <div className="container">
            <div className="lg:max-w-3xl space-y-12">
              {/* What You'll Learn */}
              <div className="bg-card border border-border rounded-xl p-6">
                <h2 className="text-2xl font-bold mb-6">What you'll learn</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {course.whatYouWillLearn.map((item, index) => (
                    <div key={index} className="flex gap-3">
                      <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Course Content */}
              <div>
                <h2 className="text-2xl font-bold mb-6">Course content</h2>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <span>{course.modules.length} sections</span>
                  <span>•</span>
                  <span>{course.lessons} lectures</span>
                  <span>•</span>
                  <span>{course.duration} total length</span>
                </div>

                <Accordion type="multiple" className="border border-border rounded-xl overflow-hidden">
                  {course.modules.map((module) => (
                    <AccordionItem key={module.id} value={module.id} className="border-b last:border-b-0">
                      <AccordionTrigger className="px-6 hover:bg-muted/50">
                        <div className="flex items-center justify-between w-full pr-4">
                          <span className="font-semibold text-left">{module.title}</span>
                          <span className="text-sm text-muted-foreground">
                            {module.lessons} lectures • {module.duration}
                          </span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-4">
                        <ul className="space-y-3">
                          {module.items.map((item, index) => (
                            <li key={index} className="flex items-center gap-3 text-sm">
                              {item.type === "video" && (
                                <PlayCircle className="h-4 w-4 text-muted-foreground" />
                              )}
                              {item.type === "quiz" && (
                                <FileText className="h-4 w-4 text-muted-foreground" />
                              )}
                              {item.type === "resource" && (
                                <Download className="h-4 w-4 text-muted-foreground" />
                              )}
                              {item.type === "project" && (
                                <Award className="h-4 w-4 text-accent" />
                              )}
                              <span className="flex-1">{item.title}</span>
                              {"duration" in item && (
                                <span className="text-muted-foreground">
                                  {item.duration}
                                </span>
                              )}
                              {"questions" in item && (
                                <span className="text-muted-foreground">
                                  {item.questions} questions
                                </span>
                              )}
                            </li>
                          ))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>

              {/* Requirements */}
              <div>
                <h2 className="text-2xl font-bold mb-6">Requirements</h2>
                <ul className="space-y-2">
                  {course.requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="h-1.5 w-1.5 rounded-full bg-foreground mt-2" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Description */}
              <div>
                <h2 className="text-2xl font-bold mb-6">Description</h2>
                <div className="prose prose-neutral max-w-none">
                  {course.description.split("\n\n").map((paragraph, index) => (
                    <p key={index} className="mb-4 text-muted-foreground">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {/* Instructor */}
              <div>
                <h2 className="text-2xl font-bold mb-6">Instructor</h2>
                <div className="flex items-start gap-6">
                  <div className="h-24 w-24 rounded-full gradient-primary flex items-center justify-center text-3xl font-bold text-primary-foreground">
                    {course.instructor.avatar}
                  </div>
                  <div className="flex-1">
                    <Link
                      to={`/instructor/${course.instructor.name}`}
                      className="text-xl font-semibold text-primary hover:underline"
                    >
                      {course.instructor.name}
                    </Link>
                    <p className="text-muted-foreground mb-4">
                      {course.instructor.title}
                    </p>
                    <div className="flex flex-wrap gap-6 text-sm">
                      <div className="flex items-center gap-2">
                        <Star className="h-4 w-4 text-accent" />
                        <span>{course.instructor.rating} Instructor Rating</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Award className="h-4 w-4 text-muted-foreground" />
                        <span>{course.instructor.reviewCount.toLocaleString()} Reviews</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span>{course.instructor.students.toLocaleString()} Students</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <BookOpen className="h-4 w-4 text-muted-foreground" />
                        <span>{course.instructor.courses} Courses</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CourseDetail;
