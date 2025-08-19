// @ts-nocheck
"use client";

import { useSearchParams } from "next/navigation";
import Navbar from "../navbar/page";
import MovieCard from "../movieCard/page";


export default function Page(props) {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";

  const results = products.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      {/* Optionally show header */}
      <Navbar />

      <h1 className="text-xl font-semibold px-6 py-4">
        Showing search results for: "<span className="text-red-500">{query}</span>"
      </h1>

      <div className="flex flex-col gap-4 px-6 pb-10">
        {results.length > 0 ? (
          results.map((item) => (
            <ItemCard key={item.id} item={item} variant="long" />
          ))
        ) : (
          <p className="text-gray-400">No items match your search filters.</p>
        )}
      </div>
    </div>
  );
}
