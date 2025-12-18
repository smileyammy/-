
export interface Sticker {
  id: string;
  name: string;
  imageUrl: string;
  description: string;
}

export enum GachaState {
  IDLE = 'IDLE',
  SPINNING = 'SPINNING',
  REVEALING = 'REVEALING',
  FINISHED = 'FINISHED'
}
