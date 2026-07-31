import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {BASE_URL} from "./api.js"

function LoginNew() {
const navigate = useNavigate();

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const loginuser = async (e) => {
e.preventDefault(); // prevent page reload


try {
  const res = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();

  if (!res.ok) {
    alert("Wrong credentials");
    return;
  }

  // ✅ success only here
localStorage.setItem("login", data.token);
// localStorage.setItem("userId", data.user._id);

alert("Successfully logged in");

navigate("/");
} catch (err) {
  console.log(err);
  alert("Something went wrong");
}


};

return ( 

<div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-300 px-4"> <div className="w-full max-w-sm bg-white/80 backdrop-blur-lg p-8 rounded-3xl shadow-xl border border-gray-200">


    <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
      Sign In
    </h2>

    {/*FORM WRAPS EVERYTHING */}
    <form onSubmit={loginuser}>
      
      <div className="mb-4">
        <label className="block text-sm text-gray-600 mb-1">Email</label>
        <input
          type="email"
          autoComplete="off"
          placeholder="Enter your email"
          className="w-full px-3 py-2 border rounded-lg"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div className="mb-5">
        <label className="block text-sm text-gray-600 mb-1">Password</label>
        <input
          type="password"
          autoComplete="off"
          placeholder="Enter your password"
          className="w-full px-3 py-2 border rounded-lg"
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700"
      >
        Login
      </button>
    </form>

    <div className="flex items-center my-5">
      <div className="flex-1 h-px bg-gray-300"></div>
      <span className="px-2 text-sm text-gray-500">OR</span>
      <div className="flex-1 h-px bg-gray-300"></div>
    </div>

    <p className="text-center text-sm text-gray-600 mb-2">
      Don’t have an account?
    </p>

    <button
      onClick={() => navigate("/register")}
      className="w-full border border-blue-500 text-blue-600 py-2 rounded-lg"
    >
      Create Account
    </button>
  </div>
</div>


);
}

export default LoginNew;
