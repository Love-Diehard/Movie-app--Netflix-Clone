// @ts-nocheck
"use client";

import { useEffect, useState } from "react";
import { auth, db } from "@/firebase";
import { useRouter } from "next/navigation";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";

export default function PreferencesPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [genres, setGenres] = useState<string[]>([]);
  const [languages, setLanguages] = useState<string[]>([]);
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);

  // Only allow access if user is logged in
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setUser(user);
        const userDoc = await getDoc(doc(db, "users", user.uid));
        if (userDoc.exists()) {
          const data = userDoc.data();
          if (data.genres) setSelectedGenres(data.genres);
          if (data.languages) setSelectedLanguages(data.languages);
        }
      } else {
        router.push("/login");
      }
    });

    return () => unsubscribe();
  }, []);

  // Static genre & language options (can expand)
  useEffect(() => {
    setGenres(["Action", "Drama", "Comedy", "Sci-Fi", "Horror", "Romance"]);
    setLanguages(["English", "Hindi", "Spanish", "French", "Japanese"]);
  }, []);

  const toggleGenre = (genre: string) => {
    setSelectedGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre]
    );
  };

  const toggleLanguage = (lang: string) => {
    setSelectedLanguages((prev) =>
      prev.includes(lang) ? prev.filter((l) => l !== lang) : [...prev, lang]
    );
  };

  const savePreferences = async () => {
    if (user) {
      const userRef = doc(db, "users", user.uid);
      await setDoc(
        userRef,
        {
          genres: selectedGenres,
          languages: selectedLanguages,
        },
        { merge: true }
      );
      router.push("/"); // Go to homepage after saving
    }
  };

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold my-4">Choose Your Preferences</h1>

      <section className="mb-6 w-full max-w-md">
        <h2 className="text-xl font-semibold mb-2">Genres</h2>
        <div className="flex flex-wrap gap-2">
          {genres.map((genre) => (
            <button
              key={genre}
              className={`px-4 py-2 rounded-full border ${
                selectedGenres.includes(genre)
                  ? "bg-white text-black"
                  : "bg-gray-800"
              }`}
              onClick={() => toggleGenre(genre)}
            >
              {genre}
            </button>
          ))}
        </div>
      </section>

      <section className="mb-6 w-full max-w-md">
        <h2 className="text-xl font-semibold mb-2">Languages</h2>
        <div className="flex flex-wrap gap-2">
          {languages.map((lang) => (
            <button
              key={lang}
              className={`px-4 py-2 rounded-full border ${
                selectedLanguages.includes(lang)
                  ? "bg-white text-black"
                  : "bg-gray-800"
              }`}
              onClick={() => toggleLanguage(lang)}
            >
              {lang}
            </button>
          ))}
        </div>
      </section>

      <button
        onClick={savePreferences}
        className="mt-6 px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded text-white font-bold"
      >
        Save Preferences
      </button>
    </main>
  );
}
