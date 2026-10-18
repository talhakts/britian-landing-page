export interface CreditItem {
  sceneNo: number;
  timecode: string;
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
