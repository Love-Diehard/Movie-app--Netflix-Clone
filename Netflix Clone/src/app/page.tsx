// @ts-nocheck
"use client";

import { useEffect, useState } from "react";
import Navbar from "./navbar/page";
import MovieCard from "./movieCard/page";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "@/firebase";
import { doc, getDoc } from "firebase/firestore";
import { logOut } from "@/firebaseAuth";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const [username, setUsername] = useState("");
  const [movies, setMovies] = useState([]);
  const [genreMovies, setGenreMovies] = useState([]);
  const [genre, setGenre] = useState("");
  const [loading, setLoading] = useState(true); // Single loading state
  const router = useRouter();

  // Handle authentication + user data fetch
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.push("/login");
        return;
      }

      try {
        const userDoc = doc(db, "users", user.uid);
        const snapshot = await getDoc(userDoc);

        if (!snapshot.exists()) {
          router.push("/selectGenre");
          return;
        }

        const userData = snapshot.data();
        setUsername(userData.displayName || "there");

        if (userData.preferredGenre) {
          const genreId = userData.preferredGenre.id;
          const genreName = userData.preferredGenre.name;
          setGenre(genreName);

          // Fetch genre movies
          const genreRes = await fetch(
            `https://api.themoviedb.org/3/discover/movie?api_key=17fdef120048bdeb9fdd97d5dfaa177f&with_genres=${genreId}`
          );
          const genreData = await genreRes.json();
          setGenreMovies(genreData.results || []);
        }
      } catch (err) {
        console.error("Failed to load user/genre data:", err);
      } finally {
        setLoading(false); // Done after auth + genre
      }
    });

    return () => unsubscribe();
  }, []);

  // General movies fetch (e.g. comedy)
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await fetch(
          "https://api.themoviedb.org/3/discover/movie?api_key=17fdef120048bdeb9fdd97d5dfaa177f&with_genres=35&language=en-US"
        );
        const data = await res.json();
        setMovies(data.results || []);
      } catch (err) {
        console.error("Failed to fetch default movies:", err);
      }
    };

    fetchMovies();
  }, []);

  async function handleLogout() {
    await logOut();
    router.push("/login");
  }

  if (loading) {
    return <p className="text-white p-6">Loading...</p>;
  }

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center">
      {/* Navbar */}
      <div className="w-full">
        <Navbar />
      </div>

      {/* Greeting */}
      <h1 className="text-3xl md:text-4xl font-bold my-6 text-center">
        Welcome {username}, here’s what’s new 👇
      </h1>

      {/* Personalized Genre Section */}
      {genreMovies.length > 0 && (
        <div className="w-full px-4 mb-10">
          <h2 className="text-2xl font-semibold mb-4 text-center">
            Because you like {genre} 🎬
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {genreMovies.map((movie, idx) => (
              <MovieCard
                key={idx}
                title={movie.title}
                year={movie.release_date?.slice(0, 4)}
                poster={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              />
            ))}
          </div>
        </div>
      )}

      {/* General Comedy Movies */}
      <div className="w-full px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-10">
        {movies.map((movie: any) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        className="mt-4 px-4 py-2 bg-red-600 hover:bg-red-700 rounded"
      >
        Logout
      </button>
    </main>
  );
}
