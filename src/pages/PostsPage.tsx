import React, { useState, useMemo } from "react";
import PostCardList from "../components/PostCardList/PostCardList";
import PaginationControls from "../components/PaginationControls/PaginationControls";
import { usePosts } from "../hooks/usePosts";

const POSTS_PER_PAGE = 8;

const PostsPage: React.FC = () => {
  const { posts, loading, error } = usePosts();
  const [currentPage, setCurrentPage] = useState(1);

  // totalPages is simple calculation, no need for useMemo
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);

  // Memoize slice of posts to avoid unnecessary recalculations
  const currentPosts = useMemo(() => {
    const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
    return posts.slice(startIndex, startIndex + POSTS_PER_PAGE);
  }, [posts, currentPage]);

  if (loading)
    return (
      <p role="status" className="p-4 text-gray-600">
        Loading...
      </p>
    );

  if (error)
    return (
      <p role="alert" className="p-4 text-red-600">
        {error}
      </p>
    );

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Posts</h1>

      <PostCardList posts={currentPosts} />

      <PaginationControls
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </main>
  );
};

export default PostsPage;
