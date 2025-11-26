import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Trash2, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";

// Mock data for students
const INITIAL_STUDENTS = [
    { id: 1, firstName: "Alice", lastName: "Johnson", email: "alice@example.com", program: "Computer Science" },
    { id: 2, firstName: "Bob", lastName: "Smith", email: "bob@example.com", program: "Business Administration" },
    { id: 3, firstName: "Charlie", lastName: "Brown", email: "charlie@example.com", program: "Engineering" },
    { id: 4, firstName: "Diana", lastName: "Prince", email: "diana@example.com", program: "Data Science" },
];

const DeleteStudent = () => {
    const navigate = useNavigate();
    const [students, setStudents] = useState(INITIAL_STUDENTS);

    const handleDelete = (id: number, name: string) => {
        setStudents(students.filter(student => student.id !== id));
        toast({
            title: "Student Removed",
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
                            <CardTitle className="text-3xl">Delete Students</CardTitle>
                            <CardDescription className="text-base mt-2">
                                Remove students from the system
                            </CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {students.length === 0 ? (
                            <div className="text-center py-12 text-muted-foreground">
                                <Users className="h-12 w-12 mx-auto mb-4 opacity-20" />
                                <p>No students available to delete.</p>
                            </div>
                        ) : (
                            <div className="grid gap-4">
                                {students.map((student) => (
                                    <div
                                        key={student.id}
                                        className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
                                    >
                                        <div className="space-y-1">
                                            <h3 className="font-semibold text-lg">{student.firstName} {student.lastName}</h3>
                                            <p className="text-sm text-muted-foreground">
                                                {student.email} • {student.program}
                                            </p>
                                        </div>
                                        <Button
                                            variant="destructive"
                                            size="sm"
                                            onClick={() => handleDelete(student.id, `${student.firstName} ${student.lastName}`)}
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

export default DeleteStudent;
