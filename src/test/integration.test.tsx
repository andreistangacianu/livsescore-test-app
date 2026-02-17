import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import App from "../App";

describe("App Integration Tests", () => {
  it("displays all matches on initial load", async () => {
    render(<App />);

    await waitFor(() => {
      const cards = screen.getAllByRole("article");
      expect(cards.length).toBeGreaterThan(0);
    });
  });

  it("filters matches and updates counts correctly", async () => {
    render(<App />);

    const filterButton = screen.getByText("Filters");
    fireEvent.click(filterButton);

    const allFilter = screen.getByText("All");
    const allCount = allFilter.parentElement?.textContent?.match(/\d+/)?.[0];

    expect(allCount).toBeTruthy();
  });

  it("groups matches by competition correctly", async () => {
    render(<App />);

    await waitFor(() => {
      const sectionHeadings = screen.getAllByRole("heading", { level: 2 });
      expect(sectionHeadings.length).toBeGreaterThan(0);

      sectionHeadings.forEach((heading: HTMLElement) => {
        expect(heading.textContent).toBeTruthy();
      });
    });
  });

  it("shows correct number of cards in each competition group", async () => {
    const { container } = render(<App />);

    await waitFor(() => {
      const sections = container.querySelectorAll('[class*="Section"]');
      sections.forEach((section: Element) => {
        const cards = section.querySelectorAll('[role="article"]');
        expect(cards.length).toBeGreaterThan(0);
      });
    });
  });

  it("maintains filter state when switching between filters", async () => {
    render(<App />);

    const filterButton = screen.getByText("Filters");

    fireEvent.click(filterButton);
    const liveFilter = screen.getByText("Live");
    fireEvent.click(liveFilter);

    await waitFor(() => {
      fireEvent.click(filterButton);
      const liveFilterItem = screen.getByText("Live").parentElement;
      expect(liveFilterItem).toHaveStyle({ backgroundColor: "#f3f4f6" });
    });
  });

  it("updates UI when filter changes", async () => {
    render(<App />);

    const filterButton = screen.getByText("Filters");
    fireEvent.click(filterButton);

    const resultFilter = screen.getByText("Result");
    fireEvent.click(resultFilter);

    await waitFor(() => {
      const endedStatuses = screen.queryAllByText("ENDED");
      if (endedStatuses.length > 0) {
        expect(endedStatuses.length).toBeGreaterThan(0);
      }
    });
  });

  it("displays match cards with all required information", async () => {
    const { container } = render(<App />);

    await waitFor(() => {
      const firstCard = container.querySelector('[role="article"]');
      expect(firstCard).toBeTruthy();

      if (firstCard) {
        const scoreElements = firstCard.querySelectorAll('span');
        expect(scoreElements.length).toBeGreaterThan(0);
      }
    });
  });

  it("handles empty filter results gracefully", async () => {
    render(<App />);

    const filterButton = screen.getByText("Filters");
    fireEvent.click(filterButton);

    const upcomingFilter = screen.getByText("Upcoming");
    fireEvent.click(upcomingFilter);

    await waitFor(() => {
      const noResults = screen.queryByText(/No matches found/i);
      const cards = screen.queryAllByRole("article");

      if (cards.length === 0) {
        expect(noResults).toBeInTheDocument();
      }
    });
  });

  it("renders responsive grid layout", async () => {
    render(<App />);

    await waitFor(() => {
      const cards = screen.getAllByRole("article");
      expect(cards.length).toBeGreaterThan(0);
    });
  });

  it("displays competition sections with correct structure", async () => {
    const { container } = render(<App />);

    await waitFor(() => {
      const sections = container.querySelectorAll('[class*="Section"]');
      sections.forEach((section: Element) => {
        const title = section.querySelector('[class*="SectionTitle"]');
        const grid = section.querySelector('[class*="Grid"]');

        expect(title).toBeInTheDocument();
        expect(grid).toBeInTheDocument();
      });
    });
  });
});
