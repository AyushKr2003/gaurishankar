import { getLiveDarshanVideo } from "@/src/lib/youtube";

import { LiveDarshanClient } from "./LiveDarshanClient";

export async function LiveDarshan() {
  const video = await getLiveDarshanVideo();

  return <LiveDarshanClient video={video} />;
}
