import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ChevronLeft,
  ChevronRight,
  Check,
  Upload,
  Image,
  Video,
  FileText,
  Plus,
  GripVertical,
  Trash2,
  Edit,
  Eye,
  Save,
  BookOpen,
  DollarSign,
  Settings,
  Target,
  Layers,
  CheckCircle,
} from "lucide-react";

type Step = "basics" | "curriculum" | "pricing" | "settings" | "review";

interface Lesson {
  id: string;
  title: string;
  type: "video" | "article" | "quiz";
  duration?: string;
  uploaded?: boolean;
}

interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

const CourseBuilder = () => {
  const [currentStep, setCurrentStep] = useState<Step>("basics");
  const [courseData, setCourseData] = useState({
    title: "",
    subtitle: "",
    description: "",
    category: "",
    level: "",
    language: "",
    thumbnail: null as File | null,
    promoVideo: null as File | null,
    price: "",
    currency: "USD",
    whatYouWillLearn: ["", "", "", ""],
    requirements: [""],
    targetAudience: [""],
  });

  const [modules, setModules] = useState<Module[]>([
    {
      id: "1",
      title: "Getting Started",
      lessons: [
        { id: "1-1", title: "Welcome to the Course", type: "video", duration: "5:00", uploaded: true },
        { id: "1-2", title: "Course Overview", type: "video", duration: "8:00", uploaded: false },
      ],
    },
  ]);

  const steps: { id: Step; label: string; icon: React.ElementType }[] = [
    { id: "basics", label: "Course Basics", icon: BookOpen },
    { id: "curriculum", label: "Curriculum", icon: Layers },
    { id: "pricing", label: "Pricing", icon: DollarSign },
    { id: "settings", label: "Settings", icon: Settings },
    { id: "review", label: "Review", icon: CheckCircle },
  ];

  const currentStepIndex = steps.findIndex((s) => s.id === currentStep);
  const progressPercent = ((currentStepIndex + 1) / steps.length) * 100;

  const addModule = () => {
    const newModule: Module = {
      id: Date.now().toString(),
      title: `Module ${modules.length + 1}`,
      lessons: [],
    };
    setModules([...modules, newModule]);
  };

  const addLesson = (moduleId: string) => {
    setModules(
      modules.map((mod) =>
        mod.id === moduleId
          ? {
              ...mod,
              lessons: [
                ...mod.lessons,
                {
                  id: `${moduleId}-${mod.lessons.length + 1}`,
                  title: `New Lesson`,
                  type: "video",
                  uploaded: false,
                },
              ],
            }
          : mod
      )
    );
  };

  const removeLesson = (moduleId: string, lessonId: string) => {
    setModules(
      modules.map((mod) =>
        mod.id === moduleId
          ? { ...mod, lessons: mod.lessons.filter((l) => l.id !== lessonId) }
          : mod
      )
    );
  };

  const removeModule = (moduleId: string) => {
    setModules(modules.filter((mod) => mod.id !== moduleId));
  };

  const updateLearningOutcome = (index: number, value: string) => {
    const updated = [...courseData.whatYouWillLearn];
    updated[index] = value;
    setCourseData({ ...courseData, whatYouWillLearn: updated });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="h-16 bg-card border-b border-border flex items-center px-6 sticky top-0 z-50">
        <Link to="/studio" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
          <ChevronLeft className="h-5 w-5" />
          <span>Back to Studio</span>
        </Link>

        <div className="flex-1 text-center">
          <h1 className="font-semibold">Course Builder</h1>
          <p className="text-xs text-muted-foreground">
            {courseData.title || "Untitled Course"}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <Save className="h-4 w-4 mr-2" />
            Save Draft
          </Button>
          <Button variant="outline" size="sm">
            <Eye className="h-4 w-4 mr-2" />
            Preview
          </Button>
        </div>
      </header>

      <div className="container py-8 max-w-5xl">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <button
                key={step.id}
                onClick={() => setCurrentStep(step.id)}
                className={`flex flex-col items-center gap-2 group ${
                  index <= currentStepIndex ? "text-primary" : "text-muted-foreground"
                }`}
              >
                <div
                  className={`h-10 w-10 rounded-full flex items-center justify-center transition-all ${
                    step.id === currentStep
                      ? "gradient-primary text-primary-foreground"
                      : index < currentStepIndex
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted group-hover:bg-muted-foreground/20"
                  }`}
                >
                  {index < currentStepIndex ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    <step.icon className="h-5 w-5" />
                  )}
                </div>
                <span className="text-xs font-medium hidden sm:block">{step.label}</span>
              </button>
            ))}
          </div>
          <Progress value={progressPercent} className="h-1" />
        </div>

        {/* Step Content */}
        <div className="bg-card rounded-xl border border-border p-6">
          {/* Basics Step */}
          {currentStep === "basics" && (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-2">Course Basics</h2>
                <p className="text-muted-foreground">
                  Tell us about your course. This information will appear on your course landing page.
                </p>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="title">Course Title *</Label>
                  <Input
                    id="title"
                    placeholder="e.g., Complete Web Development Bootcamp"
                    value={courseData.title}
                    onChange={(e) => setCourseData({ ...courseData, title: e.target.value })}
                    className="text-lg"
                  />
                  <p className="text-xs text-muted-foreground">
                    A compelling title that describes your course. Max 60 characters.
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subtitle">Course Subtitle *</Label>
                  <Input
                    id="subtitle"
                    placeholder="e.g., Learn HTML, CSS, JavaScript, React, Node.js and more"
                    value={courseData.subtitle}
                    onChange={(e) => setCourseData({ ...courseData, subtitle: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Course Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe what students will learn and why they should take your course..."
                    value={courseData.description}
                    onChange={(e) => setCourseData({ ...courseData, description: e.target.value })}
                    className="min-h-[150px]"
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Category *</Label>
                    <Select
                      value={courseData.category}
                      onValueChange={(value) => setCourseData({ ...courseData, category: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="development">Development</SelectItem>
                        <SelectItem value="business">Business</SelectItem>
                        <SelectItem value="design">Design</SelectItem>
                        <SelectItem value="marketing">Marketing</SelectItem>
                        <SelectItem value="photography">Photography</SelectItem>
                        <SelectItem value="music">Music</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Level *</Label>
                    <Select
                      value={courseData.level}
                      onValueChange={(value) => setCourseData({ ...courseData, level: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner</SelectItem>
                        <SelectItem value="intermediate">Intermediate</SelectItem>
                        <SelectItem value="advanced">Advanced</SelectItem>
                        <SelectItem value="all">All Levels</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Language *</Label>
                    <Select
                      value={courseData.language}
                      onValueChange={(value) => setCourseData({ ...courseData, language: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select language" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="english">English</SelectItem>
                        <SelectItem value="spanish">Spanish</SelectItem>
                        <SelectItem value="french">French</SelectItem>
                        <SelectItem value="german">German</SelectItem>
                        <SelectItem value="japanese">Japanese</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Course Thumbnail */}
                <div className="space-y-2">
                  <Label>Course Thumbnail</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                    <Image className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <p className="font-medium mb-1">Upload course thumbnail</p>
                    <p className="text-sm text-muted-foreground mb-4">
                      Recommended: 1280x720px (16:9), JPG or PNG
                    </p>
                    <Button variant="outline" size="sm">
                      <Upload className="h-4 w-4 mr-2" />
                      Choose File
                    </Button>
                  </div>
                </div>

                {/* What You'll Learn */}
                <div className="space-y-4">
                  <div>
                    <Label>What will students learn? *</Label>
                    <p className="text-sm text-muted-foreground">
                      Add at least 4 learning objectives. These appear on your landing page.
                    </p>
                  </div>
                  {courseData.whatYouWillLearn.map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                      <Input
                        placeholder={`Learning objective ${index + 1}`}
                        value={item}
                        onChange={(e) => updateLearningOutcome(index, e.target.value)}
                      />
                    </div>
                  ))}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setCourseData({
                        ...courseData,
                        whatYouWillLearn: [...courseData.whatYouWillLearn, ""],
                      })
                    }
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add More
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Curriculum Step */}
          {currentStep === "curriculum" && (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-2">Course Curriculum</h2>
                <p className="text-muted-foreground">
                  Build your course structure with modules and lessons. Drag to reorder.
                </p>
              </div>

              <div className="space-y-4">
                {modules.map((module, moduleIndex) => (
                  <div key={module.id} className="border border-border rounded-lg overflow-hidden">
                    {/* Module Header */}
                    <div className="bg-muted/50 p-4 flex items-center gap-3">
                      <GripVertical className="h-5 w-5 text-muted-foreground cursor-move" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">Module {moduleIndex + 1}</Badge>
                          <Input
                            value={module.title}
                            onChange={(e) =>
                              setModules(
                                modules.map((m) =>
                                  m.id === module.id ? { ...m, title: e.target.value } : m
                                )
                              )
                            }
                            className="max-w-xs font-medium border-0 bg-transparent p-0 h-auto focus-visible:ring-0"
                          />
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {module.lessons.length} lessons
                        </p>
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => removeModule(module.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>

                    {/* Lessons */}
                    <div className="divide-y divide-border">
                      {module.lessons.map((lesson, lessonIndex) => (
                        <div key={lesson.id} className="p-4 flex items-center gap-3 hover:bg-muted/30 transition-colors">
                          <GripVertical className="h-5 w-5 text-muted-foreground cursor-move" />
                          <div className="h-8 w-8 rounded bg-muted flex items-center justify-center">
                            {lesson.type === "video" ? (
                              <Video className="h-4 w-4 text-muted-foreground" />
                            ) : lesson.type === "article" ? (
                              <FileText className="h-4 w-4 text-muted-foreground" />
                            ) : (
                              <FileText className="h-4 w-4 text-muted-foreground" />
                            )}
                          </div>
                          <div className="flex-1">
                            <Input
                              value={lesson.title}
                              onChange={(e) =>
                                setModules(
                                  modules.map((m) =>
                                    m.id === module.id
                                      ? {
                                          ...m,
                                          lessons: m.lessons.map((l) =>
                                            l.id === lesson.id ? { ...l, title: e.target.value } : l
                                          ),
                                        }
                                      : m
                                  )
                                )
                              }
                              className="border-0 bg-transparent p-0 h-auto focus-visible:ring-0"
                            />
                            {lesson.duration && (
                              <p className="text-xs text-muted-foreground">{lesson.duration}</p>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            {lesson.uploaded ? (
                              <Badge className="bg-success/10 text-success border-success/20">
                                <CheckCircle className="h-3 w-3 mr-1" />
                                Uploaded
                              </Badge>
                            ) : (
                              <Button variant="outline" size="sm">
                                <Upload className="h-4 w-4 mr-2" />
                                Upload
                              </Button>
                            )}
                            <Button variant="ghost" size="icon">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" onClick={() => removeLesson(module.id, lesson.id)}>
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        </div>
                      ))}

                      {/* Add Lesson Button */}
                      <button
                        onClick={() => addLesson(module.id)}
                        className="w-full p-4 text-sm text-muted-foreground hover:text-primary hover:bg-muted/50 transition-colors flex items-center justify-center gap-2"
                      >
                        <Plus className="h-4 w-4" />
                        Add Lesson
                      </button>
                    </div>
                  </div>
                ))}

                {/* Add Module Button */}
                <Button variant="outline" className="w-full" onClick={addModule}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Module
                </Button>
              </div>
            </div>
          )}

          {/* Pricing Step */}
          {currentStep === "pricing" && (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-2">Pricing</h2>
                <p className="text-muted-foreground">
                  Set your course price. You can change this later.
                </p>
              </div>

              <div className="max-w-md space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="price">Course Price</Label>
                  <div className="flex gap-2">
                    <Select
                      value={courseData.currency}
                      onValueChange={(value) => setCourseData({ ...courseData, currency: value })}
                    >
                      <SelectTrigger className="w-24">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USD">USD</SelectItem>
                        <SelectItem value="EUR">EUR</SelectItem>
                        <SelectItem value="GBP">GBP</SelectItem>
                      </SelectContent>
                    </Select>
                    <Input
                      id="price"
                      type="number"
                      placeholder="49.99"
                      value={courseData.price}
                      onChange={(e) => setCourseData({ ...courseData, price: e.target.value })}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Recommended price range: $19.99 - $199.99
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-muted/50 border border-border">
                  <h4 className="font-medium mb-2">💡 Pricing Tips</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Courses priced between $49-99 have the highest conversion rate</li>
                    <li>• Consider launching with a promotional discount</li>
                    <li>• You can offer coupons and time-limited discounts</li>
                  </ul>
                </div>

                <div className="flex items-center gap-2">
                  <input type="checkbox" id="free" className="rounded" />
                  <Label htmlFor="free" className="font-normal">Make this course free</Label>
                </div>
              </div>
            </div>
          )}

          {/* Settings Step */}
          {currentStep === "settings" && (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-2">Course Settings</h2>
                <p className="text-muted-foreground">
                  Configure additional options for your course.
                </p>
              </div>

              <div className="space-y-6 max-w-2xl">
                <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                  <div>
                    <p className="font-medium">Certificate of Completion</p>
                    <p className="text-sm text-muted-foreground">
                      Issue certificates when students complete your course
                    </p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                  <div>
                    <p className="font-medium">Direct Messaging</p>
                    <p className="text-sm text-muted-foreground">
                      Allow students to send you private messages
                    </p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                  <div>
                    <p className="font-medium">Q&A Section</p>
                    <p className="text-sm text-muted-foreground">
                      Enable question and answer section for lessons
                    </p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                  <div>
                    <p className="font-medium">Course Reviews</p>
                    <p className="text-sm text-muted-foreground">
                      Allow students to leave reviews and ratings
                    </p>
                  </div>
                  <input type="checkbox" defaultChecked className="rounded" />
                </div>
              </div>
            </div>
          )}

          {/* Review Step */}
          {currentStep === "review" && (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-2">Review & Publish</h2>
                <p className="text-muted-foreground">
                  Review your course details before submitting for review.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-semibold">Course Details</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Title</span>
                      <span className="font-medium">{courseData.title || "Not set"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Category</span>
                      <span className="font-medium capitalize">{courseData.category || "Not set"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Level</span>
                      <span className="font-medium capitalize">{courseData.level || "Not set"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Language</span>
                      <span className="font-medium capitalize">{courseData.language || "Not set"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Price</span>
                      <span className="font-medium">
                        {courseData.price ? `$${courseData.price}` : "Free"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold">Content</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Modules</span>
                      <span className="font-medium">{modules.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Lessons</span>
                      <span className="font-medium">
                        {modules.reduce((acc, mod) => acc + mod.lessons.length, 0)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Videos Uploaded</span>
                      <span className="font-medium">
                        {modules.reduce(
                          (acc, mod) => acc + mod.lessons.filter((l) => l.uploaded).length,
                          0
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-warning/10 border border-warning/20">
                <h4 className="font-medium text-warning mb-2">Before you submit</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Make sure all videos are uploaded and processed</li>
                  <li>• Review your course landing page</li>
                  <li>• Our team will review your course within 2 business days</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between mt-6">
          <Button
            variant="outline"
            onClick={() => {
              const prevIndex = currentStepIndex - 1;
              if (prevIndex >= 0) setCurrentStep(steps[prevIndex].id);
            }}
            disabled={currentStepIndex === 0}
          >
            <ChevronLeft className="h-4 w-4 mr-2" />
            Previous
          </Button>

          {currentStep === "review" ? (
            <Button variant="hero">
              Submit for Review
              <CheckCircle className="h-4 w-4 ml-2" />
            </Button>
          ) : (
            <Button
              onClick={() => {
                const nextIndex = currentStepIndex + 1;
                if (nextIndex < steps.length) setCurrentStep(steps[nextIndex].id);
              }}
            >
              Next
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseBuilder;
