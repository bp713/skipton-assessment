import { render, screen } from "@testing-library/react";
import PostCard from "../PostCard";

const mockPost = {
  id: 1,
  title: "Test Post Title",
  body: "Test post body content",
  userId: 1,
};

test("renders post title and body", () => {
  render(<PostCard post={mockPost} />);

  expect(screen.getByText("Test Post Title")).toBeInTheDocument();
  expect(screen.getByText("Test post body content")).toBeInTheDocument();
});

test("renders as article element", () => {
  render(<PostCard post={mockPost} />);

  expect(screen.getByRole("article")).toBeInTheDocument();
});

test("applies correct CSS classes", () => {
  render(<PostCard post={mockPost} />);

  const article = screen.getByRole("article");
  expect(article).toHaveClass("border", "rounded-xl", "p-4", "bg-white");
});

test("matches snapshot", () => {
  const { container } = render(<PostCard post={mockPost} />);
  expect(container).toMatchSnapshot();
});
