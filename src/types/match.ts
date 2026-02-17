export interface Match {
  id: string;
  name: string;
  competition: string;
  country: string;
  timestamp: number;
  status: {
    type: "inprogress" | "finished" | "notstarted" | "cancelled";
  };
  homeTeam: {
    id: number;
    name: string;
  };
  awayTeam: {
    id: number;
    name: string;
  };
  homeScore: {
    current: number;
  };
  awayScore: {
    current: number;
  };
  liveStatus: string;
}
