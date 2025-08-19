//@ts-nocheck
"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Navbar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [showSearchBox, setShowSearchBox] = useState(false);
  const [suggestions, setSuggestions] = useState([]);

  const navRef = useRef();
  const searchBoxRef = useRef();

  // ✅ Live search suggestions with debounce
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (query.trim().length > 1) {
        fetch(`https://www.omdbapi.com/?apikey=176f14d1&s=${query}`)
          .then((res) => res.json())
          .then((data) => {
            if (data.Response === "True") {
              setSuggestions(data.Search.slice(0, 5));
            } else {
              setSuggestions([]);
            }
          });
      } else {
        setSuggestions([]);
      }
    }, 400);

    return () => clearTimeout(delayDebounce);
  }, [query]);

  // ✅ Keep sidebar visible when hovering over navbar or sidebar
  useEffect(() => {
    function handleMouseMove(e) {
      const isInNavbar = navRef.current?.contains(e.target);
      const isInSearch = searchBoxRef.current?.contains(e.target);
      setShowSearchBox(isInNavbar || isInSearch);
    }

    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    setQuery("");
    setShowSearchBox(false);
  };

  return (
    <div className="relative">
      {/* Navbar */}
      <div
        ref={navRef}
        className="flex flex-row bg-red-500 h-[100px] w-full items-center gap-10 px-10 z-20"
      >
        <div
          className="text-3xl text-black font-bold cursor-pointer"
          onMouseEnter={() => setShowSearchBox(true)}
        >
          NETFLIX
        </div>
        <Link href="/" className="text-white hover:underline">Home</Link>
        <Link href="/tvshows" className="text-white hover:underline">TV Shows</Link>
        <Link href="/movies" className="text-white hover:underline">Movies</Link>
        <Link href="/popular" className="text-white hover:underline">New & Popular</Link>
        <Link href="/mylist" className="text-white hover:underline">My List</Link>
      </div>

      {/* Sidebar under navbar */}
      {showSearchBox && (
        <div
          ref={searchBoxRef}
          className="absolute left-0 top-[100px] w-[300px] bg-black/40 backdrop-blur-md text-white p-4 z-10 h-[calc(100vh-100px)] border-r border-white/20"
        >
          <form onSubmit={handleSearch}>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for a movie..."
              className="w-full px-3 py-2 rounded bg-black/70 border border-gray-600 placeholder:text-gray-400"
            />
          </form>

          {/* Suggestions */}
          {suggestions.length > 0 && (
            <ul className="mt-4 space-y-2">
              {suggestions.map((movie, idx) => (
                <li
                  key={idx}
                  className="cursor-pointer hover:text-red-400"
                  onClick={() => {
                    router.push(`/search?q=${encodeURIComponent(movie.Title)}`);
                    setQuery("");
                    setShowSearchBox(false);
                  }}
                >
                  {movie.Title} ({movie.Year})
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
