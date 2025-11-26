import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Trash2, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";

// Mock data for courses
const INITIAL_COURSES = [
    { id: 1, name: "Introduction to Web Development", instructor: "Dr. Jane Smith", students: 45 },
    { id: 2, name: "Advanced React Patterns", instructor: "John Doe", students: 32 },
    { id: 3, name: "Data Science Fundamentals", instructor: "Prof. Alan Turing", students: 28 },
    { id: 4, name: "UI/UX Design Principles", instructor: "Sarah Wilson", students: 56 },
];

const DeleteCourse = () => {
    const navigate = useNavigate();
    const [courses, setCourses] = useState(INITIAL_COURSES);

    const handleDelete = (id: number, name: string) => {
        setCourses(courses.filter(course => course.id !== id));
        toast({
            title: "Course Deleted",
            description: `${name} has been removed from the system.`,
            variant: "destructive",
        });
    };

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

                <Card className="backdrop-blur-sm bg-card/95">
                    <CardHeader className="space-y-4 text-center">
                        <div className="mx-auto w-16 h-16 bg-gradient-to-br from-destructive to-primary rounded-full flex items-center justify-center shadow-lg">
                            <Trash2 className="h-8 w-8 text-primary-foreground" />
                        </div>
                        <div>
                            <CardTitle className="text-3xl">Delete Courses</CardTitle>
                            <CardDescription className="text-base mt-2">
                                Manage and remove existing courses from the system
                            </CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {courses.length === 0 ? (
                            <div className="text-center py-12 text-muted-foreground">
                                <BookOpen className="h-12 w-12 mx-auto mb-4 opacity-20" />
                                <p>No courses available to delete.</p>
                            </div>
                        ) : (
                            <div className="grid gap-4">
                                {courses.map((course) => (
                                    <div
                                        key={course.id}
                                        className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
                                    >
                                        <div className="space-y-1">
                                            <h3 className="font-semibold text-lg">{course.name}</h3>
                                            <p className="text-sm text-muted-foreground">
                                                Instructor: {course.instructor} • {course.students} Students
                                            </p>
                                        </div>
                                        <Button
                                            variant="destructive"
                                            size="sm"
                                            onClick={() => handleDelete(course.id, course.name)}
                                        >
                                            <Trash2 className="h-4 w-4 mr-2" />
                                            Delete
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default DeleteCourse;
