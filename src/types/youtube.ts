export type YouTubeDarshanVideo = {
  isLive: boolean;
  source: "youtube" | "local";
  videoId: string;
  embedUrl: string;
  videoSrc?: string;
  title: string;
  thumbnail: string;
};
