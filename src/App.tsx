"use client";

import { useEffect, useState, useMemo, useCallback } from "react";
import styled from "styled-components";
import MatchCard from "./components/MatchCard";
import sportsData from "./lib/sports.json";
import type { Match } from "./types/match";

type FilterType = "all" | "finished" | "inprogress" | "notstarted";

const Main = styled.main`
  min-height: 100vh;
  background-color: #f3f4f6;
  padding: 1.5rem;
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
`;

const Header = styled.div`
  margin-bottom: 2rem;
`;

const Title = styled.h1`
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
`;

const FilterContainer = styled.div`
  position: relative;
  max-width: 400px;
`;

const FilterHeader = styled.button`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  font-size: 1.5rem;
  font-weight: 700;
  color: #374151;
  background-color: white;
  border: none;
  border-radius: 0.5rem;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #f9fafb;
  }
`;

const FilterTitle = styled.span`
  font-size: 1.5rem;
  font-weight: 700;
  color: #374151;
`;

const DropdownIcon = styled.span<{ $isOpen: boolean }>`
  font-size: 1.25rem;
  transition: transform 0.2s;
  transform: ${props => props.$isOpen ? 'rotate(180deg)' : 'rotate(0deg)'};
`;

const FilterList = styled.div<{ $isOpen: boolean }>`
  position: absolute;
  top: calc(100% + 0.5rem);
  left: 0;
  right: 0;
  display: ${props => props.$isOpen ? 'flex' : 'none'};
  flex-direction: column;
  background-color: white;
  border-radius: 0.5rem;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  z-index: 50;
  overflow: hidden;
`;

const FilterItem = styled.button<{ $isActive: boolean }>`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.25rem 1.5rem;
  background-color: ${props => props.$isActive ? '#f3f4f6' : 'white'};
  border: none;
  border-bottom: 1px solid #e5e7eb;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #f9fafb;
  }

  &:last-child {
    border-bottom: none;
  }

  &:first-child {
    border-top-left-radius: 0.5rem;
    border-top-right-radius: 0.5rem;
  }

  &:last-child {
    border-bottom-left-radius: 0.5rem;
    border-bottom-right-radius: 0.5rem;
  }
`;

const FilterItemLabel = styled.span`
  font-size: 1.125rem;
  font-weight: 500;
  color: #374151;
  text-align: left;
`;

const FilterItemCount = styled.span`
  background-color: #1f2937;
  color: white;
  padding: 0.5rem 1.25rem;
  border-radius: 0.25rem;
  font-size: 1rem;
  font-weight: 600;
  min-width: 3rem;
  text-align: center;
`;

const Section = styled.div`
  margin-bottom: 2.5rem;
`;

const SectionTitle = styled.h2`
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: #374151;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, 400px);
  gap: 2rem;
  justify-content: start;
  width: 100%;

  @media (max-width: 1700px) {
    grid-template-columns: repeat(3, 400px);
  }

  @media (max-width: 1350px) {
    grid-template-columns: repeat(2, 400px);
  }

  @media (max-width: 900px) {
    grid-template-columns: 400px;
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }
`;

const NoResults = styled.div`
  text-align: center;
  padding: 3rem;
  color: #6b7280;
  font-size: 1.125rem;
`;

export default function App() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    setMatches(sportsData as Match[]);
  }, []);

  const counts = useMemo(() => ({
    all: matches.length,
    finished: matches.filter(m => m.status.type === "finished").length,
    inprogress: matches.filter(m => m.status.type === "inprogress").length,
    notstarted: matches.filter(m => m.status.type === "notstarted").length,
  }), [matches]);

  const filteredMatches = useMemo(() => {
    if (activeFilter === "all") return matches;
    return matches.filter(match => match.status.type === activeFilter);
  }, [matches, activeFilter]);

  const groupedMatches = useMemo(() => {
    return filteredMatches.reduce((acc: Record<string, Match[]>, match: Match) => {
      if (!acc[match.competition]) {
        acc[match.competition] = [];
      }
      acc[match.competition].push(match);
      return acc;
    }, {});
  }, [filteredMatches]);

  const handleFilterToggle = useCallback(() => {
    setIsFilterOpen(prev => !prev);
  }, []);

  const handleFilterChange = useCallback((filter: FilterType) => {
    setActiveFilter(filter);
    setIsFilterOpen(false);
  }, []);

  return (
    <Main>
      <Header>
        <Title>Live Scores</Title>
        
        <FilterContainer>
          <FilterHeader onClick={handleFilterToggle}>
            <FilterTitle>Filters</FilterTitle>
            <DropdownIcon $isOpen={isFilterOpen}>▼</DropdownIcon>
          </FilterHeader>
          <FilterList $isOpen={isFilterOpen}>
            <FilterItem 
              $isActive={activeFilter === "all"}
              onClick={() => handleFilterChange("all")}
            >
              <FilterItemLabel>All</FilterItemLabel>
              <FilterItemCount>{counts.all}</FilterItemCount>
            </FilterItem>

            <FilterItem 
              $isActive={activeFilter === "finished"}
              onClick={() => handleFilterChange("finished")}
            >
              <FilterItemLabel>Result</FilterItemLabel>
              <FilterItemCount>{counts.finished}</FilterItemCount>
            </FilterItem>

            <FilterItem 
              $isActive={activeFilter === "inprogress"}
              onClick={() => handleFilterChange("inprogress")}
            >
              <FilterItemLabel>Live</FilterItemLabel>
              <FilterItemCount>{counts.inprogress}</FilterItemCount>
            </FilterItem>

            <FilterItem 
              $isActive={activeFilter === "notstarted"}
              onClick={() => handleFilterChange("notstarted")}
            >
              <FilterItemLabel>Upcoming</FilterItemLabel>
              <FilterItemCount>{counts.notstarted}</FilterItemCount>
            </FilterItem>
          </FilterList>
        </FilterContainer>
      </Header>

      {Object.keys(groupedMatches).length === 0 ? (
        <NoResults>No matches found for this filter</NoResults>
      ) : (
        Object.entries(groupedMatches).map(([competition, competitionMatches]) => (
          <Section key={competition}>
            <SectionTitle>{competition}</SectionTitle>
            <Grid>
              {competitionMatches.map((match) => (
                <MatchCard key={match.id} match={match} />
              ))}
            </Grid>
          </Section>
        ))
      )}
    </Main>
  );
}
