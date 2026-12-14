import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth, firebaseConfigured } from "./utils/firebase";
import { useDispatch } from "react-redux";
import { setUser, clearUser } from "./features/userSlice";
import Login from "./pages/Login";
import Browse from "./pages/Browse";

export default function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    if (!firebaseConfigured) return;
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        dispatch(setUser({ uid: user.uid, email: user.email, displayName: user.displayName }));
      } else {
        dispatch(clearUser());
      }
    });
    return unsubscribe;
  }, [dispatch]);

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Browse />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
