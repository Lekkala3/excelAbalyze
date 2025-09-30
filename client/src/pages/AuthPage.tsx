import { AuthForm } from "@/components/AuthForm";
import { useLocation } from "wouter";

export default function AuthPage() {
  const [, setLocation] = useLocation();

  const handleLogin = (username: string, password: string) => {
    console.log("Login:", username, password);
    // TODO: Implement actual authentication
    setLocation("/dashboard");
  };

  const handleRegister = (username: string, email: string, password: string) => {
    console.log("Register:", username, email, password);
    // TODO: Implement actual registration
    setLocation("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background to-muted/30">
      <AuthForm onLogin={handleLogin} onRegister={handleRegister} />
    </div>
  );
}
