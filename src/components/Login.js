import React, { useEffect, useRef, useState } from "react";
import Header from "./Header";
import { checkValidData } from "../utils/validate";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";

import { auth } from "../utils/firebase";
import { BG_IMG_URL, USER_AVATAR } from "../utils/constants";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";

const Login = () => {
  const [isSignInForm, setisSignInForm] = useState(true);
  const [errorMessage, seterrorMessage] = useState(null);

  const email = useRef(null);
  const name = useRef(null);
  const password = useRef(null);

  const nameRegex = /^[a-zA-Z]+(?:\s[a-zA-Z]+)?$/;
  const dispatch = useDispatch();

  const toggleSignIn = () => {
    setisSignInForm(!isSignInForm);
    seterrorMessage(null);
  };

  useEffect(() => {
    if (email.current) email.current.value = "";
    if (password.current) password.current.value = "";
  }, []);

  // Email and Password Login / Signup
  const handleButtonClick = () => {
    const enteredName = name.current ? name.current.value : "";
    const enteredEmail = email.current ? email.current.value : "";
    const enteredPassword = password.current ? password.current.value : "";

    if (!isSignInForm && !nameRegex.test(enteredName)) {
      seterrorMessage("Invalid name format. Please enter a valid name.");
      return;
    }

    const message = checkValidData(enteredEmail, enteredPassword);
    seterrorMessage(message);

    if (message) return;

    if (!isSignInForm) {
      createUserWithEmailAndPassword(auth, enteredEmail, enteredPassword)
        .then(async (userCredential) => {
          const user = userCredential.user;

          await updateProfile(user, {
            displayName: enteredName,
            photoURL: USER_AVATAR,
          });

          dispatch(
            addUser({
              uid: user.uid,
              email: user.email,
              displayName: user.displayName,
              photoURL: user.photoURL,
            }),
          );
        })
        .catch((error) => {
          seterrorMessage(error.code + " " + error.message);
        });
    } else {
      signInWithEmailAndPassword(auth, enteredEmail, enteredPassword)
        .then((userCredential) => {
          const user = userCredential.user;

          dispatch(
            addUser({
              uid: user.uid,
              email: user.email,
              displayName: user.displayName,
              photoURL: user.photoURL,
            }),
          );
        })
        .catch((error) => {
          seterrorMessage(error.code + " " + error.message);
        });
    }

    if (email.current) email.current.value = "";
    if (password.current) password.current.value = "";
  };

  // Google Login
  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();

      const result = await signInWithPopup(auth, provider);

      console.log("Google login successful:", result.user);
      const user = result.user;

      dispatch(
        addUser({
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          photoURL: user.photoURL,
        }),
      );
    } catch (error) {
      console.error("Google Login Error:", error);
      seterrorMessage(error.code + " " + error.message);
    }
  };

  return (
    <div className="relative">
      <Header />

      <div className="absolute">
        <img
          src={BG_IMG_URL}
          alt="Background"
          className="w-full h-full object-cover fixed"
        />
      </div>

      <form
        onSubmit={(e) => e.preventDefault()}
        className="w-11/12 sm:w-8/12 md:w-6/12 lg:w-4/12 xl:w-3/12 absolute p-6 sm:p-12 bg-black bg-opacity-80 my-36 mx-auto right-0 left-0 text-white rounded-lg"
      >
        <h1 className="font-bold text-3xl py-4 m-2">
          {isSignInForm ? "Sign In" : "Sign Up"}
        </h1>

        {!isSignInForm && (
          <input
            ref={name}
            type="text"
            placeholder="Name"
            className="p-4 my-4 w-full bg-gray-700 rounded-lg"
            autoComplete="off"
          />
        )}

        <input
          ref={email}
          type="email"
          placeholder="Email Address"
          className="p-4 my-4 w-full bg-gray-700 rounded-lg"
          autoComplete="off"
        />

        <input
          ref={password}
          type="password"
          placeholder="Password"
          className="p-4 my-4 w-full bg-gray-700 rounded-lg"
          autoComplete="off"
        />

        <p className="text-red-500 font-bold text-lg">{errorMessage}</p>

        <button
          type="button"
          className="p-4 my-6 bg-red-700 w-full rounded-lg"
          onClick={handleButtonClick}
        >
          {isSignInForm ? "Sign In" : "Sign Up"}
        </button>

        <button
          type="button"
          className="p-4 mb-4 bg-white text-black w-full rounded-lg"
          onClick={handleGoogleLogin}
        >
          Continue with Google
        </button>

        <p className="p-4 cursor-pointer text-center" onClick={toggleSignIn}>
          {isSignInForm
            ? "New to Netflix? Sign Up Now"
            : "Already Registered? Sign In"}
        </p>
      </form>
    </div>
  );
};

export default Login;
