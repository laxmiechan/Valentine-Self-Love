
export enum AppStage {
  QUESTION = 'QUESTION',
  ENVELOPE = 'ENVELOPE',
  REVEAL = 'REVEAL',
  AFFIRMATION = 'AFFIRMATION'
}

export interface Quote {
  text: string;
  author: string;
}

export type Mood = 'Lelah' | 'Senang' | 'Insecure' | 'Semangat';
