
export enum AppStage {
  START = 'START',
  QUESTIONS = 'QUESTIONS',
  ENVELOPE = 'ENVELOPE',
  REVEAL = 'REVEAL',
  AFFIRMATION = 'AFFIRMATION'
}

export interface UserAnswers {
  gender: string;
  hair: string;
  preference: string;
}

export interface Quote {
  text: string;
  author: string;
}

export type Mood = 'Lelah' | 'Senang' | 'Insecure' | 'Semangat';
