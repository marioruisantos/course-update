import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { BookOpen, GraduationCap, Sparkles, Trash2, Users } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[var(--gradient-hero)]">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full shadow-lg mb-4">
            <Sparkles className="h-10 w-10 text-primary-foreground" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            EduManage
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Your comprehensive educational management system for creating courses and managing student registrations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="backdrop-blur-sm bg-card/95 hover:scale-105 transition-transform duration-300 cursor-pointer group" onClick={() => navigate("/create-course")}>
            <CardHeader className="space-y-4">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                <BookOpen className="h-8 w-8 text-primary-foreground" />
              </div>
              <CardTitle className="text-2xl">Create a new Course</CardTitle>
              <CardDescription className="text-base">
                Add new courses to your educational platform with detailed information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="gradient" className="w-full" size="lg">
                Get Started
              </Button>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-sm bg-card/95 hover:scale-105 transition-transform duration-300 cursor-pointer group" onClick={() => navigate("/create-student")}>
            <CardHeader className="space-y-4">
              <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                <GraduationCap className="h-8 w-8 text-primary-foreground" />
              </div>
              <CardTitle className="text-2xl">Register a new Student</CardTitle>
              <CardDescription className="text-base">
                Enroll new students into the system with comprehensive profile details
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="gradient" className="w-full" size="lg">
                Get Started
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-8">
          <Card className="backdrop-blur-sm bg-card/95 hover:scale-105 transition-transform duration-300 cursor-pointer group" onClick={() => navigate("/students")}>
            <CardHeader className="space-y-4">
              <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                <Users className="h-8 w-8 text-primary-foreground" />
              </div>
              <CardTitle className="text-2xl">View Students</CardTitle>
              <CardDescription className="text-base">
                View and manage the list of enrolled students
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="gradient" className="w-full" size="lg">
                View List
              </Button>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-sm bg-card/95 hover:scale-105 transition-transform duration-300 cursor-pointer group border-destructive/20 hover:border-destructive/50" onClick={() => navigate("/delete-student")}>
            <CardHeader className="space-y-4">
              <div className="w-16 h-16 bg-gradient-to-br from-destructive to-primary rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                <Trash2 className="h-8 w-8 text-primary-foreground" />
              </div>
              <CardTitle className="text-2xl">Delete Students</CardTitle>
              <CardDescription className="text-base">
                Remove students from the system
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="destructive" className="w-full" size="lg">
                Manage Students
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-1 gap-8 max-w-2xl mx-auto mt-8">
          <Card className="backdrop-blur-sm bg-card/95 hover:scale-105 transition-transform duration-300 cursor-pointer group border-destructive/20 hover:border-destructive/50" onClick={() => navigate("/delete-course")}>
            <CardHeader className="space-y-4">
              <div className="w-16 h-16 bg-gradient-to-br from-destructive to-primary rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                <Trash2 className="h-8 w-8 text-primary-foreground" />
              </div>
              <CardTitle className="text-2xl">Delete Courses</CardTitle>
              <CardDescription className="text-base">
                Remove existing courses from the system
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="destructive" className="w-full" size="lg">
                Manage Courses
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="mt-16 text-center">
          <p className="text-sm text-muted-foreground">
            Streamline your educational administration with our intuitive management tools
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
