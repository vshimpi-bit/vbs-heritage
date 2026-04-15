import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";

const DUMMY_SIGN_IN_USER_ID = "john@heritage.com";
const DUMMY_SIGN_IN_PASSWORD = "password123";

type LoginLocationState = {
  mode?: "signin" | "signup";
};

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const locationState = location.state as LoginLocationState | null;
  const openAccountIntent = locationState?.mode === "signup";
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(openAccountIntent);

  // States for dynamic feedback
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Sign in state
  const [loginEmail, setLoginEmail] = useState(DUMMY_SIGN_IN_USER_ID);
  const [loginPassword, setLoginPassword] = useState(DUMMY_SIGN_IN_PASSWORD);

  // Sign up state
  const [fullName, setFullName] = useState("");
  const [signUpUserId, setSignUpUserId] = useState("");
  const [signUpPassword, setSignUpPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const resetSignUpForm = () => {
    setFullName("");
    setSignUpUserId("");
    setSignUpPassword("");
    setConfirmPassword("");
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  useEffect(() => {
    if (!openAccountIntent) {
      return;
    }

    setIsSignUp(true);
    setError(null);
    setSuccess(null);
    resetSignUpForm();
  }, [openAccountIntent]);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (isSignUp) {
      if (!fullName || !signUpUserId || !signUpPassword || !confirmPassword) {
        setError("All fields are required.");
        return;
      }
      if (signUpPassword !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }

      // Store in localStorage
      const userData = { fullName, userId: signUpUserId, password: signUpPassword };
      localStorage.setItem("customUser", JSON.stringify(userData));
      
      setSuccess("Account created successfully!");
      
      // Clear forms
      setFullName("");
      setSignUpUserId("");
      setSignUpPassword("");
      setConfirmPassword("");
      
      // Allow user to see the success message briefly before reverting to sign in
      setTimeout(() => {
        setSuccess(null);
        setIsSignUp(false);
        // Pre-fill login state with the new credentials
        setLoginEmail(userData.userId);
        setLoginPassword("");
      }, 2000);
      return;
    }

    // Sign in logic
    if (loginEmail === DUMMY_SIGN_IN_USER_ID && loginPassword === DUMMY_SIGN_IN_PASSWORD) {
      navigate("/dashboard");
      return;
    }

    // Check localStorage
    const savedUser = localStorage.getItem("customUser");
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      if (parsedUser.userId === loginEmail && parsedUser.password === loginPassword) {
        navigate("/dashboard");
        return;
      }
    }

    setError("Invalid User ID or Password.");
  };

  return (
    <div className="min-h-screen bg-background paper-texture flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="font-heading text-3xl text-primary mb-1">Heritage Bank</h1>
          <p className="text-sm text-muted-foreground font-body">
            {isSignUp ? "Open a new account" : "Welcome back"}
          </p>
        </div>

        {/* Card */}
        <div className="parchment-card rounded-2xl p-8 paper-texture relative overflow-hidden">
          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 border border-red-200 rounded text-sm font-body">
              {error}
            </div>
          )}
          {success && (
            <div className="mb-4 p-3 bg-green-100 text-green-700 border border-green-200 rounded text-sm font-body">
              {success}
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.form
              key={isSignUp ? "signup" : "signin"}
              initial={{ opacity: 0, x: isSignUp ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isSignUp ? -20 : 20 }}
              transition={{ duration: 0.2 }}
              onSubmit={handleAuth}
              className="space-y-5"
            >
              {isSignUp && (
                <div>
                  <label className="text-sm font-body text-muted-foreground mb-2 block">Full Name</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full bg-transparent border-b-2 border-border focus:border-primary outline-none py-2.5 text-foreground font-body transition-colors hover:border-primary/50"
                  />
                </div>
              )}

              <div>
                <label className="text-sm font-body text-muted-foreground mb-2 block">
                  {isSignUp ? "User ID" : "User ID / Email"}
                </label>
                {isSignUp ? (
                  <input
                    type="text"
                    value={signUpUserId}
                    onChange={(e) => setSignUpUserId(e.target.value)}
                    placeholder="Enter your User ID"
                    autoComplete="off"
                    className="w-full bg-transparent border-b-2 border-border focus:border-primary outline-none py-2.5 text-foreground font-body transition-colors hover:border-primary/50"
                  />
                ) : (
                  <input
                    type="text"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="Enter User ID"
                    className="w-full bg-transparent border-b-2 border-border focus:border-primary outline-none py-2.5 text-foreground font-body transition-colors hover:border-primary/50"
                  />
                )}
              </div>

              <div>
                <label className="text-sm font-body text-muted-foreground mb-2 block">Password</label>
                <div className="relative">
                  {isSignUp ? (
                    <input
                      type={showPassword ? "text" : "password"}
                      value={signUpPassword}
                      onChange={(e) => setSignUpPassword(e.target.value)}
                      placeholder="Enter your password"
                      autoComplete="new-password"
                      className="w-full bg-transparent border-b-2 border-border focus:border-primary outline-none py-2.5 text-foreground font-body transition-colors pr-10 hover:border-primary/50"
                    />
                  ) : (
                    <input
                      type={showPassword ? "text" : "password"}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Enter password"
                      className="w-full bg-transparent border-b-2 border-border focus:border-primary outline-none py-2.5 text-foreground font-body transition-colors pr-10 hover:border-primary/50"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-0 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {isSignUp && (
                <div>
                  <label className="text-sm font-body text-muted-foreground mb-2 block">Confirm Password</label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm your password"
                      className="w-full bg-transparent border-b-2 border-border focus:border-primary outline-none py-2.5 text-foreground font-body transition-colors pr-10 hover:border-primary/50"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-0 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              )}

              {!isSignUp && (
                <div className="flex justify-between items-center text-sm">
                  <label className="flex items-center gap-2 font-body text-muted-foreground cursor-pointer">
                    <input type="checkbox" className="rounded border-border" />
                    Remember me
                  </label>
                  <button type="button" className="text-primary hover:underline font-body">
                    Forgot password?
                  </button>
                </div>
              )}

              <Button type="submit" className="w-full" size="lg">
                {isSignUp ? "Open Account" : "Sign In"}
              </Button>
            </motion.form>
          </AnimatePresence>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground font-body">or</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <Button variant="vintage" className="w-full" onClick={() => navigate("/dashboard")}>
            Continue as Guest
          </Button>
        </div>

        <p className="text-center text-sm text-muted-foreground font-body mt-6">
          {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
          <button
            type="button"
            onClick={() => {
              const nextIsSignUp = !isSignUp;
              setIsSignUp(nextIsSignUp);
              setError(null);
              setSuccess(null);
              if (nextIsSignUp) {
                resetSignUpForm();
                return;
              }
              setShowPassword(false);
              setShowConfirmPassword(false);
            }}
            className="text-primary hover:underline"
          >
            {isSignUp ? "Sign in instead" : "Open one today"}
          </button>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
