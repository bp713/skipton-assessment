import { renderHook, waitFor } from "@testing-library/react";
import { usePosts } from "../usePosts";

global.fetch = jest.fn();

beforeEach(() => {
  (fetch as jest.Mock).mockClear();
});

test("returns loading state initially", () => {
  (fetch as jest.Mock).mockImplementation(() => new Promise(() => {}));

  const { result } = renderHook(() => usePosts(1, 10));

  expect(result.current.loading).toBe(true);
  expect(result.current.posts).toEqual([]);
  expect(result.current.error).toBe(null);
});

test("fetches and returns posts successfully", async () => {
  const mockPosts = [
    { id: 1, title: "Post 1", body: "Body 1", userId: 1 },
    { id: 2, title: "Post 2", body: "Body 2", userId: 2 },
  ];

  (fetch as jest.Mock).mockResolvedValue({
    ok: true,
    json: () => Promise.resolve(mockPosts),
    headers: {
      get: () => "100",
    },
  });

  const { result } = renderHook(() => usePosts(1, 10));

  await waitFor(() => {
    expect(result.current.loading).toBe(false);
  });

  expect(result.current.posts).toEqual(mockPosts);
  expect(result.current.error).toBe(null);
  expect(result.current.totalPages).toBe(10);
});

test("handles fetch error", async () => {
  (fetch as jest.Mock).mockRejectedValue(new Error("Network error"));

  const { result } = renderHook(() => usePosts(1, 10));

  await waitFor(() => {
    expect(result.current.loading).toBe(false);
  });

  expect(result.current.posts).toEqual([]);
  expect(result.current.error).toBe("Network error");
});

test("handles HTTP error response", async () => {
  (fetch as jest.Mock).mockResolvedValue({
    ok: false,
  });

  const { result } = renderHook(() => usePosts(1, 10));

  await waitFor(() => {
    expect(result.current.loading).toBe(false);
  });

  expect(result.current.error).toBe("Failed to fetch posts");
});

test("prevents division by zero with limit 0", async () => {
  (fetch as jest.Mock).mockResolvedValue({
    ok: true,
    json: () => Promise.resolve([]),
    headers: {
      get: () => "100",
    },
  });

  const { result } = renderHook(() => usePosts(1, 0));

  await waitFor(() => {
    expect(result.current.loading).toBe(false);
  });

  expect(result.current.totalPages).toBe(0);
});
