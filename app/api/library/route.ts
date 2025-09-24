export const dynamic = "force-dynamic";
import { MyLibary, PrismaClient } from "@prisma/client";
import { Book } from "@/types/book";

const prisma = new PrismaClient();

export async function GET() {
  const allBooks: MyLibary[] = await prisma.myLibary.findMany({
    include: {
      user: true,
      book: {
        include: {
          Author: true,
        },
      },
    },
  });

  return new Response(JSON.stringify(allBooks), { status: 200 });
}

export async function POST(request: Request) {
  const body: Book = await request.json();
  const data = {
    key: body.key,
    subject: body.subject || "Unknown",
    title: body.title,
    cover_id: body.cover_id || "N/A",
  };

  const book = await prisma.book.upsert({
    where: { key: body.key },
    update: data,
    create: data,
  });

  await prisma.author.upsert({
    where: { name: body.author_name },
    update: {
      Book: { connect: { id: book.id } },
    },
    create: {
      name: body.author_name,
      Book: { connect: { id: book.id } },
    },
  });

  await prisma.myLibary.upsert({
    where: { bookId: book.id },
    update: {
      book: { connect: { id: book.id } },
    },
    create: {
      userId: process.env.NEXT_PUBLIC_USER_ID || "",
      bookId: book.id,
    },
  });

  return new Response("Book added to the library", { status: 201 });
}

export async function DELETE(request: Request) {
  const bookId = await request.json();

  console.log("bookId to delete: ", bookId);

  await prisma.myLibary.delete({
    where: { id: bookId },
  });

  return new Response("Book removed from the library", { status: 200 });
}
