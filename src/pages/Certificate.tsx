import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Download,
  Share2,
  Linkedin,
  Twitter,
  ChevronLeft,
  Award,
  CheckCircle,
  ExternalLink,
} from "lucide-react";

const Certificate = () => {
  const { id } = useParams();

  // Mock certificate data
  const certificate = {
    id: id || "UC-abc123xyz",
    studentName: "John Smith",
    courseName: "The Complete 2024 Web Development Bootcamp",
    instructorName: "Dr. Angela Yu",
    completionDate: "December 15, 2024",
    courseDuration: "65 hours",
    skills: ["HTML5", "CSS3", "JavaScript", "React", "Node.js", "PostgreSQL"],
  };

  return (
    <div className="min-h-screen bg-muted">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <Link to="/dashboard" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
              <ChevronLeft className="h-5 w-5" />
              <span>Back to Dashboard</span>
            </Link>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Download PDF
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container py-8">
        <div className="max-w-4xl mx-auto">
          {/* Certificate Card */}
          <div className="bg-card rounded-2xl border border-border shadow-xl overflow-hidden">
            {/* Header Banner */}
            <div className="gradient-hero py-8 px-8 text-center text-primary-foreground">
              <Award className="h-16 w-16 mx-auto mb-4" />
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Certificate of Completion</h1>
              <p className="text-primary-foreground/80">This certifies that</p>
            </div>

            {/* Certificate Content */}
            <div className="p-8 md:p-12 text-center">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-gradient mb-6">
                {certificate.studentName}
              </h2>

              <p className="text-lg text-muted-foreground mb-4">
                has successfully completed the online course
              </p>

              <h3 className="text-2xl md:text-3xl font-bold mb-6">
                {certificate.courseName}
              </h3>

              <p className="text-muted-foreground mb-8">
                Taught by <span className="font-semibold text-foreground">{certificate.instructorName}</span>
              </p>

              {/* Skills Badges */}
              <div className="flex flex-wrap justify-center gap-2 mb-8">
                {certificate.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Completion Details */}
              <div className="flex flex-col md:flex-row items-center justify-center gap-8 py-6 border-y border-border">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Completion Date</p>
                  <p className="font-semibold">{certificate.completionDate}</p>
                </div>
                <div className="hidden md:block h-8 w-px bg-border" />
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Course Duration</p>
                  <p className="font-semibold">{certificate.courseDuration}</p>
                </div>
                <div className="hidden md:block h-8 w-px bg-border" />
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Certificate ID</p>
                  <p className="font-mono text-sm">{certificate.id}</p>
                </div>
              </div>

              {/* Signatures */}
              <div className="grid md:grid-cols-2 gap-8 mt-8">
                <div className="text-center">
                  <div className="h-12 flex items-end justify-center mb-2">
                    <span className="font-display text-2xl italic text-muted-foreground">
                      Angela Yu
                    </span>
                  </div>
                  <div className="h-px bg-border w-48 mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Course Instructor</p>
                </div>
                <div className="text-center">
                  <div className="h-12 flex items-end justify-center mb-2">
                    <span className="font-display text-2xl italic text-muted-foreground">
                      EduFlow
                    </span>
                  </div>
                  <div className="h-px bg-border w-48 mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Platform Verification</p>
                </div>
              </div>

              {/* Verification */}
              <div className="mt-8 pt-8 border-t border-border">
                <div className="flex items-center justify-center gap-2 text-success mb-2">
                  <CheckCircle className="h-5 w-5" />
                  <span className="font-medium">Verified Certificate</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Verify at:{" "}
                  <a href={`https://eduflow.com/verify/${certificate.id}`} className="text-primary hover:underline">
                    eduflow.com/verify/{certificate.id}
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Share Section */}
          <div className="mt-8 bg-card rounded-xl border border-border p-6">
            <h3 className="font-semibold mb-4 text-center">Share Your Achievement</h3>
            <div className="flex flex-wrap justify-center gap-3">
              <Button variant="outline">
                <Linkedin className="h-4 w-4 mr-2" />
                Add to LinkedIn
              </Button>
              <Button variant="outline">
                <Twitter className="h-4 w-4 mr-2" />
                Share on Twitter
              </Button>
              <Button variant="outline">
                <ExternalLink className="h-4 w-4 mr-2" />
                Copy Link
              </Button>
            </div>
          </div>

          {/* Related Courses */}
          <div className="mt-8 bg-card rounded-xl border border-border p-6">
            <h3 className="font-semibold mb-4">Continue Learning</h3>
            <p className="text-muted-foreground mb-4">
              Based on your completion, you might be interested in these courses:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <Link to="/course/2" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                <h4 className="font-medium mb-1">Advanced React Patterns</h4>
                <p className="text-sm text-muted-foreground">Deep dive into advanced React concepts</p>
              </Link>
              <Link to="/course/3" className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                <h4 className="font-medium mb-1">Node.js Microservices</h4>
                <p className="text-sm text-muted-foreground">Build scalable backend services</p>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Certificate;
