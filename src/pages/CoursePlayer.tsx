import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Maximize,
  Settings,
  CheckCircle,
  PlayCircle,
  FileText,
  Download,
  ChevronLeft,
  Menu,
  X,
  BookOpen,
  Clock,
  Award,
  MessageSquare,
  ThumbsUp,
  Bookmark,
  Share2,
  Pencil,
} from "lucide-react";

const CoursePlayer = () => {
  const { courseId, lessonId } = useParams();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<"content" | "notes" | "qa">("content");
  const [notes, setNotes] = useState("");
  const [progress, setProgress] = useState(35);

  // Mock course data
  const course = {
    id: courseId || "1",
    title: "The Complete 2024 Web Development Bootcamp",
    instructor: "Dr. Angela Yu",
    currentLesson: {
      id: lessonId || "1",
      title: "Introduction to HTML",
      duration: "12:30",
      moduleTitle: "Front-End Web Development",
    },
    overallProgress: 35,
    modules: [
      {
        id: "1",
        title: "Front-End Web Development",
        lessons: [
          { id: "1", title: "Introduction to HTML", duration: "12:30", completed: true, type: "video" },
          { id: "2", title: "HTML Structure & Elements", duration: "18:45", completed: true, type: "video" },
          { id: "3", title: "CSS Fundamentals", duration: "22:15", completed: false, current: true, type: "video" },
          { id: "4", title: "HTML & CSS Quiz", questions: 10, completed: false, type: "quiz" },
          { id: "5", title: "Cheat Sheet: HTML Tags", completed: false, type: "resource" },
        ],
      },
      {
        id: "2",
        title: "Introduction to JavaScript",
        lessons: [
          { id: "6", title: "JavaScript Basics", duration: "15:00", completed: false, type: "video" },
          { id: "7", title: "Variables and Data Types", duration: "20:30", completed: false, type: "video" },
          { id: "8", title: "Functions & Scope", duration: "25:00", completed: false, type: "video" },
          { id: "9", title: "Build a Calculator", completed: false, type: "project" },
        ],
      },
      {
        id: "3",
        title: "React.js Development",
        lessons: [
          { id: "10", title: "Introduction to React", duration: "18:00", completed: false, type: "video" },
          { id: "11", title: "Components & Props", duration: "22:00", completed: false, type: "video" },
          { id: "12", title: "State Management", duration: "28:00", completed: false, type: "video" },
          { id: "13", title: "Build a Todo App", completed: false, type: "project" },
        ],
      },
    ],
  };

  const completedLessons = course.modules.reduce(
    (acc, mod) => acc + mod.lessons.filter((l) => l.completed).length,
    0
  );
  const totalLessons = course.modules.reduce((acc, mod) => acc + mod.lessons.length, 0);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Navigation */}
      <header className="h-14 bg-card border-b border-border flex items-center px-4 gap-4 flex-shrink-0">
        <Link to={`/course/${courseId}`} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
          <ChevronLeft className="h-5 w-5" />
          <span className="hidden sm:inline">Back to course</span>
        </Link>

        <div className="flex-1 min-w-0">
          <h1 className="font-semibold truncate text-sm">{course.title}</h1>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground">
            <span>{completedLessons}/{totalLessons} lessons</span>
            <Progress value={progress} className="w-24 h-2" />
          </div>
          <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden">
            {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Video Player */}
          <div className="relative bg-foreground aspect-video w-full max-h-[60vh]">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-primary-foreground">
                <div className="h-20 w-20 rounded-full gradient-primary flex items-center justify-center mx-auto mb-4 cursor-pointer hover:scale-110 transition-transform" onClick={() => setIsPlaying(!isPlaying)}>
                  {isPlaying ? (
                    <Pause className="h-8 w-8" />
                  ) : (
                    <Play className="h-8 w-8 ml-1" />
                  )}
                </div>
                <p className="text-lg font-medium">{course.currentLesson.title}</p>
                <p className="text-sm opacity-70">{course.currentLesson.moduleTitle}</p>
              </div>
            </div>

            {/* Video Controls */}
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-foreground/90 to-transparent p-4">
              {/* Progress Bar */}
              <div className="mb-3">
                <div className="h-1 bg-primary-foreground/30 rounded-full cursor-pointer group">
                  <div className="h-1 bg-primary rounded-full w-1/3 relative group-hover:h-1.5 transition-all">
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 h-3 w-3 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-primary-foreground">
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/20">
                    <SkipBack className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/20" onClick={() => setIsPlaying(!isPlaying)}>
                    {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                  </Button>
                  <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/20">
                    <SkipForward className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/20" onClick={() => setIsMuted(!isMuted)}>
                    {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                  </Button>
                  <span className="text-sm ml-2">4:23 / {course.currentLesson.duration}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/20">
                    <Settings className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/20">
                    <Maximize className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Lesson Info & Actions */}
          <div className="p-4 border-b border-border flex-shrink-0">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold">{course.currentLesson.title}</h2>
                <p className="text-sm text-muted-foreground">{course.currentLesson.moduleTitle} • {course.instructor}</p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <ThumbsUp className="h-4 w-4 mr-2" />
                  Helpful
                </Button>
                <Button variant="outline" size="sm">
                  <Bookmark className="h-4 w-4 mr-2" />
                  Save
                </Button>
                <Button variant="outline" size="sm">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>
          </div>

          {/* Tabs for mobile */}
          <div className="lg:hidden border-b border-border">
            <div className="flex">
              {[
                { id: "content", label: "Content", icon: BookOpen },
                { id: "notes", label: "Notes", icon: Pencil },
                { id: "qa", label: "Q&A", icon: MessageSquare },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`flex-1 py-3 px-4 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <tab.icon className="h-4 w-4" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Notes Section - Desktop shows below video, Mobile shows in tabs */}
          <div className={`flex-1 overflow-auto p-4 ${activeTab !== "notes" && "hidden lg:block"}`}>
            <div className="max-w-3xl mx-auto">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Pencil className="h-4 w-4" />
                Your Notes
              </h3>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Take notes while watching... Your notes are automatically saved."
                className="w-full h-40 p-4 rounded-lg border border-border bg-card resize-none focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <p className="text-xs text-muted-foreground mt-2">Notes are saved automatically and synced across devices.</p>
            </div>
          </div>

          {/* Q&A Section - Mobile only */}
          <div className={`flex-1 overflow-auto p-4 ${activeTab !== "qa" && "hidden"} lg:hidden`}>
            <div className="text-center py-8 text-muted-foreground">
              <MessageSquare className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No questions yet for this lesson.</p>
              <Button className="mt-4">Ask a Question</Button>
            </div>
          </div>
        </div>

        {/* Sidebar - Course Content */}
        <aside className={`w-80 lg:w-96 border-l border-border bg-card flex-shrink-0 overflow-hidden flex flex-col ${
          sidebarOpen ? "block" : "hidden lg:flex"
        } ${activeTab !== "content" && "hidden lg:flex"}`}>
          <div className="p-4 border-b border-border flex-shrink-0">
            <h3 className="font-semibold">Course content</h3>
            <p className="text-sm text-muted-foreground">
              {completedLessons} of {totalLessons} lessons completed ({Math.round((completedLessons / totalLessons) * 100)}%)
            </p>
          </div>

          <ScrollArea className="flex-1">
            <Accordion type="multiple" defaultValue={["1"]} className="divide-y divide-border">
              {course.modules.map((module) => (
                <AccordionItem key={module.id} value={module.id} className="border-0">
                  <AccordionTrigger className="px-4 py-3 hover:bg-muted/50 text-left">
                    <div className="flex-1 pr-4">
                      <p className="font-medium text-sm">{module.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {module.lessons.filter((l) => l.completed).length}/{module.lessons.length} • {module.lessons.filter((l) => "duration" in l).reduce((acc, l) => acc + (l.duration ? parseInt(l.duration) : 0), 0)} min
                      </p>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-0">
                    <ul>
                      {module.lessons.map((lesson) => (
                        <li key={lesson.id}>
                          <Link
                            to={`/learn/${course.id}/lesson/${lesson.id}`}
                            className={`flex items-center gap-3 px-4 py-3 text-sm hover:bg-muted/50 transition-colors ${
                              lesson.current ? "bg-primary/10 border-l-2 border-primary" : ""
                            }`}
                          >
                            <div className="flex-shrink-0">
                              {lesson.completed ? (
                                <CheckCircle className="h-4 w-4 text-success" />
                              ) : lesson.type === "video" ? (
                                <PlayCircle className="h-4 w-4 text-muted-foreground" />
                              ) : lesson.type === "quiz" ? (
                                <FileText className="h-4 w-4 text-muted-foreground" />
                              ) : lesson.type === "resource" ? (
                                <Download className="h-4 w-4 text-muted-foreground" />
                              ) : (
                                <Award className="h-4 w-4 text-accent" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className={`truncate ${lesson.current ? "font-medium" : ""}`}>{lesson.title}</p>
                              {lesson.duration && (
                                <p className="text-xs text-muted-foreground flex items-center gap-1">
                                  <Clock className="h-3 w-3" />
                                  {lesson.duration}
                                </p>
                              )}
                              {lesson.questions && (
                                <p className="text-xs text-muted-foreground">
                                  {lesson.questions} questions
                                </p>
                              )}
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </ScrollArea>

          {/* Mark Complete Button */}
          <div className="p-4 border-t border-border flex-shrink-0">
            <Button variant="hero" className="w-full">
              <CheckCircle className="h-4 w-4 mr-2" />
              Mark as Complete
            </Button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default CoursePlayer;
