import styled from "styled-components";

export const Card = styled.div`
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

export const CountryName = styled.div`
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

export const LeagueName = styled.div`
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

export const StatusText = styled.div<{ $statusType?: string }>`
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

export const ScoreSection = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  margin-bottom: 1.5rem;
`;

export const Score = styled.span`
  font-size: 2rem;
  font-weight: 400;
  color: white;
`;

export const ScoreSeparator = styled.span`
  font-size: 2rem;
  font-weight: 400;
  color: white;
`;

export const StatusCircle = styled.div<{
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

export const StatusCircleInner = styled.div`
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background-color: #1f2937;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const TeamSection = styled.div`
  display: flex;
  flex-direction: row;
  gap: 0.75rem;
  width: 100%;
  align-items: center;
  justify-content: center;
`;

export const TeamRow = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex: 1;
  min-width: 0;
`;

export const TeamName = styled.span`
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
