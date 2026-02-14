import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Globe,
  Linkedin,
  Twitter,
  Camera,
  Lock,
  Bell,
  CreditCard,
  Shield,
  BookOpen,
  Award,
  Clock,
  Edit,
  Check,
  Eye,
  EyeOff,
  LogOut,
  Trash2,
} from "lucide-react";

const UserProfile = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [isEditing, setIsEditing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [profile, setProfile] = useState({
    firstName: "John",
    lastName: "Smith",
    email: "john.smith@example.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    bio: "Passionate learner and aspiring full-stack developer. Currently focusing on React and Node.js development.",
    website: "https://johnsmith.dev",
    linkedin: "johnsmith",
    twitter: "@johnsmith",
    avatar: "JS",
  });

  const certificates = [
    {
      id: "1",
      course: "The Complete 2024 Web Development Bootcamp",
      instructor: "Dr. Angela Yu",
      date: "Dec 15, 2024",
      credentialId: "UC-abc123xyz",
    },
    {
      id: "2",
      course: "React - The Complete Guide",
      instructor: "Maximilian Schwarzmüller",
      date: "Nov 28, 2024",
      credentialId: "UC-def456abc",
    },
  ];

  const learningStats = {
    coursesCompleted: 8,
    totalHours: 156,
    certificates: 5,
    streak: 12,
  };

  const notifications = [
    { id: "email_updates", label: "Email updates", description: "Receive course updates and recommendations", enabled: true },
    { id: "marketing", label: "Marketing emails", description: "Promotions, discounts, and special offers", enabled: false },
    { id: "course_announcements", label: "Course announcements", description: "Updates from instructors of enrolled courses", enabled: true },
    { id: "weekly_digest", label: "Weekly digest", description: "Summary of your learning progress", enabled: true },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        {/* Profile Header */}
        <div className="gradient-dark py-12">
          <div className="container">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <div className="relative">
                <div className="h-32 w-32 rounded-full gradient-primary flex items-center justify-center text-4xl font-bold text-primary-foreground">
                  {profile.avatar}
                </div>
                <button className="absolute bottom-0 right-0 h-10 w-10 rounded-full bg-card border-2 border-background flex items-center justify-center hover:bg-muted transition-colors">
                  <Camera className="h-5 w-5" />
                </button>
              </div>
              <div className="text-center md:text-left text-primary-foreground">
                <h1 className="text-3xl font-bold mb-2">
                  {profile.firstName} {profile.lastName}
                </h1>
                <p className="text-primary-foreground/80 mb-4 max-w-xl">{profile.bio}</p>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-primary-foreground/70">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {profile.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Globe className="h-4 w-4" />
                    {profile.website}
                  </span>
                </div>
              </div>
              <div className="md:ml-auto">
                <Button variant="outline" className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" onClick={() => setIsEditing(!isEditing)}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              <div className="bg-primary-foreground/10 rounded-lg p-4 text-center">
                <BookOpen className="h-6 w-6 mx-auto mb-2 text-primary-foreground/70" />
                <p className="text-2xl font-bold text-primary-foreground">{learningStats.coursesCompleted}</p>
                <p className="text-sm text-primary-foreground/70">Courses Completed</p>
              </div>
              <div className="bg-primary-foreground/10 rounded-lg p-4 text-center">
                <Clock className="h-6 w-6 mx-auto mb-2 text-primary-foreground/70" />
                <p className="text-2xl font-bold text-primary-foreground">{learningStats.totalHours}h</p>
                <p className="text-sm text-primary-foreground/70">Learning Hours</p>
              </div>
              <div className="bg-primary-foreground/10 rounded-lg p-4 text-center">
                <Award className="h-6 w-6 mx-auto mb-2 text-primary-foreground/70" />
                <p className="text-2xl font-bold text-primary-foreground">{learningStats.certificates}</p>
                <p className="text-sm text-primary-foreground/70">Certificates</p>
              </div>
              <div className="bg-primary-foreground/10 rounded-lg p-4 text-center">
                <span className="text-2xl block mb-2">🔥</span>
                <p className="text-2xl font-bold text-primary-foreground">{learningStats.streak}</p>
                <p className="text-sm text-primary-foreground/70">Day Streak</p>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="container py-8">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-8">
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="certificates">Certificates</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
              <TabsTrigger value="billing">Billing</TabsTrigger>
            </TabsList>

            {/* Profile Tab */}
            <TabsContent value="profile">
              <div className="bg-card rounded-xl border border-border p-6 max-w-2xl">
                <h2 className="text-xl font-bold mb-6">Personal Information</h2>
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input
                        id="firstName"
                        value={profile.firstName}
                        onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        value={profile.lastName}
                        onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                        disabled={!isEditing}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="email"
                        type="email"
                        value={profile.email}
                        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                        disabled={!isEditing}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="phone"
                        value={profile.phone}
                        onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                        disabled={!isEditing}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="location"
                        value={profile.location}
                        onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                        disabled={!isEditing}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      value={profile.bio}
                      onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                      disabled={!isEditing}
                      className="min-h-[100px]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="website">Website</Label>
                    <div className="relative">
                      <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="website"
                        value={profile.website}
                        onChange={(e) => setProfile({ ...profile, website: e.target.value })}
                        disabled={!isEditing}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="linkedin">LinkedIn</Label>
                      <div className="relative">
                        <Linkedin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="linkedin"
                          value={profile.linkedin}
                          onChange={(e) => setProfile({ ...profile, linkedin: e.target.value })}
                          disabled={!isEditing}
                          className="pl-10"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="twitter">Twitter</Label>
                      <div className="relative">
                        <Twitter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="twitter"
                          value={profile.twitter}
                          onChange={(e) => setProfile({ ...profile, twitter: e.target.value })}
                          disabled={!isEditing}
                          className="pl-10"
                        />
                      </div>
                    </div>
                  </div>

                  {isEditing && (
                    <div className="flex gap-3 pt-4">
                      <Button variant="hero">
                        <Check className="h-4 w-4 mr-2" />
                        Save Changes
                      </Button>
                      <Button variant="outline" onClick={() => setIsEditing(false)}>
                        Cancel
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>

            {/* Certificates Tab */}
            <TabsContent value="certificates">
              <div className="space-y-6">
                <h2 className="text-xl font-bold">Your Certificates</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {certificates.map((cert) => (
                    <div key={cert.id} className="bg-card rounded-xl border border-border overflow-hidden">
                      <div className="gradient-primary p-6 text-center text-primary-foreground">
                        <Award className="h-12 w-12 mx-auto mb-3" />
                        <h3 className="font-semibold">Certificate of Completion</h3>
                      </div>
                      <div className="p-6">
                        <h4 className="font-bold mb-1">{cert.course}</h4>
                        <p className="text-sm text-muted-foreground mb-4">by {cert.instructor}</p>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Issued: {cert.date}</span>
                          <span className="text-muted-foreground">ID: {cert.credentialId}</span>
                        </div>
                        <div className="flex gap-2 mt-4">
                          <Button variant="outline" size="sm" className="flex-1">
                            View Certificate
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1">
                            Share
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Security Tab */}
            <TabsContent value="security">
              <div className="max-w-2xl space-y-6">
                <div className="bg-card rounded-xl border border-border p-6">
                  <div className="flex items-start gap-4">
                    <Lock className="h-6 w-6 text-primary" />
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">Change Password</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Update your password regularly to keep your account secure.
                      </p>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="currentPassword">Current Password</Label>
                          <div className="relative">
                            <Input
                              id="currentPassword"
                              type={showPassword ? "text" : "password"}
                              placeholder="Enter current password"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                            >
                              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="newPassword">New Password</Label>
                          <Input
                            id="newPassword"
                            type="password"
                            placeholder="Enter new password"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="confirmPassword">Confirm New Password</Label>
                          <Input
                            id="confirmPassword"
                            type="password"
                            placeholder="Confirm new password"
                          />
                        </div>
                        <Button>Update Password</Button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-card rounded-xl border border-border p-6">
                  <div className="flex items-start gap-4">
                    <Shield className="h-6 w-6 text-primary" />
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">Two-Factor Authentication</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Add an extra layer of security to your account.
                      </p>
                      <Button variant="outline">Enable 2FA</Button>
                    </div>
                  </div>
                </div>

                <div className="bg-card rounded-xl border border-destructive/30 p-6">
                  <div className="flex items-start gap-4">
                    <Trash2 className="h-6 w-6 text-destructive" />
                    <div className="flex-1">
                      <h3 className="font-semibold text-destructive mb-1">Delete Account</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Permanently delete your account and all associated data. This action cannot be undone.
                      </p>
                      <Button variant="destructive">Delete Account</Button>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Notifications Tab */}
            <TabsContent value="notifications">
              <div className="bg-card rounded-xl border border-border p-6 max-w-2xl">
                <h2 className="text-xl font-bold mb-6">Notification Preferences</h2>
                <div className="space-y-6">
                  {notifications.map((notif) => (
                    <div key={notif.id} className="flex items-center justify-between py-2">
                      <div>
                        <p className="font-medium">{notif.label}</p>
                        <p className="text-sm text-muted-foreground">{notif.description}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked={notif.enabled} className="sr-only peer" />
                        <div className="w-11 h-6 bg-muted rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                      </label>
                    </div>
                  ))}
                </div>
                <div className="pt-6 mt-6 border-t border-border">
                  <Button>Save Preferences</Button>
                </div>
              </div>
            </TabsContent>

            {/* Billing Tab */}
            <TabsContent value="billing">
              <div className="max-w-2xl space-y-6">
                <div className="bg-card rounded-xl border border-border p-6">
                  <div className="flex items-start gap-4">
                    <CreditCard className="h-6 w-6 text-primary" />
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">Payment Methods</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Manage your payment methods for course purchases.
                      </p>
                      <div className="p-4 rounded-lg border border-border flex items-center gap-4">
                        <div className="h-10 w-16 bg-gradient-to-br from-primary to-primary/50 rounded flex items-center justify-center text-primary-foreground text-xs font-bold">
                          VISA
                        </div>
                        <div>
                          <p className="font-medium">•••• •••• •••• 4242</p>
                          <p className="text-sm text-muted-foreground">Expires 12/2025</p>
                        </div>
                        <Badge variant="outline" className="ml-auto">Default</Badge>
                      </div>
                      <Button variant="outline" className="mt-4">
                        Add Payment Method
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="bg-card rounded-xl border border-border p-6">
                  <h3 className="font-semibold mb-4">Purchase History</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between py-3 border-b border-border">
                      <div>
                        <p className="font-medium">The Complete Web Development Bootcamp</p>
                        <p className="text-sm text-muted-foreground">Dec 1, 2024</p>
                      </div>
                      <p className="font-semibold">$14.99</p>
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-border">
                      <div>
                        <p className="font-medium">React - The Complete Guide</p>
                        <p className="text-sm text-muted-foreground">Nov 15, 2024</p>
                      </div>
                      <p className="font-semibold">$12.99</p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default UserProfile;
