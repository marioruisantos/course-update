import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import CreateCourse from "./pages/CreateCourse";
import CreateStudent from "./pages/CreateStudent";
import DeleteCourse from "./pages/DeleteCourse";
import StudentsList from "./pages/StudentsList";
import DeleteStudent from "./pages/DeleteStudent";
import EditCourse from "./pages/EditCourse";
import EditStudent from "./pages/EditStudent";
import CourseDetails from "./pages/CourseDetails";
import NotFound from "./pages/NotFound";
import SignIn from "./pages/SignIn";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/sign-in" element={<SignIn />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/" element={<Index />} />
              <Route path="/create-course" element={<CreateCourse />} />
              <Route path="/create-student" element={<CreateStudent />} />
              <Route path="/delete-course" element={<DeleteCourse />} />
              <Route path="/students" element={<StudentsList />} />
              <Route path="/delete-student" element={<DeleteStudent />} />
              <Route path="/edit-course/:id" element={<EditCourse />} />
              <Route path="/edit-student/:id" element={<EditStudent />} />
              <Route path="/course/:id" element={<CourseDetails />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
