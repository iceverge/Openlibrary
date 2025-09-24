import useSWR from "swr";
import { Book, SubjectResponse } from "@/types/book";

const fetcher = (url: string) =>
  fetch(url).then((res) => {
    if (!res.ok) throw new Error("Failed to fetch books");
    return res.json();
  });

export function useSearch(search: string = "", limit: number = 30) {
  const { data, error, isLoading } = useSWR<SubjectResponse>(
    `https://openlibrary.org/search.json?q=${search}&limit=${limit}`,
    fetcher,
    {
      revalidateOnFocus: true,
      revalidateIfStale: true,
      revalidateOnReconnect: true,
    }
  );

  console.log(data);

  const books: Book[] =
    data?.docs
      ?.filter((book) => !!book.cover_i)
      .map((book) => ({
        key: book.key,
        title: book.title,
        author_name: book.author_name?.[0] || "Unknown",
        cover_id: `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`,
      })) ?? [];

  return {
    books,
    loading: isLoading,
    error: error ? (error as Error).message : null,
  };
}
