"use client"
import { useState } from "react"

export default function Form() {
    const [data, setData] = useState({ userName: "", password: "" })
    const [error, setError] = useState(false)
    const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setData(prev => ({ ...prev, [name]: value }))
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            console.log("data:", data)
            const response = await fetch(`${BASE_URL}/api/form-submit`, {
                method: "POST", headers: {
                    "Content-Type": "application/json"
                }, body: JSON.stringify(data)
            });
            console.log("resp:", response)
        } catch (error) {
            console.log("Error submitting form:", error);
        }
    }
    return (
        <div className="w-full max-w-xs">
            <form
                className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4"
                onSubmit={handleSubmit}
            >
                <div className="mb-4">
                    <label
                        className="block text-gray-700 text-sm font-bold mb-2"
                        htmlFor="userName"
                    >
                        Username
                    </label>
                    <input
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        name="userName"
                        type="text"
                        placeholder="Username"
                        value={data.userName}
                        onChange={handleChange}
                    />
                </div>
                <div className="mb-6">
                    <label
                        className="block text-gray-700 text-sm font-bold mb-2"
                        htmlFor="password"
                    >
                        Password
                    </label>
                    <input
                        className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline ${error ? "border-red-500" : ""
                            }`}
                        name="password"
                        type="password"
                        placeholder="******************"
                        value={data.password}
                        onChange={handleChange}
                    />
                    {error && (
                        <p className="text-red-500 text-xs italic">
                            {error}
                        </p>
                    )}
                </div>
                <div className="flex items-center justify-between">
                    <button
                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                        type="submit"
                    >
                        Sign In
                    </button>
                    <a
                        className="inline-block align-baseline font-bold text-sm text-blue-500 hover:text-blue-800"
                        href="#"
                    >
                        Forgot Password?
                    </a>
                </div>
            </form>
            <p className="text-center text-gray-500 text-xs">
                &copy;2025 James bond Corp. All rights reserved.
            </p>
        </div>
    )
}