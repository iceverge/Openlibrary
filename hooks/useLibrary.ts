import useSWR from "swr";
import { LibraryBook } from "@/types/book";

const fetcher = (url: string) =>
  fetch(url).then((res) => {
    if (!res.ok) throw new Error("Failed to fetch books");
    return res.json();
  });

export function useLibrary() {
  const { data, error, isLoading, mutate } = useSWR<LibraryBook[]>(
    `/api/library`,
    fetcher,
    {
      revalidateOnFocus: true,
      revalidateIfStale: true,
      revalidateOnReconnect: true,
    }
  );
  return {
    books: data ?? [],
    loading: isLoading,
    error: error ? (error as Error).message : null,
    revalidate: mutate,
  };
}
