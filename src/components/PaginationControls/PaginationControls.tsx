import React from "react";

interface PaginationControlsProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const PaginationControls: React.FC<PaginationControlsProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const getVisiblePages = () => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    
    const start = Math.max(1, currentPage - 3);
    const end = Math.min(totalPages, start + 6);
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  };

  const visiblePages = getVisiblePages();

  return (
    <div className="flex flex-wrap justify-center gap-2 mt-6">
      {currentPage > 4 && totalPages > 7 && (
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
      {currentPage < totalPages - 3 && totalPages > 7 && (
        <>
          <span className="px-2">...</span>
          <button onClick={() => onPageChange(totalPages)} className="px-3 py-1 rounded bg-gray-200 text-gray-800 hover:bg-gray-300">{totalPages}</button>
        </>
      )}
    </div>
  );
};

export default PaginationControls;
