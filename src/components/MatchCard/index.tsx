import React, { useMemo } from "react";
import type { Match } from "../../types/match";
import { formatMatchDate } from "../../utils/dateUtils";
import { calculateProgress } from "../../utils/matchUtils";
import {
  Card,
  CountryName,
  LeagueName,
  StatusText,
  ScoreSection,
  Score,
  ScoreSeparator,
  StatusCircle,
  StatusCircleInner,
  TeamSection,
  TeamRow,
  TeamName,
} from "./MatchCard.styles";

interface Props {
  match: Match;
}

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
