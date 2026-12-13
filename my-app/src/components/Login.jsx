
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup
} from "firebase/auth";

import { auth } from "../firebase";

function Login() {

  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // LOGIN AND SIGN UP
  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );
      } else {
        await signInWithEmailAndPassword(
          auth,
          email,
          password
        );
      }

      navigate("/home");

    } catch (error) {
      setError(error.message);
    }
  }

  // GOOGLE LOGIN
  async function handleGoogleLogin() {
    setError("");

    try {
      const provider = new GoogleAuthProvider();

      await signInWithPopup(auth, provider);

      navigate("/home");

    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F4EE] px-4">

      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

        <h1 className="text-4xl text-center font-serif text-[#803747] mb-3">
          AURA
        </h1>

        <h2 className="text-2xl text-center mb-6">
          {isSignUp ? "Create Account" : "Welcome Back"}
        </h2>

        <form onSubmit={handleSubmit}>

          <label className="block mb-2">Email</label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="w-full border p-3 rounded-lg mb-4"
          />

          <label className="block mb-2">Password</label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
            minLength={6}
            className="w-full border p-3 rounded-lg mb-4"
          />

          {error && (
            <p className="text-red-600 text-sm mb-4">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-[#803747] text-white p-3 rounded-lg hover:bg-[#652B39]"
          >
            {isSignUp ? "Sign Up" : "Login"}
          </button>

        </form>

        <div className="text-center my-5">
          OR
        </div>

        <button
          onClick={handleGoogleLogin}
          className="w-full border border-gray-300 p-3 rounded-lg"
        >
          Continue with Google
        </button>

        <p className="text-center mt-6 text-sm">

          {isSignUp
            ? "Already have an account?"
            : "Don't have an account?"}

          <button
            type="button"
            onClick={() => {
              setIsSignUp(!isSignUp);
              setError("");
            }}
            className="text-[#803747] font-semibold ml-2"
          >
            {isSignUp ? "Login" : "Sign Up"}
          </button>

        </p>

      </div>
    </div>
  );
}

export default Login;
