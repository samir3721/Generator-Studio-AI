export enum AspectRatio {
  SQUARE = '1:1',
  LANDSCAPE_4_3 = '4:3',
  PORTRAIT_3_4 = '3:4',
  PORTRAIT = '9:16',
  LANDSCAPE = '16:9',
}

export const videoLoadingMessages = [
  "Dreaming up your scene...",
  "Hiring digital actors...",
  "Setting up the virtual lights...",
  "Rendering pixels...",
  "Almost there..."
];

declare global {
  interface Window {
    aistudio?: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}