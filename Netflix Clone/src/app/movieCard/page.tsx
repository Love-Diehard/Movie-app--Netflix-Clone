// src/components/MovieCard.tsx
"use client";
import Image from "next/image";
import { useState } from "react";
import { doc, updateDoc, arrayUnion, arrayRemove } from "firebase/firestore";
import { auth, db } from "@/firebase";
import { genreMap } from "../utils/genreMap"; // Make sure this file exists
import { Star, Heart } from "lucide-react";

export default function MovieCard({ movie }: { movie: any }) {
  const [liked, setLiked] = useState(false);

  // Fallbacks for missing data
  const {
    id,
    title = "No title",
    genre_ids = [],
    original_language = "N/A",
    vote_average = "N/A",
    poster_path = "",
  } = movie || {};

  const imageURL = poster_path
    ? `https://image.tmdb.org/t/p/w500${poster_path}`
    : "https://via.placeholder.com/300x450?text=No+Image";

  const genreNames = genre_ids
    .map((id: number) => genreMap[id])
    .filter(Boolean)
    .join(", ");

  const toggleLike = async () => {
    const user = auth.currentUser;
    if (!user) return alert("Please log in to like a movie");

    const movieRef = doc(db, "users", user.uid);
    try {
      if (!liked) {
        await updateDoc(movieRef, {
          likedMovies: arrayUnion(movie),
        });
      } else {
        const sanitizedMovie = Object.fromEntries(
          Object.entries(movie).filter(([_, v]) => v !== undefined)
        );

        await updateDoc(movieRef, {
          likedMovies: arrayUnion(sanitizedMovie),
        });

      }
      setLiked(!liked);
    } catch (error) {
      console.error("Error updating liked movies:", error);
    }
  };

  return (
    <div className="bg-[#121212] rounded-xl overflow-hidden text-white w-[200px] m-2 shadow-md hover:scale-105 transition-transform duration-200">
      <Image
        src={imageURL}
        alt={title}
        width={200}
        height={300}
        className="object-cover"
      />
      <div className="p-2">
        <h2 className="font-bold text-md">{title}</h2>
        <p className="text-sm text-gray-300">Genre: {genreNames || "Unknown"}</p>
        <p className="text-sm text-gray-400">Lang: {original_language.toUpperCase()}</p>
        <div className="flex justify-between items-center mt-1">
          <span className="flex items-center text-yellow-400">
            <Star className="w-4 h-4 mr-1" />
            {vote_average !== 0 ? vote_average.toFixed(1) : "N/A"}
          </span>
          <button onClick={toggleLike} className="text-white">
            <Heart
              className={`w-5 h-5 ${liked ? "fill-red-600" : "stroke-white"}`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
