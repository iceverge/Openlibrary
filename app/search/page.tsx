"use client";
import SearchBookList from "@/components/feature/SearchBookList";
import SearchBox from "@/components/feature/SearchBox";
import { useSearchParams } from "next/navigation";

const Page = () => {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("q") || "";
  return (
    <div className="container">
      <SearchBox search={searchQuery} />
      <div className="content">
        <SearchBookList />
      </div>
    </div>
  );
};

export default Page;
