import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Users, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

// Mock data for students
const MOCK_STUDENTS = [
    { id: 1, firstName: "Alice", lastName: "Johnson", email: "alice@example.com", program: "Computer Science" },
    { id: 2, firstName: "Bob", lastName: "Smith", email: "bob@example.com", program: "Business Administration" },
    { id: 3, firstName: "Charlie", lastName: "Brown", email: "charlie@example.com", program: "Engineering" },
    { id: 4, firstName: "Diana", lastName: "Prince", email: "diana@example.com", program: "Data Science" },
    { id: 5, firstName: "Evan", lastName: "Wright", email: "evan@example.com", program: "Design" },
];

const StudentsList = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState("");

    const filteredStudents = MOCK_STUDENTS.filter(student =>
        student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-[var(--gradient-hero)] py-8 px-4">
            <div className="container max-w-5xl mx-auto">
                <Button
                    variant="ghost"
                    onClick={() => navigate("/")}
                    className="mb-6"
                >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Home
                </Button>

                <Card className="backdrop-blur-sm bg-card/95">
                    <CardHeader className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center shadow-lg">
                                    <Users className="h-6 w-6 text-primary-foreground" />
                                </div>
                                <div>
                                    <CardTitle className="text-2xl">Students List</CardTitle>
                                    <CardDescription>
                                        View and manage enrolled students
                                    </CardDescription>
                                </div>
                            </div>
                            <Button onClick={() => navigate("/create-student")}>
                                Add Student
                            </Button>
                        </div>
                        <Input
                            placeholder="Search students..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="max-w-md"
                        />
                    </CardHeader>
                    <CardContent>
                        <div className="rounded-md border">
                            <div className="grid grid-cols-12 gap-4 p-4 border-b bg-muted/50 font-medium text-sm">
                                <div className="col-span-3">Name</div>
                                <div className="col-span-4">Email</div>
                                <div className="col-span-3">Program</div>
                                <div className="col-span-2 text-right">Actions</div>
                            </div>
                            {filteredStudents.length === 0 ? (
                                <div className="p-8 text-center text-muted-foreground">
                                    No students found.
                                </div>
                            ) : (
                                filteredStudents.map((student) => (
                                    <div key={student.id} className="grid grid-cols-12 gap-4 p-4 border-b last:border-0 items-center hover:bg-muted/30 transition-colors">
                                        <div className="col-span-3 font-medium">{student.firstName} {student.lastName}</div>
                                        <div className="col-span-4 text-sm text-muted-foreground">{student.email}</div>
                                        <div className="col-span-3 text-sm">{student.program}</div>
                                        <div className="col-span-2 flex justify-end gap-2">
                                            <Button variant="ghost" size="icon" onClick={() => navigate(`/edit-student/${student.id}`)}>
                                                <Edit className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => navigate("/delete-student")}>
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default StudentsList;
