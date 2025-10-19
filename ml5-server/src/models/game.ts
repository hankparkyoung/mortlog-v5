export type ActiveTraits = Record<string, number>;

export interface Game {
  id: number;
  placement: number;
  notes: string;
  unitIds: number[];
  activeTraits: ActiveTraits;
};