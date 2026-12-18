import { render, screen } from "@testing-library/react";
import { App } from "./App";

describe("dashboard shell", () => {
  it("renders the overview and registered nutrition tool", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { name: /your personal space/i }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /nutrition/i }).length).toBeGreaterThan(
      0,
    );
  });
});
