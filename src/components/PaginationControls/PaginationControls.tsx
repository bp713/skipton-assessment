import React from "react";

interface PaginationControlsProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const MAX_VISIBLE_PAGES = 7;
const ELLIPSIS_THRESHOLD = 4;
const PAGE_WINDOW = 3;

const PaginationControls: React.FC<PaginationControlsProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const getVisiblePages = () => {
    if (totalPages <= MAX_VISIBLE_PAGES) return Array.from({ length: totalPages }, (_, i) => i + 1);
    
    const start = Math.max(1, currentPage - PAGE_WINDOW);
    const end = Math.min(totalPages, start + 6);
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  };

  const visiblePages = getVisiblePages();

  return (
    <div className="flex flex-wrap justify-center gap-2 mt-6">
      {currentPage > ELLIPSIS_THRESHOLD && totalPages > MAX_VISIBLE_PAGES && (
        <>
          <button onClick={() => onPageChange(1)} className="px-3 py-1 rounded bg-gray-200 text-gray-800 hover:bg-gray-300">1</button>
          <span className="px-2">...</span>
        </>
      )}
      {visiblePages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-3 py-1 rounded ${
            page === currentPage
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-800 hover:bg-gray-300"
          }`}
          aria-current={page === currentPage ? "page" : undefined}
        >
          {page}
        </button>
      ))}
      {currentPage < totalPages - PAGE_WINDOW && totalPages > MAX_VISIBLE_PAGES && (
        <>
          <span className="px-2">...</span>
          <button onClick={() => onPageChange(totalPages)} className="px-3 py-1 rounded bg-gray-200 text-gray-800 hover:bg-gray-300">{totalPages}</button>
        </>
      )}
    </div>
  );
};

export default PaginationControls;
