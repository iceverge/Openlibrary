"use client";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useLibrary } from "@/hooks/useLibrary";
import Card from "@/components/ui/card/Card";
import Loading from "../ui/loading/Loading";
import Button from "../ui/button/Button";

const MyLibrary = () => {
  const { books, loading, revalidate } = useLibrary();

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

  const handleAddToLibrary = async (bookId: string) => {
    console.log("book: ", bookId);
    await fetch("/api/library", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bookId),
    });
    revalidate();
  };

  if (books.length === 0) {
    return <div className="book-list">No books in the library</div>;
  }

  return (
    <motion.div
      className="book-list"
      variants={container}
      initial="hidden"
      animate="show"
    >
      <AnimatePresence>
        {books.map((library) => (
          <motion.div
            key={library.book.title}
            variants={item}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <Card key={library.book.title}>
              <Image
                src={library.book.cover_id || ""}
                alt={library.book.title}
                width={100}
                height={150}
              />
              <div>
                <div className="subtitle">
                  Title: <i>{library.book.title}</i>
                </div>
                <div className="mata">
                  By:{" "}
                  {library.book.Author.map((author) => author.name).join(", ")}
                </div>
              </div>
              <Button
                size="sm"
                variant="danger"
                onClick={() => handleAddToLibrary(library.id)}
              >
                Remove
              </Button>
            </Card>
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
};

export default MyLibrary;
