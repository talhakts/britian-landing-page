export interface CreditItem {
  sceneNo: number;
  timecode: string;
  /** Later moments when the same photograph comes back. */
  alsoAt?: string[];
  location: string;
  photoTitle: string;
  photographer: string;
  sourceName?: string;
  sourceUrl: string;
  license?: string;
  licenseUrl?: string;
}

export interface VideoCreditsData {
  videoTitle: string;
  youtubeUrl: string;
  changesNote: string;
  credits: CreditItem[];
}
