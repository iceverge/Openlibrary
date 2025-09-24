"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Input from "../ui/input/Input";

interface Props {
  search?: string;
}

const SearchBox: React.FC<Props> = ({ search }) => {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && query.trim() !== "") {
      console.log(`Searching for: ${query}`);
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div className="search-bar">
      <div className="search-box">
        <Input
          placeholder="Search books..."
          defaultValue={search || query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
        />
      </div>
    </div>
  );
};

export default SearchBox;
