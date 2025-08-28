import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import PostsPage from "../PostsPage";

// Mock the hooks
jest.mock("../../hooks/usePosts");
jest.mock("../../hooks/useBreakpoint");

const mockUsePosts = require("../../hooks/usePosts").usePosts as jest.Mock;
const mockUseBreakpoint = require("../../hooks/useBreakpoint")
  .useBreakpoint as jest.Mock;

const mockPosts = [
  { id: 1, title: "Post 1", body: "Body 1" },
  { id: 2, title: "Post 2", body: "Body 2" },
  { id: 3, title: "Post 3", body: "Body 3" },
];

beforeEach(() => {
  mockUseBreakpoint.mockReturnValue("lg");
  mockUsePosts.mockReturnValue({
    posts: mockPosts,
    loading: false,
    error: null,
    totalPages: 1,
  });
});

test("renders posts page with all components", async () => {
  render(<PostsPage />);

  expect(screen.getByRole("heading", { name: "Posts" })).toBeInTheDocument();
  expect(screen.getByRole("main")).toBeInTheDocument();
  expect(screen.getByRole("list")).toBeInTheDocument();
  expect(screen.getByText("Post 1")).toBeInTheDocument();
  expect(screen.getByText("Post 2")).toBeInTheDocument();
  expect(screen.getByText("Post 3")).toBeInTheDocument();
});

test("shows loading state", () => {
  mockUsePosts.mockReturnValue({
    posts: [],
    loading: true,
    error: null,
    totalPages: 0,
  });

  render(<PostsPage />);

  expect(screen.getByRole("status")).toBeInTheDocument();
  expect(screen.getByText("Loading...")).toBeInTheDocument();
});

test("shows error state", () => {
  mockUsePosts.mockReturnValue({
    posts: [],
    loading: false,
    error: "Failed to fetch posts",
    totalPages: 0,
  });

  render(<PostsPage />);

  expect(screen.getByRole("alert")).toBeInTheDocument();
  expect(screen.getByText("Failed to fetch posts")).toBeInTheDocument();
});

test("shows empty state when no posts", () => {
  mockUsePosts.mockReturnValue({
    posts: [],
    loading: false,
    error: null,
    totalPages: 0,
  });

  render(<PostsPage />);

  expect(screen.getByText("No posts available.")).toBeInTheDocument();
  expect(screen.queryByRole("list")).not.toBeInTheDocument();
});

test("pagination integration works", async () => {
  mockUsePosts.mockReturnValue({
    posts: mockPosts,
    loading: false,
    error: null,
    totalPages: 3,
  });

  render(<PostsPage />);

  const page2Button = screen.getByText("2");
  userEvent.click(page2Button);

  expect(mockUsePosts).toHaveBeenLastCalledWith(2, 9);
});

test("responsive posts per page integration", () => {
  mockUseBreakpoint.mockReturnValue("sm");

  render(<PostsPage />);

  expect(mockUsePosts).toHaveBeenCalledWith(1, 4);
});

test("focus management on page change", async () => {
  mockUsePosts.mockReturnValue({
    posts: mockPosts,
    loading: false,
    error: null,
    totalPages: 2,
  });

  render(<PostsPage />);

  const heading = screen.getByRole("heading", { name: "Posts" });
  const page2Button = screen.getByText("2");

  userEvent.click(page2Button);

  await waitFor(() => {
    expect(heading).toHaveFocus();
  });
});

test("has no accessibility violations in normal state", async () => {
  mockUsePosts.mockReturnValue({
    posts: mockPosts,
    loading: false,
    error: null,
    totalPages: 2,
  });

  const { container } = render(<PostsPage />);
  const results = await axe(container);
  expect(results).toHaveNoViolations();
});

test("has no accessibility violations in empty state", async () => {
  mockUsePosts.mockReturnValue({
    posts: [],
    loading: false,
    error: null,
    totalPages: 0,
  });

  const { container } = render(<PostsPage />);
  const results = await axe(container);
  expect(results).toHaveNoViolations();
});

test("has no accessibility violations in error state", async () => {
  mockUsePosts.mockReturnValue({
    posts: [],
    loading: false,
    error: "Failed to fetch posts",
    totalPages: 0,
  });

  const { container } = render(<PostsPage />);
  const results = await axe(container);
  expect(results).toHaveNoViolations();
});

test("has no accessibility violations in loading state", async () => {
  mockUsePosts.mockReturnValue({
    posts: [],
    loading: true,
    error: null,
    totalPages: 0,
  });

  const { container } = render(<PostsPage />);
  const results = await axe(container);
  expect(results).toHaveNoViolations();
});
