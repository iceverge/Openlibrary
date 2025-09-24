"use client";
import BookLists from "@/components/feature/BookLists";
import SearchBox from "@/components/feature/SearchBox";

export default function Home() {
  return (
    <div className="container">
      <SearchBox />
      <div className="content">
        <BookLists />
      </div>
    </div>
  );
}
