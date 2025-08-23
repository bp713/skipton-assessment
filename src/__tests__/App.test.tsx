import { render, screen } from "@testing-library/react";
import App from "../App";

jest.mock("react-router-dom");
jest.mock("../pages/PostsPage", () => () => <div>Mocked PostsPage</div>);

test("App renders mocked PostsPage", () => {
  render(<App />);
  expect(screen.getByText("Mocked PostsPage")).toBeInTheDocument();
});
