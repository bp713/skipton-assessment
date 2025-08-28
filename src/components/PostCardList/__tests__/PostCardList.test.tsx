import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import PostCardList from "../PostCardList";
import { Post } from "../../../types/PostsTypes";

const mockPosts: Post[] = [
  { id: 1, title: "Post 1", body: "Body 1" },
  { id: 2, title: "Post 2", body: "Body 2" },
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

test("renders posts in correct order", () => {
  const orderedPosts = [
    { id: 1, title: "First Post", body: "First body" },
    { id: 2, title: "Second Post", body: "Second body" },
    { id: 3, title: "Third Post", body: "Third body" },
  ];

  render(<PostCardList posts={orderedPosts} />);

  const listItems = screen.getAllByRole("listitem");
  expect(listItems[0]).toHaveTextContent("First Post");
  expect(listItems[1]).toHaveTextContent("Second Post");
  expect(listItems[2]).toHaveTextContent("Third Post");
});

test("has no accessibility violations", async () => {
  const { container } = render(<PostCardList posts={mockPosts} />);
  const results = await axe(container);
  expect(results).toHaveNoViolations();
});
