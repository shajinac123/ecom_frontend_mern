import { Divide } from "lucide-react";
import { useState, useEffect } from "react";


export default function Register() {

    const [formdata, Setformdata] = useState({
        username: "",
        email: "",
        password: "",
        confirmpassword: ""

    })

    const [items, Setitems] = useState("")
    const [editid, Seteditid] = useState("")
    const [errors, Seterrors] = useState({})

    const fetchdata = async () => {
        try {
            const res = await fetch("https://ecom-api.shajinac.online/test");
            const data = await res.json();
            Setitems(data.data);
        } catch (error) {
            console.error("Fetch error:", error);
        }
    };

    useEffect(() => {
        fetchdata();
    }, []);

    const handleChange = (e) => {
        Setformdata({ ...formdata, [e.target.name]: e.target.value });
    };
    const validate = () => {
        let NewErrors = {}
        if (!formdata.username.trim()) {
            NewErrors.name = "Name is required";
        }

        if (!formdata.email.trim()) {
            NewErrors.email = "email is required";
        }
        else if (!/\S+@\S+\.\S+/.test(email)) {
            NewErrors.email = "Invalid email format";
        }

        if (!formdata.password.trim()) {
            NewErrors.course = "password is required";
        }
        if (!formdata.confirmpassword.trim()) {
            NewErrors.course = "password is required";
        }
        Seterrors(NewErrors)
        return Object.keys(NewErrors).length === 0;
    };

    const handleRegister = async (e) => {
        e.preventDefault();

        if (validate()) {

            localStorage.setItem("user", JSON.stringify(formdata));

            alert("Registered successfully!");
        }

        if (!validate()) return;

        try {
            if (editid) {
                await fetch(`https://ecom-api.shajinac.online/update/${editid}`, {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(formdata)
                })
                Seteditid("")
            }
            else {
                await fetch("https://ecom-api.shajinac.online/homepage", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(formdata)
                });
            }

            Setformdata({
                username: "",
                email: "",
                password: "",
                confirmpassword: ""
            });



            fetchdata();
        }
        catch (error) {
            console.error(error);
        }
    };

    return (

        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <h2 className="text-2xl font-bold mb-4 text-center">
                Register
            </h2>
            <form onSubmit={handleRegister} className="space-y-4">
                <div>
                    <input
                        type="text"
                        name="username"
                        placeholder="Full Name"

                        value={formdata.username}
                        onChange={handleChange}
                        
                    />
                    {errors.username && (
                        <p className="text-red-500 text-sm">{errors.username}</p>
                    )}
                </div>

                <div>
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formdata.email}
                        onChange={handleChange}
                    />
                    {errors.email && (
                        <p className="text-red-500 text-sm">{errors.email}</p>
                    )}
                </div>

                <div>
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formdata.password}
                        onChange={handleChange}
                    />
                    {errors.password && (
                        <p className="text-red-500 text-sm">{errors.password}</p>
                    )}
                </div>

                {/* <div>
                    <input
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm Password"
                        value={formdata.confirmpassword}
                        onChange={handleChange}
                    />
                    {errors.confirmPassword && (
                        <p className="text-red-500 text-sm">
                            {errors.confirmpassword}
                        </p>
                    )}
                </div> */}

                <button type="submit" className="w-full">
                    Sign Up
                </button>
            </form>
        </div >
    );
}




