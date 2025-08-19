'use server'
import { cookies } from "next/headers";
import { redirect } from "next/navigation"; // <-- FIXED

const userActivation = [
    { name: 'Jadoo', email: 'omomamam@om.am' }
];

export async function signUpHandler(obj) {
    const existing = userActivation.find(user => user.email === obj.email);
    const apiKey = obj.apiKey;

    if (existing) {
        return {
            success: false,
            message: 'The email already exists.'
        };
    }

    const response = await fetch(`https://omdbapi.com/?apikey=${apiKey}&i=tt0954542`);
    const data = await response.json();

    if (data.Response === "False") {
        return {
            success: false,
            message: "Invalid API key"
        };
    }

    const userCookies = cookies();
    userCookies.set("apiKey", apiKey);

    // Redirect AND return success (though redirect will prevent any UI updates after)
    redirect("/");

    return {
        success: true
    };
}
