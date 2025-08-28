import React, { useState, useEffect, useRef } from "react";
import PostCardList from "../components/PostCardList/PostCardList";
import PaginationControls from "../components/PaginationControls/PaginationControls";
import { usePosts } from "../hooks/usePosts";
import { useBreakpoint } from "../hooks/useBreakpoint";
import { Breakpoint } from "../types/BreakpointTypes";

const POSTS_PER_PAGE_MAP = {
  [Breakpoint.Small]: 4,
  [Breakpoint.Medium]: 6,
  [Breakpoint.Large]: 9,
} as const;

const PostsPage: React.FC = () => {
  const breakpoint = useBreakpoint();
  const POSTS_PER_PAGE = POSTS_PER_PAGE_MAP[breakpoint] || 9;

  const [currentPage, setCurrentPage] = useState(1);
  const { posts, loading, error, totalPages } = usePosts(
    currentPage,
    POSTS_PER_PAGE
  );
  useEffect(() => setCurrentPage(1), [POSTS_PER_PAGE]);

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
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="text-3xl font-bold text-gray-900"
          >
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
            <PostCardList posts={posts} />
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
