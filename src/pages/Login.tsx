import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff, Lock, Mail, Cpu } from "lucide-react";
import { auth } from "@/lib/firebase";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";
import logoImage from "@/assets/faviconteckno.svg";

export default function Login() {
  const { user, login, isLoading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Redirect if already authenticated
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast({
        title: "Validation Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    const success = await login(email, password);
    
    if (success) {
      toast({
        title: "Login Successful",
        description: "Welcome to AI Bug Triage Dashboard",
      });
    } else {
      toast({
        title: "Login Failed",
        description: "Invalid credentials. Please check your email and password.",
        variant: "destructive",
      });
    }
    setIsSubmitting(false);
  };

  const handleGoogleSignIn = async () => {
    setIsSubmitting(true);
    const provider = new GoogleAuthProvider();
    try {
      const res = await signInWithPopup(auth, provider);
      // AuthContext onAuthStateChanged will pick up the user; show toast
      toast({ title: "Google Sign In", description: `Signed in as ${res.user.email}` });
    } catch (e: any) {
      toast({ title: "Sign in failed", description: e?.message || "Google sign-in failed", variant: "destructive" });
    }
    setIsSubmitting(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse-glow">
          <Cpu className="w-16 h-16 text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/20 to-secondary/10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.1)_0%,transparent_50%)]" />
      
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <Card className="glass-card p-8 space-y-6">
            {/* Logo and Title */}
            <div className="text-center space-y-4">
              <motion.img
                src={logoImage}
                alt="TeknoAlata Logo"
                className="w-20 h-20 mx-auto rounded-2xl neon-glow"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              />
              <div className="space-y-2">
                <h1 className="text-3xl font-heading font-bold gradient-text">
                  Welcome Back
                </h1>
                <p className="text-muted-foreground">
                  Sign in to AI Bug Triage Dashboard
                </p>
              </div>
            </div>

            {/* removed social login from above the form; moved below sign-in button */}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground font-medium">
                  Email
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 bg-input/50 border-border/50 focus:border-primary/50 focus:bg-input/80 transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-foreground font-medium">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10 bg-input/50 border-border/50 focus:border-primary/50 focus:bg-input/80 transition-all duration-300"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                variant="hero"
                size="lg"
                disabled={isSubmitting}
                className="w-full"
              >
                {isSubmitting ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <Cpu className="w-4 h-4 mr-2" />
                  </motion.div>
                ) : null}
                {isSubmitting ? "Signing In..." : "Sign In"}
              </Button>
            </form>

            {/* Social Login (below sign-in) */}
            <div className="flex flex-col space-y-3">
              <div className="text-center text-sm text-muted-foreground">or sign in with</div>
              <Button variant="outline" size="lg" onClick={handleGoogleSignIn} className="w-full flex items-center justify-center space-x-2">
                <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
                  <path fill="#EA4335" d="M24 9.5c3.8 0 6.7 1.6 8.7 2.9l6.4-6.2C35.8 3 30.1 1 24 1 14.7 1 6.9 6.6 3.2 14.9l7.6 5.9C12.4 14.1 17.6 9.5 24 9.5z"/>
                  <path fill="#34A853" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.6H24v8.7h12.5c-.5 2.8-2 5.2-4.2 6.7l6.7 5.2C43.6 37.2 46.5 31.2 46.5 24.5z"/>
                  <path fill="#4A90E2" d="M10.8 29.1A14.9 14.9 0 0 1 9 24.5c0-1.6.3-3.2.8-4.6L3.2 14.9A23 23 0 0 0 0 24.5c0 3.8.9 7.5 2.6 10.8l8.2-6.2z"/>
                  <path fill="#FBBC05" d="M24 46c6.1 0 11.8-2 16.2-5.4l-7.6-5.9c-2 1.1-4.6 1.8-8.6 1.8-6.4 0-11.6-4.6-13.9-10.6L2.6 35.3C6.9 41.8 14.7 46 24 46z"/>
                </svg>
                <span>Sign in with Google</span>
              </Button>
            </div>

            {/* Sign Up Link */}
            <div className="text-center">
              <p className="text-muted-foreground">
                Don't have an account?{" "}
                <Link
                  to="/signup"
                  className="text-primary hover:text-primary-glow font-medium transition-colors duration-300"
                >
                  Sign up
                </Link>
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}