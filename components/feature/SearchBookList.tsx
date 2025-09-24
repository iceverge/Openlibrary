"use client";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Card from "@/components/ui/card/Card";
import Loading from "../ui/loading/Loading";
import Button from "../ui/button/Button";
import { Book } from "@/types/book";
import { useLibrary } from "@/hooks/useLibrary";
import SearchBox from "./SearchBox";
import { useSearchParams } from "next/navigation";
import { useSearch } from "@/hooks/useSearch";

const SearchBookList = () => {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("q") || "";

  const { books, loading } = useSearch(searchQuery || "", 30);
  const { books: libraryBooks, revalidate: updateLib } = useLibrary();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  if (loading) {
    return <Loading />;
  }

  const handleAddToLibrary = async (book: Book) => {
    console.log("Adding to library:", book);
    await fetch("/api/library", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(book),
    });
    updateLib();
  };

  if (books.length === 0) {
    return (
      <div>
        <SearchBox search={searchQuery} />
        <div className="book-list">No books found</div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-title">Search results</div>
      <motion.div
        className="book-list"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <AnimatePresence>
          {books.length > 0 &&
            books.map((book) => {
              const alreadyInLibrary = libraryBooks.some(
                (lib) => lib.book.key === book.key
              );
              return (
                <motion.div
                  key={book.key}
                  variants={item}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <Card key={book.title}>
                    <Image
                      src={book.cover_id || ""}
                      alt={book.title}
                      width={100}
                      height={150}
                    />
                    <div>
                      <div className="subtitle">
                        Title: <i>{book.title}</i>
                      </div>
                      <div className="mata">By: {book.author_name}</div>
                    </div>
                    {!alreadyInLibrary ? (
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => handleAddToLibrary(book)}
                      >
                        Add to Library
                      </Button>
                    ) : (
                      <div className="spacer"></div>
                    )}
                  </Card>
                </motion.div>
              );
            })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default SearchBookList;
