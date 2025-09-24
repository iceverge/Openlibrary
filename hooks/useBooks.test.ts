import { renderHook, waitFor } from "@testing-library/react";
import { useBooks } from "./useBooks";

// Mock fetch globally
global.fetch = jest.fn();

describe("useBooks hook", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("fetches and maps books successfully", async () => {
    const mockResponse = {
      works: [
        {
          title: "Test Book",
          authors: [{ name: "John Doe" }],
          cover_id: 123,
        },
      ],
    };

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockResponse,
    });

    const { result } = renderHook(() => useBooks());

    // initially loading
    expect(result.current.loading).toBe(true);

    // wait until state updates
    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).toBeNull();
    expect(result.current.books).toEqual([
      {
        subject: "fiction",
        title: "Test Book",
        author: "John Doe",
        cover: "https://covers.openlibrary.org/b/id/123-M.jpg",
      },
    ]);
  });

  it("handles fetch failure", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
    });

    const { result } = renderHook(() => useBooks());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.books).toEqual([]);
    expect(result.current.error).toBe("Failed to fetch books");
  });

  it("handles network error", async () => {
    (global.fetch as jest.Mock).mockRejectedValueOnce(
      new Error("Network down")
    );

    const { result } = renderHook(() => useBooks());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.books).toEqual([]);
    expect(result.current.error).toBe("Network down");
  });
});
