import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import PostCard from "../PostCard";

const mockPost = {
  id: 1,
  title: "Test Post Title",
  body: "Test post body content",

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

test("has no accessibility violations", async () => {
  const { container } = render(<PostCard post={mockPost} />);
  const results = await axe(container);
  expect(results).toHaveNoViolations();
});
