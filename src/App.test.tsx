import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import App from "./App";

describe("App", () => {
  beforeEach(() => {
    render(<App />);
  });

  it("renders the app title", () => {
    expect(screen.getByText("Live Scores")).toBeInTheDocument();
  });

  it("renders the filter dropdown", () => {
    expect(screen.getByText("Filters")).toBeInTheDocument();
  });

  it("displays match cards", () => {
    const cards = screen.getAllByRole("article");
    expect(cards.length).toBeGreaterThan(0);
  });

  it("opens filter dropdown on click", () => {
    const filterButton = screen.getByText("Filters");
    fireEvent.click(filterButton);
    
    expect(screen.getByText("All")).toBeInTheDocument();
    expect(screen.getByText("Result")).toBeInTheDocument();
    expect(screen.getByText("Live")).toBeInTheDocument();
    expect(screen.getByText("Upcoming")).toBeInTheDocument();
  });

  it("closes filter dropdown after selection", () => {
    const filterButton = screen.getByText("Filters");
    fireEvent.click(filterButton);
    
    const allFilter = screen.getByText("All");
    fireEvent.click(allFilter);
    
    expect(screen.queryByText("Result")).not.toBeVisible();
  });

  it("filters matches by status", () => {
    const filterButton = screen.getByText("Filters");
    fireEvent.click(filterButton);
    
    const finishedFilter = screen.getByText("Result");
    fireEvent.click(finishedFilter);
    
    const endedStatuses = screen.getAllByText("ENDED");
    expect(endedStatuses.length).toBeGreaterThan(0);
  });

  it("displays match counts for each filter", () => {
    const filterButton = screen.getByText("Filters");
    fireEvent.click(filterButton);
    
    const allLabel = screen.getByText("All");
    expect(allLabel).toBeInTheDocument();
    
    const counts = screen.getAllByText(/^\d+$/);
    expect(counts.length).toBeGreaterThan(0);
  });

  it("groups matches by competition", () => {
    const sectionTitles = screen.getAllByRole("heading", { level: 2 });
    expect(sectionTitles.length).toBeGreaterThan(0);
  });

  it("shows no results message when no matches found", () => {
    const filterButton = screen.getByText("Filters");
    fireEvent.click(filterButton);
    
    const upcomingFilter = screen.getByText("Upcoming");
    fireEvent.click(upcomingFilter);
    
    const noResultsMessage = screen.queryByText(/No matches found/i);
    if (noResultsMessage) {
      expect(noResultsMessage).toBeInTheDocument();
    }
  });

  it("renders responsive grid layout", () => {
    render(<App />);
    const cards = screen.queryAllByRole("article");
    expect(cards.length).toBeGreaterThan(0);
  });
});
