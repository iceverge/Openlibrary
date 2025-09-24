import useSWR from "swr";
import { Book, SubjectResponse } from "@/types/book";
import { useState } from "react";

const fetcher = (url: string) =>
  fetch(url).then((res) => {
    if (!res.ok) throw new Error("Failed to fetch books");
    return res.json();
  });

const randomSubject = () => {
  const subjects = [
    "fiction",
    "history",
    "science",
    "romance",
    "biography",
    "self-help",
  ];
  return subjects[Math.floor(Math.random() * subjects.length)];
};

export function useBooks(limit: number = 30) {
  const [subject, setSubject] = useState(randomSubject);

  const reloadBooks = () => {
    const newSubject = randomSubject();
    setSubject(newSubject);
  };

  const { data, error, isLoading } = useSWR<SubjectResponse>(
    `https://openlibrary.org/subjects/${subject}.json?limit=${limit}`,
    fetcher,
    {
      revalidateOnFocus: true,
      revalidateIfStale: true,
      revalidateOnReconnect: true,
    }
  );

  console.log(data);

  const books: Book[] =
    data?.works?.map((book) => ({
      subject,
      key: book.key,
      title: book.title,
      author_name: book.authors?.[0]?.name || "Unknown",
      cover_id: book.cover_id
        ? `https://covers.openlibrary.org/b/id/${book.cover_id}-M.jpg`
        : null,
    })) ?? [];

  console.log("books: ", books);

  return {
    subject,
    books,
    loading: isLoading,
    error: error ? (error as Error).message : null,
    reloadBooks,
  };
}
