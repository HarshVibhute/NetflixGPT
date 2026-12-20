import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import toast from "react-hot-toast";
import { auth, firebaseConfigured } from "../utils/firebase";

export default function Login() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    if (!firebaseConfigured) {
      toast.error("Configure Firebase in client/.env first. See README.md.");
      return;
    }
    setLoading(true);
    try {
      if (isSignUp) await createUserWithEmailAndPassword(auth, email, password);
      else await signInWithEmailAndPassword(auth, email, password);
      toast.success(isSignUp ? "Account created" : "Welcome back");
      navigate("/");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    if (!firebaseConfigured) return toast.error("Configure Firebase first.");
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
      navigate("/");
    } catch (error) {
      toast.error(error.message);
    }
  }

  return (
    <main className="login-page">
      <nav className="login-nav"><Link className="brand" to="/">NETFLIX<span>GPT</span></Link></nav>
      <form className="login-card" onSubmit={handleSubmit}>
        <h1>{isSignUp ? "Create account" : "Sign in"}</h1>
        <p className="muted">Discover something great to watch.</p>
        <label>Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com" />
        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength="6" placeholder="At least 6 characters" />
        <button className="button button-red full-button" disabled={loading}>{loading ? "Please wait..." : isSignUp ? "Create account" : "Sign in"}</button>
        <button type="button" className="button button-outline full-button" onClick={handleGoogle}>Continue with Google</button>
        <p className="switch-auth">
          {isSignUp ? "Already have an account? " : "New to NetflixGPT? "}
          <button type="button" onClick={() => setIsSignUp(!isSignUp)}>{isSignUp ? "Sign in" : "Create an account"}</button>
        </p>
        {!firebaseConfigured && <p className="setup-note">Demo setup: add Firebase values to client/.env to enable authentication.</p>}
      </form>
    </main>
  );
}
