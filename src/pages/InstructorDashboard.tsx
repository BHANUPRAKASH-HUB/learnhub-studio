import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Plus,
  BookOpen,
  Users,
  DollarSign,
  Star,
  TrendingUp,
  Eye,
  Edit,
  MoreVertical,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
  MessageSquare,
  Bell,
} from "lucide-react";

const InstructorDashboard = () => {
  const [activeTab, setActiveTab] = useState("published");

  const instructor = {
    name: "Dr. Angela Yu",
    avatar: "AY",
    totalStudents: 892000,
    totalCourses: 8,
    totalRevenue: 245680,
    averageRating: 4.7,
  };

  const stats = [
    {
      label: "Total Students",
      value: "892K",
      change: "+12.5%",
      positive: true,
      icon: Users,
    },
    {
      label: "Total Revenue",
      value: "$245,680",
      change: "+8.2%",
      positive: true,
      icon: DollarSign,
    },
    {
      label: "Course Rating",
      value: "4.7",
      change: "+0.1",
      positive: true,
      icon: Star,
    },
    {
      label: "Enrollments (30d)",
      value: "2,847",
      change: "-3.4%",
      positive: false,
      icon: TrendingUp,
    },
  ];

  const publishedCourses = [
    {
      id: "1",
      title: "The Complete 2024 Web Development Bootcamp",
      students: 892000,
      rating: 4.7,
      reviews: 324500,
      revenue: 125680,
      status: "published",
      lastUpdated: "Dec 2024",
    },
    {
      id: "2",
      title: "100 Days of Code: Python Pro Bootcamp",
      students: 456000,
      rating: 4.8,
      reviews: 156000,
      revenue: 89500,
      status: "published",
      lastUpdated: "Nov 2024",
    },
    {
      id: "3",
      title: "The Complete iOS App Development Bootcamp",
      students: 234000,
      rating: 4.6,
      reviews: 78900,
      revenue: 30500,
      status: "published",
      lastUpdated: "Oct 2024",
    },
  ];

  const draftCourses = [
    {
      id: "4",
      title: "Advanced TypeScript Masterclass",
      progress: 65,
      lastEdited: "2 days ago",
    },
    {
      id: "5",
      title: "Full-Stack Next.js 14 Course",
      progress: 30,
      lastEdited: "1 week ago",
    },
  ];

  const recentReviews = [
    {
      id: 1,
      student: "Sarah M.",
      avatar: "SM",
      course: "Web Development Bootcamp",
      rating: 5,
      comment: "Best course I've ever taken! The projects are incredibly practical.",
      time: "2 hours ago",
    },
    {
      id: 2,
      student: "John D.",
      avatar: "JD",
      course: "Python Pro Bootcamp",
      rating: 5,
      comment: "Angela is an amazing teacher. Her explanations are crystal clear.",
      time: "5 hours ago",
    },
    {
      id: 3,
      student: "Emily R.",
      avatar: "ER",
      course: "iOS Development Bootcamp",
      rating: 4,
      comment: "Great content, would love more advanced SwiftUI topics.",
      time: "1 day ago",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-full gradient-primary flex items-center justify-center text-2xl font-bold text-primary-foreground">
              {instructor.avatar}
            </div>
            <div>
              <h1 className="text-2xl font-bold">Instructor Dashboard</h1>
              <p className="text-muted-foreground">
                Welcome back, {instructor.name}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="icon">
              <Bell className="h-4 w-4" />
            </Button>
            <Link to="/studio/new">
              <Button variant="hero">
                <Plus className="h-4 w-4 mr-2" />
                Create Course
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-card rounded-xl border border-border p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
                <div
                  className={`flex items-center gap-1 text-sm ${
                    stat.positive ? "text-success" : "text-destructive"
                  }`}
                >
                  {stat.positive ? (
                    <ArrowUpRight className="h-4 w-4" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4" />
                  )}
                  {stat.change}
                </div>
              </div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Courses */}
            <div className="bg-card rounded-xl border border-border">
              <div className="p-6 border-b border-border">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold">Your Courses</h2>
                  <Link
                    to="/studio/courses"
                    className="text-primary text-sm font-medium hover:underline"
                  >
                    View All
                  </Link>
                </div>
              </div>

              <Tabs value={activeTab} onValueChange={setActiveTab} className="p-6">
                <TabsList className="mb-6">
                  <TabsTrigger value="published">Published ({publishedCourses.length})</TabsTrigger>
                  <TabsTrigger value="drafts">Drafts ({draftCourses.length})</TabsTrigger>
                </TabsList>

                <TabsContent value="published" className="space-y-4">
                  {publishedCourses.map((course) => (
                    <div
                      key={course.id}
                      className="flex items-center gap-4 p-4 rounded-lg border border-border hover:border-primary/30 transition-colors"
                    >
                      <div className="w-32 h-20 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0">
                        <BookOpen className="h-8 w-8 text-primary/50" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold truncate">{course.title}</h3>
                          <Badge variant="outline" className="text-xs">
                            {course.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            {(course.students / 1000).toFixed(0)}K students
                          </span>
                          <span className="flex items-center gap-1">
                            <Star className="h-4 w-4 text-accent fill-accent" />
                            {course.rating}
                          </span>
                          <span>${(course.revenue / 1000).toFixed(1)}K revenue</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <BarChart3 className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="drafts" className="space-y-4">
                  {draftCourses.map((course) => (
                    <div
                      key={course.id}
                      className="flex items-center gap-4 p-4 rounded-lg border border-border hover:border-primary/30 transition-colors"
                    >
                      <div className="w-32 h-20 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                        <BookOpen className="h-8 w-8 text-muted-foreground" />
                      </div>

                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">{course.title}</h3>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{course.progress}% complete</span>
                          <span>Last edited {course.lastEdited}</span>
                        </div>
                        <div className="mt-2 w-full max-w-xs bg-muted rounded-full h-2">
                          <div
                            className="bg-primary h-full rounded-full"
                            style={{ width: `${course.progress}%` }}
                          />
                        </div>
                      </div>

                      <Link to={`/studio/course/${course.id}`}>
                        <Button>Continue Editing</Button>
                      </Link>
                    </div>
                  ))}
                </TabsContent>
              </Tabs>
            </div>

            {/* Revenue Chart Placeholder */}
            <div className="bg-card rounded-xl border border-border p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Revenue Overview</h2>
                <select className="px-3 py-1.5 rounded-lg border border-border bg-background text-sm">
                  <option>Last 30 days</option>
                  <option>Last 90 days</option>
                  <option>This year</option>
                </select>
              </div>
              <div className="h-64 flex items-center justify-center bg-muted/50 rounded-lg">
                <div className="text-center text-muted-foreground">
                  <BarChart3 className="h-12 w-12 mx-auto mb-2" />
                  <p>Revenue chart visualization</p>
                  <p className="text-sm">Connect to analytics to view data</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-card rounded-xl border border-border p-6">
              <h3 className="font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <Link to="/studio/new" className="block">
                  <Button variant="outline" className="w-full justify-start">
                    <Plus className="h-4 w-4 mr-2" />
                    Create New Course
                  </Button>
                </Link>
                <Link to="/studio/upload" className="block">
                  <Button variant="outline" className="w-full justify-start">
                    <BookOpen className="h-4 w-4 mr-2" />
                    Upload Content
                  </Button>
                </Link>
                <Link to="/studio/analytics" className="block">
                  <Button variant="outline" className="w-full justify-start">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    View Analytics
                  </Button>
                </Link>
                <Link to="/studio/messages" className="block">
                  <Button variant="outline" className="w-full justify-start">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Student Q&A
                  </Button>
                </Link>
              </div>
            </div>

            {/* Recent Reviews */}
            <div className="bg-card rounded-xl border border-border p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Recent Reviews</h3>
                <Link
                  to="/studio/reviews"
                  className="text-primary text-sm font-medium hover:underline"
                >
                  View All
                </Link>
              </div>
              <div className="space-y-4">
                {recentReviews.map((review) => (
                  <div key={review.id} className="pb-4 border-b border-border last:border-0 last:pb-0">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs font-bold text-primary-foreground">
                        {review.avatar}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{review.student}</p>
                        <p className="text-xs text-muted-foreground">{review.time}</p>
                      </div>
                      <div className="flex items-center gap-0.5">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="h-3 w-3 text-accent fill-accent"
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {review.comment}
                    </p>
                    <p className="text-xs text-primary mt-1">{review.course}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Performance Tips */}
            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl p-6">
              <h3 className="font-semibold mb-3">💡 Pro Tip</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Courses with updated content in the last 30 days see 40% more enrollments. 
                Consider adding new lectures to your top courses!
              </p>
              <Button variant="outline" size="sm">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default InstructorDashboard;
