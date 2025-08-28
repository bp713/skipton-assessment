import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import PaginationControls from "../PaginationControls";

const mockOnPageChange = jest.fn();

beforeEach(() => {
  mockOnPageChange.mockClear();
});

test("renders page buttons for small total pages", () => {
  render(
    <PaginationControls
      currentPage={2}
      totalPages={5}
      onPageChange={mockOnPageChange}
    />
  );

  expect(screen.getByText("1")).toBeInTheDocument();
  expect(screen.getByText("2")).toBeInTheDocument();
  expect(screen.getByText("3")).toBeInTheDocument();
  expect(screen.getByText("4")).toBeInTheDocument();
  expect(screen.getByText("5")).toBeInTheDocument();
});

test("highlights current page", () => {
  render(
    <PaginationControls
      currentPage={3}
      totalPages={5}
      onPageChange={mockOnPageChange}
    />
  );

  const currentPageButton = screen.getByText("3");
  expect(currentPageButton).toHaveClass("bg-blue-600", "text-white");
  expect(currentPageButton).toHaveAttribute("aria-current", "page");
});

test("calls onPageChange when button clicked", async () => {
  render(
    <PaginationControls
      currentPage={1}
      totalPages={5}
      onPageChange={mockOnPageChange}
    />
  );

  userEvent.click(screen.getByText("3"));
  expect(mockOnPageChange).toHaveBeenCalledWith(3);
});

test("shows ellipsis for large total pages", () => {
  render(
    <PaginationControls
      currentPage={10}
      totalPages={20}
      onPageChange={mockOnPageChange}
    />
  );

  expect(screen.getAllByText("...")).toHaveLength(2);
});

test("handles single page", () => {
  render(
    <PaginationControls
      currentPage={1}
      totalPages={1}
      onPageChange={mockOnPageChange}
    />
  );

  expect(screen.getByText("1")).toBeInTheDocument();
  expect(screen.queryByText("...")).not.toBeInTheDocument();
});

test("handles zero pages", () => {
  render(
    <PaginationControls
      currentPage={1}
      totalPages={0}
      onPageChange={mockOnPageChange}
    />
  );

  expect(screen.queryByRole("button")).not.toBeInTheDocument();
});

test("shows first and last page buttons with ellipsis", async () => {
  render(
    <PaginationControls
      currentPage={10}
      totalPages={20}
      onPageChange={mockOnPageChange}
    />
  );

  const firstPageButton = screen.getByText("1");
  const lastPageButton = screen.getByText("20");

  expect(firstPageButton).toBeInTheDocument();
  expect(lastPageButton).toBeInTheDocument();

  userEvent.click(firstPageButton);
  expect(mockOnPageChange).toHaveBeenCalledWith(1);

  userEvent.click(lastPageButton);
  expect(mockOnPageChange).toHaveBeenCalledWith(20);
});

test("current page at beginning shows only trailing ellipsis", () => {
  render(
    <PaginationControls
      currentPage={2}
      totalPages={15}
      onPageChange={mockOnPageChange}
    />
  );

  expect(screen.getAllByText("...")).toHaveLength(1);
  expect(screen.getByText("1")).toBeInTheDocument();
  expect(screen.getByText("2")).toBeInTheDocument();
});

test("current page at end shows only leading ellipsis", () => {
  render(
    <PaginationControls
      currentPage={14}
      totalPages={15}
      onPageChange={mockOnPageChange}
    />
  );

  expect(screen.getAllByText("...")).toHaveLength(1);
  expect(screen.getByText("14")).toBeInTheDocument();
  expect(screen.getByText("15")).toBeInTheDocument();
});

test("matches snapshot for small pagination", () => {
  const { container } = render(
    <PaginationControls
      currentPage={2}
      totalPages={5}
      onPageChange={mockOnPageChange}
    />
  );
  expect(container).toMatchSnapshot();
});

test("matches snapshot for large pagination with ellipsis", () => {
  const { container } = render(
    <PaginationControls
      currentPage={10}
      totalPages={20}
      onPageChange={mockOnPageChange}
    />
  );
  expect(container).toMatchSnapshot();
});

test("has no accessibility violations with small pagination", async () => {
  const { container } = render(
    <PaginationControls
      currentPage={2}
      totalPages={5}
      onPageChange={mockOnPageChange}
    />
  );
  const results = await axe(container);
  expect(results).toHaveNoViolations();
});

test("has no accessibility violations with large pagination", async () => {
  const { container } = render(
    <PaginationControls
      currentPage={10}
      totalPages={20}
      onPageChange={mockOnPageChange}
    />
  );
  const results = await axe(container);
  expect(results).toHaveNoViolations();
});
