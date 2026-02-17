import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import MatchCard from "./MatchCard";
import type { Match } from "../types/match";

describe("MatchCard", () => {
  const baseMatch: Match = {
    id: "test-1",
    name: "Team A - Team B",
    competition: "Premier League",
    country: "England",
    timestamp: 1470484800,
    status: {
      type: "finished",
    },
    homeTeam: {
      id: 1,
      name: "Team A",
    },
    awayTeam: {
      id: 2,
      name: "Team B",
    },
    homeScore: {
      current: 2,
    },
    awayScore: {
      current: 1,
    },
    liveStatus: "FT",
  };

  it("renders match information correctly", () => {
    render(<MatchCard match={baseMatch} />);

    expect(screen.getByText("England")).toBeInTheDocument();
    expect(screen.getByText("Premier League")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText("Team A")).toBeInTheDocument();
    expect(screen.getByText("Team B")).toBeInTheDocument();
  });

  it("displays ENDED status for finished matches", () => {
    render(<MatchCard match={baseMatch} />);
    expect(screen.getByText("ENDED")).toBeInTheDocument();
  });

  it("displays LIVE status for in-progress matches", () => {
    const liveMatch: Match = {
      ...baseMatch,
      status: { type: "inprogress" },
      liveStatus: "45'",
    };

    render(<MatchCard match={liveMatch} />);
    expect(screen.getByText("LIVE")).toBeInTheDocument();
  });

  it("displays HALFTIME status for halftime matches", () => {
    const halftimeMatch: Match = {
      ...baseMatch,
      status: { type: "inprogress" },
      liveStatus: "HT",
    };

    render(<MatchCard match={halftimeMatch} />);
    expect(screen.getByText("HALFTIME")).toBeInTheDocument();
  });

  it("displays CANCELLED status for cancelled matches", () => {
    const cancelledMatch: Match = {
      ...baseMatch,
      status: { type: "cancelled" },
    };

    render(<MatchCard match={cancelledMatch} />);
    expect(screen.getByText("CANCELLED")).toBeInTheDocument();
  });

  it("displays formatted date for not started matches", () => {
    const notStartedMatch: Match = {
      ...baseMatch,
      status: { type: "notstarted" },
      timestamp: 1470484800,
    };

    render(<MatchCard match={notStartedMatch} />);
    expect(screen.getByText(/AUG 6th/i)).toBeInTheDocument();
  });

  it("displays minutes in circle for live matches", () => {
    const liveMatch: Match = {
      ...baseMatch,
      status: { type: "inprogress" },
      liveStatus: "67'",
    };

    render(<MatchCard match={liveMatch} />);
    expect(screen.getByText("67'")).toBeInTheDocument();
  });

  it("shows FT in circle for finished matches", () => {
    render(<MatchCard match={baseMatch} />);
    expect(screen.getByText("FT")).toBeInTheDocument();
  });

  it("shows empty circle for not started matches", () => {
    const notStartedMatch: Match = {
      ...baseMatch,
      status: { type: "notstarted" },
    };

    render(<MatchCard match={notStartedMatch} />);
    const statusIndicator = screen.queryByText("FT");
    expect(statusIndicator).not.toBeInTheDocument();
  });

  it("shows empty circle for cancelled matches", () => {
    const cancelledMatch: Match = {
      ...baseMatch,
      status: { type: "cancelled" },
    };

    render(<MatchCard match={cancelledMatch} />);
    const ftText = screen.queryByText(/FT|LIVE|HT/);
    expect(ftText).not.toBeInTheDocument();
  });

  it("truncates long team names", () => {
    const longNameMatch: Match = {
      ...baseMatch,
      homeTeam: {
        id: 1,
        name: "Very Long Team Name That Should Be Truncated With Ellipsis",
      },
    };

    const { container } = render(<MatchCard match={longNameMatch} />);
    const teamName = container.querySelector('[title*="Very Long Team Name"]');
    expect(teamName).toBeTruthy();
  });

  it("shows tooltip on hover for truncated team names", () => {
    const longNameMatch: Match = {
      ...baseMatch,
      homeTeam: {
        id: 1,
        name: "Very Long Team Name",
      },
    };

    render(<MatchCard match={longNameMatch} />);
    const teamName = screen.getByTitle("Very Long Team Name");
    expect(teamName).toBeInTheDocument();
  });

  it("calculates progress for live matches with minutes", () => {
    const liveMatch: Match = {
      ...baseMatch,
      status: { type: "inprogress" },
      liveStatus: "45'",
    };

    render(<MatchCard match={liveMatch} />);
    const minutes = screen.getByText("45'");
    expect(minutes).toBeInTheDocument();
  });
});
