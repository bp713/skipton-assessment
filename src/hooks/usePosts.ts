import { useState, useEffect } from "react";
import { Post } from "../types/PostsTypes";

export const usePosts = (page: number, limit: number) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState<number>(0);

  useEffect(() => {
    const controller = new AbortController();

    const fetchPosts = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(
          `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${limit}`,
          { signal: controller.signal }
        );

        if (!res.ok) throw new Error("Failed to fetch posts");

        const totalCount = res.headers.get("X-Total-Count");
        if (totalCount && limit > 0) {
          setTotalPages(Math.ceil(parseInt(totalCount, 10) / limit));
        }

        const data: Post[] = await res.json();
        setPosts(data);
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
    return () => controller.abort();
  }, [page, limit]);

  return { posts, loading, error, totalPages };
};
