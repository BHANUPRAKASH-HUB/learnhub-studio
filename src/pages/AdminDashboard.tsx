import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Users,
  BookOpen,
  DollarSign,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Search,
  Filter,
  MoreVertical,
  CheckCircle,
  XCircle,
  Eye,
  UserX,
  Shield,
  AlertTriangle,
  BarChart3,
  Bell,
  Settings,
  Download,
} from "lucide-react";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");

  const stats = [
    {
      label: "Total Users",
      value: "156,420",
      change: "+12.5%",
      positive: true,
      icon: Users,
      breakdown: "142K students • 8K instructors",
    },
    {
      label: "Active Courses",
      value: "2,847",
      change: "+8.2%",
      positive: true,
      icon: BookOpen,
      breakdown: "2.1K published • 747 drafts",
    },
    {
      label: "Total Revenue",
      value: "$1.24M",
      change: "+15.3%",
      positive: true,
      icon: DollarSign,
      breakdown: "This month: $148K",
    },
    {
      label: "Completion Rate",
      value: "67%",
      change: "-2.1%",
      positive: false,
      icon: TrendingUp,
      breakdown: "Industry avg: 58%",
    },
  ];

  const pendingCourses = [
    {
      id: "1",
      title: "Advanced Machine Learning with Python",
      instructor: "Dr. Sarah Chen",
      submitted: "2 hours ago",
      category: "Data Science",
      lessons: 45,
      duration: "12h 30m",
    },
    {
      id: "2",
      title: "UI/UX Design Masterclass 2024",
      instructor: "Michael Torres",
      submitted: "5 hours ago",
      category: "Design",
      lessons: 32,
      duration: "8h 15m",
    },
    {
      id: "3",
      title: "Blockchain Development Fundamentals",
      instructor: "Alex Johnson",
      submitted: "1 day ago",
      category: "Development",
      lessons: 28,
      duration: "10h 45m",
    },
  ];

  const users = [
    {
      id: "1",
      name: "John Smith",
      email: "john.smith@example.com",
      role: "student",
      joined: "Jan 15, 2024",
      courses: 5,
      status: "active",
    },
    {
      id: "2",
      name: "Dr. Angela Yu",
      email: "angela.yu@example.com",
      role: "instructor",
      joined: "Mar 20, 2022",
      courses: 8,
      status: "active",
    },
    {
      id: "3",
      name: "Mark Wilson",
      email: "mark.wilson@example.com",
      role: "student",
      joined: "Feb 28, 2024",
      courses: 2,
      status: "suspended",
    },
    {
      id: "4",
      name: "Emily Davis",
      email: "emily.davis@example.com",
      role: "instructor",
      joined: "Oct 5, 2023",
      courses: 3,
      status: "active",
    },
  ];

  const recentActivity = [
    {
      id: 1,
      action: "New instructor registered",
      user: "Sarah Wilson",
      time: "5 minutes ago",
      type: "info",
    },
    {
      id: 2,
      action: "Course flagged for review",
      user: "Crypto Secrets Course",
      time: "20 minutes ago",
      type: "warning",
    },
    {
      id: 3,
      action: "Refund processed",
      user: "John Doe",
      time: "1 hour ago",
      type: "info",
    },
    {
      id: 4,
      action: "User reported for spam",
      user: "spam_user_123",
      time: "2 hours ago",
      type: "warning",
    },
    {
      id: 5,
      action: "New course published",
      user: "React Mastery 2024",
      time: "3 hours ago",
      type: "success",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground">
              Manage users, courses, and platform analytics
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="icon">
              <Bell className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon">
              <Settings className="h-4 w-4" />
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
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
              <p className="text-xs text-muted-foreground mt-1">{stat.breakdown}</p>
            </div>
          ))}
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="courses">Course Review</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Pending Approvals */}
              <div className="lg:col-span-2 bg-card rounded-xl border border-border">
                <div className="p-6 border-b border-border">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold">Pending Course Approvals</h2>
                    <Badge variant="destructive">{pendingCourses.length} pending</Badge>
                  </div>
                </div>
                <div className="divide-y divide-border">
                  {pendingCourses.map((course) => (
                    <div key={course.id} className="p-4 flex items-center gap-4">
                      <div className="h-16 w-24 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0">
                        <BookOpen className="h-6 w-6 text-primary/50" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium truncate">{course.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          by {course.instructor} • {course.category}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {course.lessons} lessons • {course.duration} • Submitted {course.submitted}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="text-success">
                          <CheckCircle className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="text-destructive">
                          <XCircle className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-4 border-t border-border">
                  <Button variant="outline" className="w-full">
                    View All Pending Courses
                  </Button>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-card rounded-xl border border-border">
                <div className="p-6 border-b border-border">
                  <h2 className="text-lg font-semibold">Recent Activity</h2>
                </div>
                <div className="divide-y divide-border">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="p-4 flex items-start gap-3">
                      <div
                        className={`h-2 w-2 rounded-full mt-2 flex-shrink-0 ${
                          activity.type === "warning"
                            ? "bg-warning"
                            : activity.type === "success"
                            ? "bg-success"
                            : "bg-info"
                        }`}
                      />
                      <div>
                        <p className="text-sm font-medium">{activity.action}</p>
                        <p className="text-xs text-muted-foreground">
                          {activity.user} • {activity.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Charts Placeholder */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-card rounded-xl border border-border p-6">
                <h3 className="font-semibold mb-4">User Growth</h3>
                <div className="h-48 flex items-center justify-center bg-muted/50 rounded-lg">
                  <div className="text-center text-muted-foreground">
                    <BarChart3 className="h-12 w-12 mx-auto mb-2" />
                    <p>User growth chart</p>
                  </div>
                </div>
              </div>
              <div className="bg-card rounded-xl border border-border p-6">
                <h3 className="font-semibold mb-4">Revenue Trends</h3>
                <div className="h-48 flex items-center justify-center bg-muted/50 rounded-lg">
                  <div className="text-center text-muted-foreground">
                    <BarChart3 className="h-12 w-12 mx-auto mb-2" />
                    <p>Revenue trends chart</p>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6">
            <div className="bg-card rounded-xl border border-border">
              <div className="p-6 border-b border-border">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <h2 className="text-lg font-semibold">User Management</h2>
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search users..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 w-64"
                      />
                    </div>
                    <Button variant="outline" size="icon">
                      <Filter className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="text-left p-4 font-medium">User</th>
                      <th className="text-left p-4 font-medium">Role</th>
                      <th className="text-left p-4 font-medium">Joined</th>
                      <th className="text-left p-4 font-medium">Courses</th>
                      <th className="text-left p-4 font-medium">Status</th>
                      <th className="text-right p-4 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {users.map((user) => (
                      <tr key={user.id} className="hover:bg-muted/30 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-sm font-bold text-primary-foreground">
                              {user.name.split(" ").map((n) => n[0]).join("")}
                            </div>
                            <div>
                              <p className="font-medium">{user.name}</p>
                              <p className="text-sm text-muted-foreground">{user.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <Badge variant={user.role === "instructor" ? "default" : "secondary"}>
                            {user.role}
                          </Badge>
                        </td>
                        <td className="p-4 text-muted-foreground">{user.joined}</td>
                        <td className="p-4">{user.courses}</td>
                        <td className="p-4">
                          <Badge
                            variant={user.status === "active" ? "outline" : "destructive"}
                            className={user.status === "active" ? "border-success text-success" : ""}
                          >
                            {user.status}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center justify-end gap-2">
                            <Button variant="ghost" size="icon">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon">
                              <Shield className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="text-destructive">
                              <UserX className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="p-4 border-t border-border flex items-center justify-between">
                <p className="text-sm text-muted-foreground">Showing 4 of 156,420 users</p>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" disabled>Previous</Button>
                  <Button variant="outline" size="sm">Next</Button>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Courses Tab */}
          <TabsContent value="courses" className="space-y-6">
            <div className="bg-card rounded-xl border border-border p-6">
              <h2 className="text-lg font-semibold mb-4">Course Review Queue</h2>
              <div className="space-y-4">
                {pendingCourses.map((course) => (
                  <div key={course.id} className="p-4 rounded-lg border border-border">
                    <div className="flex items-start gap-4">
                      <div className="h-24 w-32 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0">
                        <BookOpen className="h-8 w-8 text-primary/50" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">{course.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          by {course.instructor} • {course.category}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{course.lessons} lessons</span>
                          <span>{course.duration}</span>
                          <span>Submitted {course.submitted}</span>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-2" />
                          Preview
                        </Button>
                        <Button size="sm" className="bg-success hover:bg-success/90">
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Approve
                        </Button>
                        <Button size="sm" variant="destructive">
                          <XCircle className="h-4 w-4 mr-2" />
                          Reject
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <div className="bg-card rounded-xl border border-border p-6">
              <h2 className="text-lg font-semibold mb-4">Flagged Content</h2>
              <div className="space-y-4">
                <div className="p-4 rounded-lg border border-warning/50 bg-warning/5">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-warning flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="font-medium">Suspicious course content reported</p>
                      <p className="text-sm text-muted-foreground">
                        "Get Rich Quick with Crypto" has been flagged by 12 users for misleading content.
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">Reported 2 hours ago</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">Review</Button>
                      <Button size="sm" variant="destructive">Remove</Button>
                    </div>
                  </div>
                </div>
                <div className="p-4 rounded-lg border border-warning/50 bg-warning/5">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-warning flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="font-medium">User harassment report</p>
                      <p className="text-sm text-muted-foreground">
                        User "toxic_commenter" reported for inappropriate comments on multiple courses.
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">Reported 5 hours ago</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">Review</Button>
                      <Button size="sm" variant="destructive">Ban User</Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default AdminDashboard;
