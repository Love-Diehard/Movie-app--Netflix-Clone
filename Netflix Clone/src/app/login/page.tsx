// @ts-nocheck
"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { FirebaseError } from "firebase/app";
import { signin } from "@/firebaseAuth"; // ✅ Path to your auth function

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const router = useRouter();

    const handleLogin = async (e: FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const userCredential = await signin(email, password);
            if (userCredential?.user) {
                router.push("/");
            } else {
                setError("Login failed. Please try again.");
            }
        } catch (err) {
            if (err instanceof FirebaseError) {
                switch (err.code) {
                    case "auth/user-not-found":
                    case "auth/wrong-password":
                    case "auth/invalid-credential": // 👈 include this case
                        setError("Invalid username or password.");
                        break;
                    case "auth/invalid-email":
                        setError("Invalid email format.");
                        break;
                    default:
                        setError("Login failed. Please try again.");
                }

            } else {
                setError("An unknown error occurred.");
                console.error(err);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-black flex items-center justify-center text-white">
            <div className="bg-[rgba(0,0,0,0.75)] p-10 rounded-md w-full max-w-md">
                <h1 className="text-3xl font-bold mb-6">Sign In</h1>

                <form onSubmit={handleLogin} className="flex flex-col space-y-4">
                    <input
                        type="email"
                        placeholder="Email or phone number"
                        value={email}
                        required
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-zinc-800 text-white p-3 rounded outline-none focus:ring-2 focus:ring-red-600"
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        required
                        onChange={(e) => setPassword(e.target.value)}
                        className="bg-zinc-800 text-white p-3 rounded outline-none focus:ring-2 focus:ring-red-600"
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-red-600 hover:bg-red-700 transition p-3 rounded text-white font-semibold"
                    >
                        {loading ? "Signing In..." : "Sign In"}
                    </button>

                    {error && <p className="text-red-400 text-sm">{error}</p>}

                    <div className="flex items-center justify-between text-sm text-gray-400">
                        <label className="flex items-center gap-1">
                            <input type="checkbox" className="accent-red-600" />
                            Remember me
                        </label>
                        <a href="#" className="hover:underline">
                            Need help?
                        </a>
                    </div>
                </form>

                <p className="text-gray-400 mt-6 text-sm">
                    New to Netflix?{" "}
                    <a href="/signup" className="text-white hover:underline">
                        Sign up now
                    </a>
                </p>

                <p className="text-xs text-gray-500 mt-4 leading-relaxed">
                    This page is protected by Google reCAPTCHA to ensure you're not a bot.
                </p>
            </div>
        </div>
    );
}
