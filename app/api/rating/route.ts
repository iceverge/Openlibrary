export const dynamic = "force-dynamic";

export async function GET() {
  // Mock data for demonstration purposes
  const ratings = [
    { bookId: 1, rating: 4.5 },
    { bookId: 2, rating: 3.8 },
    { bookId: 3, rating: 4.2 },
    { bookId: 4, rating: 4.0 },
  ];

  return new Response(JSON.stringify(ratings), { status: 200 });
}

export async function POST(request: Request) {
  const data = await request.json();
  console.log(data);
  return new Response("Rating submitted", { status: 201 });
}
