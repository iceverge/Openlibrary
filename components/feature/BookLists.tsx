"use client";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useBooks } from "@/hooks/useBooks";
import Card from "@/components/ui/card/Card";
import Loading from "../ui/loading/Loading";
import Button from "../ui/button/Button";
import { Book } from "@/types/book";
import { useLibrary } from "@/hooks/useLibrary";

const BookLists = () => {
  const { books, subject, loading, reloadBooks } = useBooks();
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
    await fetch("/api/library", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(book),
    });
    updateLib();
  };

  return (
    <div>
      <div className="relaod-button">
        <Button size="sm" variant="secondary" onClick={() => reloadBooks()}>
          Reload Books
        </Button>
      </div>
      <motion.div
        className="book-list"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <AnimatePresence>
          {books.map((book) => {
            const alreadyInLibrary = libraryBooks.some(
              (lib) => lib.book.key === book.key
            );
            return (
              <motion.div
                key={book.title}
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
                    <div className="heading">{subject.toUpperCase()}</div>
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

export default BookLists;
