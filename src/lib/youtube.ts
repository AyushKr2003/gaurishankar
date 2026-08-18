import "server-only";

import type { YouTubeDarshanVideo } from "@/src/types/youtube";

// ---------------------------------------------------------------------------
// YouTube Live API — disabled until the temple's YouTube channel goes live.
// Re-enable this whole block (and getLiveDarshanVideo below) once
// YOUTUBE_API_KEY is configured and the channel is broadcasting.
// ---------------------------------------------------------------------------
//
// export const YOUTUBE_CHANNEL_ID = "UCZs1PLT72cluEQi1HXypAdA";
// const YOUTUBE_SEARCH_URL = "https://www.googleapis.com/youtube/v3/search";
// const YOUTUBE_CACHE_SECONDS = 300;
//
// type YouTubeSearchItem = {
//   id?: {
//     videoId?: string;
//   };
//   snippet?: {
//     title?: string;
//     thumbnails?: {
//       maxres?: { url?: string };
//       high?: { url?: string };
//       medium?: { url?: string };
//       default?: { url?: string };
//     };
//   };
// };
//
// type YouTubeSearchResponse = {
//   items?: YouTubeSearchItem[];
// };
//
// function buildSearchUrl(params: Record<string, string>) {
//   const apiKey = process.env.YOUTUBE_API_KEY;
//
//   if (!apiKey) {
//     throw new Error("Missing YOUTUBE_API_KEY");
//   }
//
//   const url = new URL(YOUTUBE_SEARCH_URL);
//
//   Object.entries({
//     part: "snippet",
//     channelId: YOUTUBE_CHANNEL_ID,
//     maxResults: "1",
//     type: "video",
//     key: apiKey,
//     ...params,
//   }).forEach(([key, value]) => {
//     url.searchParams.set(key, value);
//   });
//
//   return url;
// }
//
// function getThumbnail(item: YouTubeSearchItem) {
//   const thumbnails = item.snippet?.thumbnails;
//
//   return (
//     thumbnails?.maxres?.url ??
//     thumbnails?.high?.url ??
//     thumbnails?.medium?.url ??
//     thumbnails?.default?.url ??
//     ""
//   );
// }
//
// function toDarshanVideo(
//   item: YouTubeSearchItem | undefined,
//   isLive: boolean,
// ): YouTubeDarshanVideo | null {
//   const videoId = item?.id?.videoId;
//
//   if (!videoId) {
//     return null;
//   }
//
//   return {
//     isLive,
//     source: "youtube",
//     videoId,
//     embedUrl: `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`,
//     title: item.snippet?.title ?? "Live Darshan",
//     thumbnail: getThumbnail(item),
//   };
// }
//
// async function searchYouTube(params: Record<string, string>) {
//   const response = await fetch(buildSearchUrl(params), {
//     next: { revalidate: YOUTUBE_CACHE_SECONDS },
//   });
//
//   if (!response.ok) {
//     throw new Error(`YouTube API request failed with ${response.status}`);
//   }
//
//   return (await response.json()) as YouTubeSearchResponse;
// }
//
// export async function getLiveDarshanVideo(): Promise<YouTubeDarshanVideo | null> {
//   try {
//     const liveResponse = await searchYouTube({ eventType: "live" });
//     const liveVideo = toDarshanVideo(liveResponse.items?.[0], true);
//
//     if (liveVideo) {
//       return liveVideo;
//     }
//
//     const latestResponse = await searchYouTube({ order: "date" });
//
//     return toDarshanVideo(latestResponse.items?.[0], false);
//   } catch (error) {
//     console.error("Unable to fetch YouTube Live Darshan video", error);
//     return null;
//   }
// }

// Local fallback video, used until the temple's YouTube live channel is set up.
const LOCAL_DARSHAN_VIDEO: YouTubeDarshanVideo = {
  isLive: false,
  source: "local",
  videoId: "local-gauri-video",
  embedUrl: "",
  videoSrc: "/video/gauri-video.mp4",
  title: "Live Darshan",
  thumbnail: "",
};

export async function getLiveDarshanVideo(): Promise<YouTubeDarshanVideo | null> {
  return LOCAL_DARSHAN_VIDEO;
}
