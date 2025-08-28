import { render, screen } from "@testing-library/react";
import PostCardList from "../PostCardList";

const mockPosts = [
  { id: 1, title: "Post 1", body: "Body 1", userId: 1 },
  { id: 2, title: "Post 2", body: "Body 2", userId: 2 },
];

test("renders list of posts", () => {
  render(<PostCardList posts={mockPosts} />);

  expect(screen.getByRole("list")).toBeInTheDocument();
  expect(screen.getAllByRole("listitem")).toHaveLength(2);
  expect(screen.getByText("Post 1")).toBeInTheDocument();
  expect(screen.getByText("Post 2")).toBeInTheDocument();
});

test("handles empty posts array", () => {
  render(<PostCardList posts={[]} />);

  expect(screen.getByRole("list")).toBeInTheDocument();
  expect(screen.queryAllByRole("listitem")).toHaveLength(0);
});

test("handles undefined posts", () => {
  render(<PostCardList posts={undefined as any} />);

  expect(screen.getByRole("list")).toBeInTheDocument();
  expect(screen.queryAllByRole("listitem")).toHaveLength(0);
});
