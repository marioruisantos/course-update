import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, BookOpen, Clock, User, Users, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Mock data for a single course
const MOCK_COURSE = {
    id: 1,
    name: "Introduction to Web Development",
    description: "Learn the basics of HTML, CSS, and JavaScript to build modern websites. This comprehensive course covers everything from the fundamentals of web structure to styling and interactivity.",
    instructor: "Dr. Jane Smith",
    duration: "8 weeks",
    level: "Beginner",
    students: 45,
    startDate: "2024-01-15",
    syllabus: [
        "Week 1: HTML Fundamentals",
        "Week 2: CSS Styling & Layouts",
        "Week 3: Responsive Design",
        "Week 4: JavaScript Basics",
        "Week 5: DOM Manipulation",
        "Week 6: Advanced JavaScript",
        "Week 7: Building a Project",
        "Week 8: Deployment & Best Practices"
    ]
};

const CourseDetails = () => {
    const navigate = useNavigate();
    const { id } = useParams();

    // In a real app, fetch course by ID using the id param

    return (
        <div className="min-h-screen bg-[var(--gradient-hero)] py-8 px-4">
            <div className="container max-w-4xl mx-auto">
                <Button
                    variant="ghost"
                    onClick={() => navigate("/")}
                    className="mb-6"
                >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Home
                </Button>

                <Card className="backdrop-blur-sm bg-card/95 mb-8">
                    <CardHeader className="space-y-4">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div className="flex items-center space-x-4">
                                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-lg">
                                    <BookOpen className="h-8 w-8 text-primary-foreground" />
                                </div>
                                <div>
                                    <CardTitle className="text-3xl">{MOCK_COURSE.name}</CardTitle>
                                    <div className="flex items-center gap-2 mt-2">
                                        <Badge variant="secondary">{MOCK_COURSE.level}</Badge>
                                        <span className="text-muted-foreground">•</span>
                                        <span className="text-sm text-muted-foreground">{MOCK_COURSE.duration}</span>
                                    </div>
                                </div>
                            </div>
                            <Button onClick={() => navigate(`/edit-course/${id || 1}`)}>
                                Edit Course
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="flex items-center space-x-3 p-4 rounded-lg bg-accent/10">
                                <User className="h-5 w-5 text-primary" />
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Instructor</p>
                                    <p className="font-semibold">{MOCK_COURSE.instructor}</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3 p-4 rounded-lg bg-accent/10">
                                <Users className="h-5 w-5 text-primary" />
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Enrolled Students</p>
                                    <p className="font-semibold">{MOCK_COURSE.students}</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3 p-4 rounded-lg bg-accent/10">
                                <Calendar className="h-5 w-5 text-primary" />
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Start Date</p>
                                    <p className="font-semibold">{MOCK_COURSE.startDate}</p>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold mb-3">About this Course</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                {MOCK_COURSE.description}
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold mb-3">Syllabus</h3>
                            <div className="grid gap-2">
                                {MOCK_COURSE.syllabus.map((topic, index) => (
                                    <div key={index} className="flex items-center p-3 rounded-md border bg-card/50">
                                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mr-3 text-primary font-bold text-sm">
                                            {index + 1}
                                        </div>
                                        <span>{topic}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default CourseDetails;
