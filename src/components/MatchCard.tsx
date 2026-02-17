import React, { useMemo } from "react";
import styled from "styled-components";
import type { Match } from "../types/match";

interface Props {
  match: Match;
}

const getDaySuffix = (day: number): string => {
  if (day > 3 && day < 21) return "th";
  switch (day % 10) {
    case 1:
      return "st";
    case 2:
      return "nd";
    case 3:
      return "rd";
    default:
      return "th";
  }
};

const formatMatchDate = (timestamp: number): string => {
  const date = new Date(timestamp * 1000);
  const month = date.toLocaleString("en-US", { month: "short" }).toUpperCase();
  const day = date.getDate();
  const hours = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");
  return `${month} ${day}${getDaySuffix(day)} ${hours}:${minutes}`;
};

const calculateProgress = (liveStatus: string | null): number | undefined => {
  if (!liveStatus) return undefined;
  const minuteMatch = liveStatus.match(/^(\d+)'?$/);
  if (!minuteMatch) return undefined;
  const minutes = parseInt(minuteMatch[1], 10);
  return Math.min((minutes / 90) * 100, 100);
};

const Card = styled.div`
  background-color: #1f2937;
  box-shadow:
    0 10px 15px -3px rgba(0, 0, 0, 0.1),
    0 4px 6px -2px rgba(0, 0, 0, 0.05);
  border-radius: 1rem;
  padding: 1.5rem;
  border: 2px solid #4b5563;
  transition: all 0.3s;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 400px;
  height: 280px;
  box-sizing: border-box;

  @media (max-width: 480px) {
    width: 100%;
    min-width: 300px;
  }

  &:hover {
    box-shadow:
      0 20px 25px -5px rgba(0, 0, 0, 0.1),
      0 10px 10px -5px rgba(0, 0, 0, 0.04);
    border-color: #60a5fa;
  }
`;

const CountryName = styled.div`
  font-size: 0.875rem;
  font-weight: 500;
  color: #9ca3af;
  margin-bottom: 0.5rem;
  text-align: center;
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: default;
`;

const LeagueName = styled.div`
  font-size: 1rem;
  font-weight: 600;
  color: #f3f4f6;
  margin-bottom: 0.75rem;
  text-align: center;
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: default;
`;

const StatusText = styled.div<{ $statusType?: string }>`
  font-size: 0.75rem;
  font-weight: 500;
  color: ${(props) => {
    if (props.$statusType === "cancelled") {
      return "#ef4444";
    }
    if (props.$statusType === "inprogress") {
      return "#eab308";
    }
    if (props.$statusType === "finished") {
      return "#22c55e";
    }
    return "#d1d5db";
  }};
  margin-bottom: 1rem;
  text-align: center;
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: default;
`;

const ScoreSection = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  margin-bottom: 1.5rem;
`;

const Score = styled.span`
  font-size: 2rem;
  font-weight: 400;
  color: white;
`;

const ScoreSeparator = styled.span`
  font-size: 2rem;
  font-weight: 400;
  color: white;
`;

const StatusCircle = styled.div<{
  $isLive: boolean;
  $isInactive?: boolean;
  $progress?: number;
}>`
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  background-color: transparent;
  background: ${(props) => {
    if (props.$isInactive) {
      return "transparent";
    }
    if (props.$progress !== undefined && props.$progress > 0) {
      const angle = (props.$progress / 100) * 360;
      return `conic-gradient(#22c55e 0deg ${angle}deg, #6b7280 ${angle}deg 360deg)`;
    }
    return "transparent";
  }};
  border: ${(props) => {
    if (props.$progress !== undefined && props.$progress > 0) {
      return "none";
    }
    return `2px solid ${props.$isInactive ? "#6b7280" : props.$isLive ? "#22c55e" : "#10b981"}`;
  }};
  padding: ${(props) =>
    props.$progress !== undefined && props.$progress > 0 ? "2px" : "0"};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.625rem;
  font-weight: 600;
  color: ${(props) =>
    props.$isInactive ? "#6b7280" : props.$isLive ? "#22c55e" : "#10b981"};
  animation: ${(props) =>
    props.$isLive ? "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite" : "none"};
  margin: 0 0.5rem;
  flex-shrink: 0;
  position: relative;

  @keyframes pulse {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.7;
    }
  }
`;

const StatusCircleInner = styled.div`
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background-color: #1f2937;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const TeamSection = styled.div`
  display: flex;
  flex-direction: row;
  gap: 0.75rem;
  width: 100%;
  align-items: center;
  justify-content: center;
`;

const TeamRow = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex: 1;
  min-width: 0;
`;

const TeamName = styled.span`
  font-size: 0.875rem;
  font-weight: 500;
  color: #f3f4f6;
  text-align: center;
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: default;
`;

const MatchCard = React.memo<Props>(({ match }) => {
  const isLive = match.status.type === "inprogress";
  const isHalftime = match.liveStatus === "HT";
  const isInactive =
    match.status.type === "notstarted" || match.status.type === "cancelled";

  const displayStatus = useMemo(() => {
    if (match.status.type === "notstarted") {
      return formatMatchDate(match.timestamp);
    }
    if (match.status.type === "inprogress") {
      return isHalftime ? "HALFTIME" : "LIVE";
    }
    if (match.status.type === "finished") {
      return "ENDED";
    }
    if (match.status.type === "cancelled") {
      return "CANCELLED";
    }
    return "";
  }, [match.status.type, match.timestamp, isHalftime]);

  const circleStatus = useMemo(() => {
    if (["cancelled", "notstarted"].includes(match.status.type)) {
      return "";
    }
    return match.liveStatus;
  }, [match.status.type, match.liveStatus]);

  const progress = useMemo(() => {
    if (!isLive || !match.liveStatus || isHalftime) {
      return undefined;
    }
    return calculateProgress(match.liveStatus);
  }, [isLive, match.liveStatus, isHalftime]);

  return (
    <Card role="article">
      <CountryName title={match.country}>{match.country}</CountryName>
      <LeagueName title={match.competition}>{match.competition}</LeagueName>
      <StatusText $statusType={match.status.type} title={displayStatus}>
        {displayStatus}
      </StatusText>

      <ScoreSection>
        <Score>{match.homeScore.current}</Score>
        <ScoreSeparator>-</ScoreSeparator>
        <Score>{match.awayScore.current}</Score>
      </ScoreSection>

      <TeamSection>
        <TeamRow>
          <TeamName title={match.homeTeam.name}>{match.homeTeam.name}</TeamName>
        </TeamRow>
        <StatusCircle
          $isLive={isLive}
          $isInactive={isInactive}
          $progress={progress}
        >
          {progress !== undefined && progress > 0 ? (
            <StatusCircleInner>{circleStatus}</StatusCircleInner>
          ) : (
            circleStatus
          )}
        </StatusCircle>
        <TeamRow>
          <TeamName title={match.awayTeam.name}>{match.awayTeam.name}</TeamName>
        </TeamRow>
      </TeamSection>
    </Card>
  );
});

MatchCard.displayName = "MatchCard";

export default MatchCard;
