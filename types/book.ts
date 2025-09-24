import { User } from "@prisma/client";

type Author = {
  name: string;
};

export type SubjectResponse = {
  works?: Book[];
  docs?: Book[];
};

export type Book = {
  subject?: string;
  key: string;
  title: string;
  authors?: Author[];
  author_name: string;
  cover_id: string | null;
  cover_i?: number;
};

export type LibraryBook = {
  id: string;
  book: Book & { Author: Author[] };
  user: User;
};
