import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CourseCard, { CourseCardProps } from "@/components/course/CourseCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Filter, 
  Grid3X3, 
  List, 
  ChevronDown,
  Star,
  X
} from "lucide-react";

const CourseCatalog = () => {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);

  const categories = [
    "All", "Development", "Business", "Design", "Marketing", 
    "Photography", "Music", "Data Science", "IT & Software"
  ];

  const levels = ["All Levels", "Beginner", "Intermediate", "Advanced"];

  const courses: CourseCardProps[] = [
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
    {
      id: "9",
      title: "Business Strategy & Entrepreneurship",
      instructor: "Chris Haroun",
      rating: 4.5,
      reviewCount: 67800,
      price: 16.99,
      originalPrice: 94.99,
      duration: "22 hours",
      lessons: 185,
      students: 234000,
      level: "All Levels",
      category: "Business",
    },
    {
      id: "10",
      title: "Advanced CSS and Sass: Flexbox, Grid, Animations",
      instructor: "Jonas Schmedtmann",
      rating: 4.8,
      reviewCount: 89000,
      price: 13.99,
      originalPrice: 79.99,
      duration: "28 hours",
      lessons: 210,
      students: 345000,
      level: "Advanced",
      category: "Development",
    },
    {
      id: "11",
      title: "Music Production in Ableton Live 11",
      instructor: "Tomas George",
      rating: 4.6,
      reviewCount: 34500,
      price: 14.99,
      originalPrice: 89.99,
      duration: "18 hours",
      lessons: 156,
      students: 123000,
      level: "Beginner",
      category: "Music",
    },
    {
      id: "12",
      title: "Node.js API Masterclass With Express & MongoDB",
      instructor: "Brad Traversy",
      rating: 4.7,
      reviewCount: 56700,
      price: 12.99,
      originalPrice: 84.99,
      duration: "12 hours",
      lessons: 98,
      students: 189000,
      level: "Intermediate",
      category: "Development",
    },
  ];

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || selectedCategory === "All" || 
      course.category === selectedCategory;
    const matchesLevel = !selectedLevel || selectedLevel === "All Levels" || 
      course.level === selectedLevel;
    return matchesSearch && matchesCategory && matchesLevel;
  });

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory(null);
    setSelectedLevel(null);
  };

  const hasActiveFilters = searchQuery || selectedCategory || selectedLevel;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1">
        {/* Header */}
        <section className="gradient-subtle py-12 border-b border-border">
          <div className="container">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Explore Our Courses
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Discover thousands of courses taught by expert instructors. 
              Find the perfect course to advance your career or explore new interests.
            </p>
          </div>
        </section>

        {/* Filters Section */}
        <section className="sticky top-16 z-40 bg-background/95 backdrop-blur border-b border-border py-4">
          <div className="container">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search courses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Category Filter */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
                {categories.slice(0, 5).map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category === "All" ? null : category)}
                    className="whitespace-nowrap"
                  >
                    {category}
                  </Button>
                ))}
                <Button variant="ghost" size="sm" className="gap-1">
                  More <ChevronDown className="h-4 w-4" />
                </Button>
              </div>

              {/* View Toggle */}
              <div className="flex items-center gap-2">
                <Button
                  variant={view === "grid" ? "default" : "ghost"}
                  size="icon"
                  onClick={() => setView("grid")}
                >
                  <Grid3X3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={view === "list" ? "default" : "ghost"}
                  size="icon"
                  onClick={() => setView("list")}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Level Filter & Active Filters */}
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Level:</span>
                {levels.map((level) => (
                  <Badge
                    key={level}
                    variant={selectedLevel === level ? "default" : "outline"}
                    className="cursor-pointer hover:bg-primary/10"
                    onClick={() => setSelectedLevel(level === "All Levels" ? null : level)}
                  >
                    {level}
                  </Badge>
                ))}
              </div>

              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="text-destructive hover:text-destructive"
                >
                  <X className="h-4 w-4 mr-1" />
                  Clear filters
                </Button>
              )}
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="py-8">
          <div className="container">
            {/* Results Count */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-muted-foreground">
                <span className="font-semibold text-foreground">{filteredCourses.length}</span> courses found
              </p>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Sort by:</span>
                <Button variant="ghost" size="sm" className="gap-1">
                  Most Popular <ChevronDown className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Courses Grid */}
            {filteredCourses.length > 0 ? (
              <div className={view === "grid" 
                ? "grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                : "flex flex-col gap-4"
              }>
                {filteredCourses.map((course) => (
                  <CourseCard key={course.id} {...course} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="h-24 w-24 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <Search className="h-10 w-10 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">No courses found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search or filter criteria
                </p>
                <Button variant="outline" onClick={clearFilters}>
                  Clear all filters
                </Button>
              </div>
            )}

            {/* Load More */}
            {filteredCourses.length > 0 && (
              <div className="text-center mt-12">
                <Button variant="outline" size="lg">
                  Load More Courses
                </Button>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CourseCatalog;
