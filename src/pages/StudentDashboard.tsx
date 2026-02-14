import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BookOpen,
  Clock,
  Award,
  Play,
  TrendingUp,
  Calendar,
  Star,
  ChevronRight,
  Trophy,
  Target,
  Flame,
} from "lucide-react";

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState("in-progress");

  const user = {
    name: "John Doe",
    avatar: "JD",
    streak: 7,
    totalCourses: 12,
    completedCourses: 5,
    certificates: 5,
    hoursLearned: 156,
  };

  const enrolledCourses = [
    {
      id: "1",
      title: "The Complete 2024 Web Development Bootcamp",
      instructor: "Dr. Angela Yu",
      progress: 65,
      lastAccessed: "2 hours ago",
      nextLesson: "Introduction to React Hooks",
      thumbnail: null,
      totalLessons: 438,
      completedLessons: 285,
    },
    {
      id: "2",
      title: "Machine Learning A-Z: AI, Python & R",
      instructor: "Kirill Eremenko",
      progress: 32,
      lastAccessed: "1 day ago",
      nextLesson: "Neural Networks Basics",
      thumbnail: null,
      totalLessons: 382,
      completedLessons: 122,
    },
    {
      id: "3",
      title: "Complete Figma Masterclass: UI/UX Design",
      instructor: "Daniel Walter Scott",
      progress: 88,
      lastAccessed: "3 days ago",
      nextLesson: "Final Project Review",
      thumbnail: null,
      totalLessons: 195,
      completedLessons: 172,
    },
  ];

  const completedCourses = [
    {
      id: "4",
      title: "JavaScript: Understanding the Weird Parts",
      instructor: "Anthony Alicea",
      completedDate: "Dec 15, 2024",
      certificate: true,
      rating: 5,
    },
    {
      id: "5",
      title: "React - The Complete Guide",
      instructor: "Maximilian Schwarzmüller",
      completedDate: "Nov 28, 2024",
      certificate: true,
      rating: 5,
    },
  ];

  const recommendations = [
    {
      id: "6",
      title: "Node.js API Masterclass",
      instructor: "Brad Traversy",
      price: 12.99,
      rating: 4.7,
      students: 189000,
    },
    {
      id: "7",
      title: "TypeScript: The Complete Developer's Guide",
      instructor: "Stephen Grider",
      price: 14.99,
      rating: 4.8,
      students: 234000,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container py-8">
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-full gradient-primary flex items-center justify-center text-2xl font-bold text-primary-foreground">
              {user.avatar}
            </div>
            <div>
              <h1 className="text-2xl font-bold">Welcome back, {user.name}!</h1>
              <p className="text-muted-foreground">
                Continue your learning journey
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent">
              <Flame className="h-5 w-5" />
              <span className="font-semibold">{user.streak} day streak!</span>
            </div>
            <Link to="/courses">
              <Button variant="hero">Browse Courses</Button>
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            {
              icon: BookOpen,
              value: user.totalCourses,
              label: "Enrolled Courses",
              color: "primary",
            },
            {
              icon: Trophy,
              value: user.completedCourses,
              label: "Completed",
              color: "success",
            },
            {
              icon: Award,
              value: user.certificates,
              label: "Certificates",
              color: "accent",
            },
            {
              icon: Clock,
              value: `${user.hoursLearned}h`,
              label: "Hours Learned",
              color: "info",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-card rounded-xl border border-border p-6"
            >
              <div className={`h-10 w-10 rounded-lg bg-${stat.color}/10 flex items-center justify-center mb-3`}>
                <stat.icon className={`h-5 w-5 text-${stat.color}`} />
              </div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Continue Learning */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Continue Learning</h2>
                <Link
                  to="/my-courses"
                  className="text-primary text-sm font-medium hover:underline"
                >
                  View All
                </Link>
              </div>

              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="mb-6">
                  <TabsTrigger value="in-progress">In Progress</TabsTrigger>
                  <TabsTrigger value="completed">Completed</TabsTrigger>
                </TabsList>

                <TabsContent value="in-progress" className="space-y-4">
                  {enrolledCourses.map((course) => (
                    <Link
                      key={course.id}
                      to={`/course/${course.id}/learn`}
                      className="block bg-card rounded-xl border border-border p-4 hover:border-primary/30 hover:shadow-card transition-all"
                    >
                      <div className="flex gap-4">
                        {/* Thumbnail */}
                        <div className="w-40 h-24 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0">
                          <Play className="h-8 w-8 text-primary/50" />
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold line-clamp-1 mb-1">
                            {course.title}
                          </h3>
                          <p className="text-sm text-muted-foreground mb-3">
                            {course.instructor}
                          </p>

                          {/* Progress */}
                          <div className="flex items-center gap-3">
                            <Progress value={course.progress} className="flex-1 h-2" />
                            <span className="text-sm font-medium text-primary">
                              {course.progress}%
                            </span>
                          </div>

                          <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                            <span>{course.completedLessons}/{course.totalLessons} lessons</span>
                            <span>•</span>
                            <span>Last accessed {course.lastAccessed}</span>
                          </div>
                        </div>

                        {/* Action */}
                        <div className="flex items-center">
                          <Button size="sm" variant="hero">
                            <Play className="h-4 w-4 mr-1" />
                            Continue
                          </Button>
                        </div>
                      </div>

                      {/* Next Lesson */}
                      <div className="mt-4 pt-4 border-t border-border flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">
                          Next: <span className="text-foreground font-medium">{course.nextLesson}</span>
                        </span>
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                    </Link>
                  ))}
                </TabsContent>

                <TabsContent value="completed" className="space-y-4">
                  {completedCourses.map((course) => (
                    <div
                      key={course.id}
                      className="bg-card rounded-xl border border-border p-4"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center">
                          <Trophy className="h-6 w-6 text-success" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold">{course.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            {course.instructor}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1 mb-1">
                            {[...Array(course.rating)].map((_, i) => (
                              <Star
                                key={i}
                                className="h-4 w-4 text-accent fill-accent"
                              />
                            ))}
                          </div>
                          <p className="text-xs text-muted-foreground">
                            Completed {course.completedDate}
                          </p>
                        </div>
                        {course.certificate && (
                          <Button variant="outline" size="sm">
                            <Award className="h-4 w-4 mr-1" />
                            Certificate
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </TabsContent>
              </Tabs>
            </div>

            {/* Recommendations */}
            <div>
              <h2 className="text-xl font-bold mb-6">Recommended for You</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {recommendations.map((course) => (
                  <Link
                    key={course.id}
                    to={`/course/${course.id}`}
                    className="bg-card rounded-xl border border-border p-4 hover:border-primary/30 hover:shadow-card transition-all"
                  >
                    <div className="aspect-video rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4">
                      <BookOpen className="h-10 w-10 text-primary/50" />
                    </div>
                    <h3 className="font-semibold mb-1">{course.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      {course.instructor}
                    </p>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-accent fill-accent" />
                        <span className="font-medium">{course.rating}</span>
                      </div>
                      <span className="text-muted-foreground">
                        ({course.students.toLocaleString()} students)
                      </span>
                    </div>
                    <p className="mt-3 font-bold">${course.price}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Weekly Goal */}
            <div className="bg-card rounded-xl border border-border p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Target className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Weekly Goal</h3>
                  <p className="text-sm text-muted-foreground">5 hours / week</p>
                </div>
              </div>
              <Progress value={68} className="h-3 mb-2" />
              <p className="text-sm text-muted-foreground">
                3.4 hours completed this week
              </p>
            </div>

            {/* Learning Stats */}
            <div className="bg-card rounded-xl border border-border p-6">
              <h3 className="font-semibold mb-4">This Week</h3>
              <div className="space-y-4">
                {[
                  { day: "Mon", hours: 1.5, active: true },
                  { day: "Tue", hours: 2, active: true },
                  { day: "Wed", hours: 0, active: false },
                  { day: "Thu", hours: 1, active: true },
                  { day: "Fri", hours: 0.5, active: true },
                  { day: "Sat", hours: 0, active: false },
                  { day: "Sun", hours: 0, active: false },
                ].map((day) => (
                  <div key={day.day} className="flex items-center gap-3">
                    <span className="w-8 text-sm text-muted-foreground">{day.day}</span>
                    <div className="flex-1 bg-muted rounded-full h-2">
                      <div
                        className={`h-full rounded-full ${
                          day.active ? "bg-primary" : "bg-muted"
                        }`}
                        style={{ width: `${(day.hours / 3) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium w-10 text-right">
                      {day.hours}h
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming */}
            <div className="bg-card rounded-xl border border-border p-6">
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="h-5 w-5 text-muted-foreground" />
                <h3 className="font-semibold">Upcoming</h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Quiz: React Hooks</p>
                    <p className="text-xs text-muted-foreground">Due in 2 days</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Award className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Certificate: UI/UX Design</p>
                    <p className="text-xs text-muted-foreground">88% complete</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;
