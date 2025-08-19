// @ts-nocheck
"use client";

import { FormEvent, useState } from "react";
import { signup } from "@/firebaseAuth";
import { useRouter } from "next/navigation";
import { FirebaseError } from "firebase/app";

export default function SignUp() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const router = useRouter();

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setError("");

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        try {
            setLoading(true);
            const userData = await signup(name, email, password);

            if (userData?.user) {
                router.push("/selectgenre");
            } else {
                setError("Something went wrong. Please try again later.");
            }
        } catch (err) {
            if (err instanceof FirebaseError) {
                switch (err.code) {
                    case "auth/email-already-in-use":
                        setError("Email already exists.");
                        break;
                    case "auth/invalid-email":
                        setError("Invalid email format.");
                        break;
                    case "auth/weak-password":
                        setError("Password must be at least 6 characters.");
                        break;
                    case "auth/missing-password":
                        setError("Password is required.");
                        break;
                    default:
                        setError("Something went wrong. Please try again.");
                }
            } else {
                setError("An unexpected error occurred.");
                console.error(err);




            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-black flex items-center justify-center px-4">
            <div className="bg-[#111] p-8 rounded-md w-full max-w-md text-white">
                <h1 className="text-3xl font-bold mb-6">Sign Up</h1>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Username"
                        required
                        className="bg-[#333] p-3 rounded text-white placeholder-gray-400"
                    />

                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email"
                        required
                        className="bg-[#333] p-3 rounded text-white placeholder-gray-400"
                    />

                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                        required
                        className="bg-[#333] p-3 rounded text-white placeholder-gray-400"
                    />

                    <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter Password"
                        required
                        className="bg-[#333] p-3 rounded text-white placeholder-gray-400"
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-red-600 hover:bg-red-700 transition p-3 rounded font-semibold"
                    >
                        {loading ? "Creating Account..." : "Sign Up"}
                    </button>

                    {error && <p className="text-red-500 text-sm">{error}</p>}
                </form>

                <p className="mt-4 text-sm text-gray-400">
                    Already have an account?{" "}
                    <a href="/login" className="text-white hover:underline">
                        Sign in now
                    </a>
                </p>
            </div>
        </div>
    );
}
