import React, { useState, useMemo, useEffect, useRef } from "react";
import PostCardList from "../components/PostCardList/PostCardList";
import PaginationControls from "../components/PaginationControls/PaginationControls";
import { usePosts } from "../hooks/usePosts";
import { useBreakpoint } from "../hooks/useBreakpoint";

const PostsPage: React.FC = () => {
  const { posts, loading, error } = usePosts();
  const breakpoint = useBreakpoint();

  const POSTS_PER_PAGE = useMemo(() => {
    switch (breakpoint) {
      case "sm":
        return 4;
      case "md":
        return 6;
      case "lg":
        return 9;
    }
  }, [breakpoint]);

  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);

  const currentPosts = useMemo(() => {
    const start = (currentPage - 1) * POSTS_PER_PAGE;
    return posts.slice(start, start + POSTS_PER_PAGE);
  }, [posts, currentPage, POSTS_PER_PAGE]);

  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => headingRef.current?.focus(), [currentPage]);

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
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-8 text-center">
          <h1 ref={headingRef} tabIndex={-1} className="text-3xl font-bold text-gray-900">
            Posts
          </h1>
        </div>
      </header>
      <div className="max-w-7xl mx-auto px-6 py-8">
      {posts.length === 0 ? (
        <p className="text-gray-600">No posts available.</p>
      ) : (
        <>
          <div aria-live="polite" className="sr-only">
            Page {currentPage} of {totalPages}
          </div>
          <PostCardList posts={currentPosts} />
          <PaginationControls
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}
      </div>
    </main>
  );
};

export default PostsPage;
