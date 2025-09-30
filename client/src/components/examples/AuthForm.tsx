import { AuthForm } from "../AuthForm";

export default function AuthFormExample() {
  return (
    <div className="p-8 min-h-screen flex items-center justify-center">
      <AuthForm
        onLogin={(username, password) => console.log("Login:", username, password)}
        onRegister={(username, email, password) => console.log("Register:", username, email, password)}
      />
    </div>
  );
}
