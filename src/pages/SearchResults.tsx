import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CourseCard from "@/components/course/CourseCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  X,
  SlidersHorizontal,
  Grid,
  List,
  Star,
} from "lucide-react";

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [searchQuery, setSearchQuery] = useState(query);
  const [sortBy, setSortBy] = useState("relevance");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    rating: "",
    level: "",
    duration: "",
    price: "",
  });

  // Mock search results
  const searchResults = [
    {
      id: "1",
      title: "The Complete 2024 Web Development Bootcamp",
      instructor: "Dr. Angela Yu",
      rating: 4.7,
      reviewCount: 324500,
      students: 892000,
      price: 14.99,
      originalPrice: 99.99,
      duration: "65 hours",
      lessons: 438,
      level: "All Levels" as const,
      category: "Development",
      isBestseller: true,
    },
    {
      id: "2",
      title: "React - The Complete Guide 2024",
      instructor: "Maximilian Schwarzmüller",
      rating: 4.8,
      reviewCount: 189000,
      students: 567000,
      price: 12.99,
      originalPrice: 89.99,
      duration: "48 hours",
      lessons: 512,
      level: "Beginner" as const,
      category: "Development",
      isBestseller: true,
    },
    {
      id: "3",
      title: "JavaScript: The Advanced Concepts",
      instructor: "Andrei Neagoie",
      rating: 4.7,
      reviewCount: 45600,
      students: 234000,
      price: 16.99,
      originalPrice: 79.99,
      duration: "25 hours",
      lessons: 210,
      level: "Intermediate" as const,
      category: "Development",
    },
    {
      id: "4",
      title: "Node.js, Express, MongoDB & More",
      instructor: "Jonas Schmedtmann",
      rating: 4.8,
      reviewCount: 67800,
      students: 345000,
      price: 13.99,
      originalPrice: 94.99,
      duration: "42 hours",
      lessons: 284,
      level: "Intermediate" as const,
      category: "Development",
      isBestseller: true,
    },
    {
      id: "5",
      title: "Python for Data Science and Machine Learning",
      instructor: "Jose Portilla",
      rating: 4.6,
      reviewCount: 123000,
      students: 456000,
      price: 11.99,
      originalPrice: 84.99,
      duration: "38 hours",
      lessons: 265,
      level: "Beginner" as const,
      category: "Data Science",
    },
    {
      id: "6",
      title: "AWS Certified Solutions Architect",
      instructor: "Stephane Maarek",
      rating: 4.7,
      reviewCount: 89000,
      students: 378000,
      price: 17.99,
      originalPrice: 109.99,
      duration: "27 hours",
      lessons: 342,
      level: "Intermediate" as const,
      category: "IT & Software",
      isBestseller: true,
    },
  ];

  const activeFiltersCount = Object.values(filters).filter(Boolean).length;

  const clearFilters = () => {
    setFilters({ rating: "", level: "", duration: "", price: "" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        {/* Search Header */}
        <div className="bg-card border-b border-border py-6">
          <div className="container">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for courses..."
                  className="pl-12 h-12 text-lg"
                />
              </div>
              <Button variant="hero" size="lg">
                Search
              </Button>
            </div>

            {query && (
              <p className="mt-4 text-muted-foreground">
                <span className="font-medium text-foreground">{searchResults.length} results</span> for "{query}"
              </p>
            )}
          </div>
        </div>

        <div className="container py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <aside className={`lg:w-64 flex-shrink-0 ${showFilters ? "block" : "hidden lg:block"}`}>
              <div className="bg-card rounded-xl border border-border p-6 sticky top-24">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-semibold">Filters</h3>
                  {activeFiltersCount > 0 && (
                    <button onClick={clearFilters} className="text-sm text-primary hover:underline">
                      Clear all
                    </button>
                  )}
                </div>

                <div className="space-y-6">
                  {/* Rating Filter */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">Rating</label>
                    <div className="space-y-2">
                      {[4.5, 4.0, 3.5, 3.0].map((rating) => (
                        <button
                          key={rating}
                          onClick={() => setFilters({ ...filters, rating: rating.toString() })}
                          className={`w-full flex items-center gap-2 p-2 rounded-lg text-sm transition-colors ${
                            filters.rating === rating.toString()
                              ? "bg-primary/10 text-primary"
                              : "hover:bg-muted"
                          }`}
                        >
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 text-accent fill-accent" />
                            <span>{rating} & up</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Level Filter */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">Level</label>
                    <div className="space-y-2">
                      {["Beginner", "Intermediate", "Advanced", "All Levels"].map((level) => (
                        <button
                          key={level}
                          onClick={() => setFilters({ ...filters, level })}
                          className={`w-full flex items-center gap-2 p-2 rounded-lg text-sm transition-colors text-left ${
                            filters.level === level
                              ? "bg-primary/10 text-primary"
                              : "hover:bg-muted"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={filters.level === level}
                            readOnly
                            className="rounded"
                          />
                          {level}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Duration Filter */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">Duration</label>
                    <div className="space-y-2">
                      {[
                        { label: "0-3 Hours", value: "short" },
                        { label: "3-6 Hours", value: "medium" },
                        { label: "6-17 Hours", value: "long" },
                        { label: "17+ Hours", value: "extra-long" },
                      ].map((option) => (
                        <button
                          key={option.value}
                          onClick={() => setFilters({ ...filters, duration: option.value })}
                          className={`w-full flex items-center gap-2 p-2 rounded-lg text-sm transition-colors text-left ${
                            filters.duration === option.value
                              ? "bg-primary/10 text-primary"
                              : "hover:bg-muted"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={filters.duration === option.value}
                            readOnly
                            className="rounded"
                          />
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price Filter */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">Price</label>
                    <div className="space-y-2">
                      {[
                        { label: "Free", value: "free" },
                        { label: "Paid", value: "paid" },
                      ].map((option) => (
                        <button
                          key={option.value}
                          onClick={() => setFilters({ ...filters, price: option.value })}
                          className={`w-full flex items-center gap-2 p-2 rounded-lg text-sm transition-colors text-left ${
                            filters.price === option.value
                              ? "bg-primary/10 text-primary"
                              : "hover:bg-muted"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={filters.price === option.value}
                            readOnly
                            className="rounded"
                          />
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            {/* Results */}
            <div className="flex-1">
              {/* Sort Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    className="lg:hidden"
                    onClick={() => setShowFilters(!showFilters)}
                  >
                    <SlidersHorizontal className="h-4 w-4 mr-2" />
                    Filters
                    {activeFiltersCount > 0 && (
                      <Badge className="ml-2 h-5 w-5 p-0 flex items-center justify-center rounded-full">
                        {activeFiltersCount}
                      </Badge>
                    )}
                  </Button>

                  {/* Active Filter Badges */}
                  <div className="hidden md:flex flex-wrap gap-2">
                    {filters.rating && (
                      <Badge variant="secondary" className="gap-1">
                        {filters.rating}+ Stars
                        <button onClick={() => setFilters({ ...filters, rating: "" })}>
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    )}
                    {filters.level && (
                      <Badge variant="secondary" className="gap-1">
                        {filters.level}
                        <button onClick={() => setFilters({ ...filters, level: "" })}>
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="relevance">Most Relevant</SelectItem>
                      <SelectItem value="popular">Most Popular</SelectItem>
                      <SelectItem value="rating">Highest Rated</SelectItem>
                      <SelectItem value="newest">Newest</SelectItem>
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                    </SelectContent>
                  </Select>

                  <div className="hidden md:flex items-center border border-border rounded-lg">
                    <button
                      onClick={() => setViewMode("grid")}
                      className={`p-2 ${viewMode === "grid" ? "bg-muted" : ""}`}
                    >
                      <Grid className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setViewMode("list")}
                      className={`p-2 ${viewMode === "list" ? "bg-muted" : ""}`}
                    >
                      <List className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Results Grid */}
              <div className={viewMode === "grid" 
                ? "grid sm:grid-cols-2 xl:grid-cols-3 gap-6"
                : "space-y-4"
              }>
              {searchResults.map((course) => (
                  <CourseCard 
                    key={course.id} 
                    {...course}
                  />
                ))}
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-center gap-2 mt-8">
                <Button variant="outline" disabled>Previous</Button>
                <Button variant="outline" className="bg-primary text-primary-foreground">1</Button>
                <Button variant="outline">2</Button>
                <Button variant="outline">3</Button>
                <span className="px-2">...</span>
                <Button variant="outline">10</Button>
                <Button variant="outline">Next</Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default SearchResults;
