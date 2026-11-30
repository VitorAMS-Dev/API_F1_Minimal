export interface Team {
  id: number;
  name: string;
  fullName: string;
  base: string;
  principal: string;
  championshipsWon: number;
}

export interface Driver {
  id: number;
  name: string;
  nationality: string;
  number: number;
  teamId: number;
  podiums: number;
  wins: number;
}

// Driver "enriquecido" com o nome da equipe, usado nas respostas
export interface DriverResponse extends Driver {
  teamName: string;
}
