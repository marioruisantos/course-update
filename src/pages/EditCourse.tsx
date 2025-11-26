import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, BookOpen } from "lucide-react";

const courseSchema = z.object({
    name: z.string().trim().min(3, "Course name must be at least 3 characters").max(100, "Course name must be less than 100 characters"),
    description: z.string().trim().min(10, "Description must be at least 10 characters").max(500, "Description must be less than 500 characters"),
    instructor: z.string().trim().min(2, "Instructor name must be at least 2 characters").max(100, "Instructor name must be less than 100 characters"),
    duration: z.string().trim().min(1, "Duration is required"),
    level: z.string().min(1, "Please select a course level"),
});

type CourseFormValues = z.infer<typeof courseSchema>;

// Mock data for a single course
const MOCK_COURSE = {
    id: 1,
    name: "Introduction to Web Development",
    description: "Learn the basics of HTML, CSS, and JavaScript to build modern websites.",
    instructor: "Dr. Jane Smith",
    duration: "8 weeks",
    level: "beginner",
};

const EditCourse = () => {
    const navigate = useNavigate();
    const { id } = useParams();

    const form = useForm<CourseFormValues>({
        resolver: zodResolver(courseSchema),
        defaultValues: {
            name: "",
            description: "",
            instructor: "",
            duration: "",
            level: "",
        },
    });

    useEffect(() => {
        // Simulate fetching data
        if (id) {
            // In a real app, fetch course by ID
            form.reset(MOCK_COURSE);
        }
    }, [id, form]);

    const onSubmit = (data: CourseFormValues) => {
        toast({
            title: "Course Updated Successfully!",
            description: `${data.name} has been updated.`,
        });
        navigate("/");
    };

    return (
        <div className="min-h-screen bg-[var(--gradient-hero)] py-8 px-4">
            <div className="container max-w-2xl mx-auto">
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
                        <div className="mx-auto w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-lg">
                            <BookOpen className="h-8 w-8 text-primary-foreground" />
                        </div>
                        <div>
                            <CardTitle className="text-3xl">Edit Course</CardTitle>
                            <CardDescription className="text-base mt-2">
                                Update course information
                            </CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <FormField
                                    control={form.control}
                                    name="name"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Course Name</FormLabel>
                                            <FormControl>
                                                <Input placeholder="e.g., Introduction to Web Development" {...field} />
                                            </FormControl>
                                            <FormDescription>The full name of the course</FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="description"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Course Description</FormLabel>
                                            <FormControl>
                                                <Textarea
                                                    placeholder="Describe what students will learn in this course..."
                                                    className="min-h-[120px]"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormDescription>A brief overview of the course content</FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="instructor"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Instructor Name</FormLabel>
                                            <FormControl>
                                                <Input placeholder="e.g., Dr. Jane Smith" {...field} />
                                            </FormControl>
                                            <FormDescription>The primary instructor for this course</FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="duration"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Course Duration</FormLabel>
                                            <FormControl>
                                                <Input placeholder="e.g., 8 weeks, 3 months" {...field} />
                                            </FormControl>
                                            <FormDescription>How long the course will run</FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="level"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Course Level</FormLabel>
                                            <Select onValueChange={field.onChange} value={field.value}>
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select course level" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    <SelectItem value="beginner">Beginner</SelectItem>
                                                    <SelectItem value="intermediate">Intermediate</SelectItem>
                                                    <SelectItem value="advanced">Advanced</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormDescription>The difficulty level of this course</FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <Button type="submit" variant="gradient" className="w-full" size="lg">
                                    Update Course
                                </Button>
                            </form>
                        </Form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default EditCourse;
