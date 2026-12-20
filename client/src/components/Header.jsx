import { signOut } from "firebase/auth";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { auth, firebaseConfigured } from "../utils/firebase";

export default function Header() {
  const user = useSelector((state) => state.user.currentUser);
  const navigate = useNavigate();

  async function handleSignOut() {
    if (firebaseConfigured && auth) {
      try {
        await signOut(auth);
        toast.success("Signed out");
      } catch {
        toast.error("Could not sign out");
      }
    }
    navigate("/login");
  }

  return (
    <header className="header">
      <a className="brand" href="/">NETFLIX<span>GPT</span></a>
      <div className="header-right">
        {user?.email && <span className="user-email">{user.email}</span>}
        <button className="button button-red small-button" onClick={handleSignOut}>
          Sign out
        </button>
      </div>
    </header>
  );
}
