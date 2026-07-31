import { useState } from "react"
import {BASE_URL} from "./api.js"


function RegisterNew() {

  const [email, SetEmail] = useState("")
  const [password, SetPassword] = useState("")


  const registerUser = async () => {


    await fetch(`${BASE_URL}/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({

        email,
        password
      })
    })
  }


  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 bg-purple-400">
      <div className="bg-white p-6 rounded-2xl shadow-md w-80">

        <h2 className="text-xl font-semibold mb-4 text-center">Register</h2>


        <input
          type="email"
          autoComplete="off"
          placeholder="Enter Email"
          className="w-full mb-3 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          onChange={(e) => SetEmail(e.target.value)}
        />

        <input
          type="password"
          autoComplete="off"
          placeholder="Enter Password"
          className="w-full mb-4 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          onChange={(e) => SetPassword(e.target.value)}
        />

        <button
          onClick={registerUser}
          className="w-full bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 transition"
        >
          Register
        </button>

      </div>

    </div>

  )
}

export default RegisterNew
