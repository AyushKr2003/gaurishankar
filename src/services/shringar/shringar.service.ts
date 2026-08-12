import { api } from "@/src/lib/api";
import { ENDPOINTS } from "@/src/constants/endpoints";
import type { ShringarItem } from "@/src/types/shringar.types";

export const shringarService = {
  // Fetch singleton Shringar document from backend (GET /data/shringar)
  async getShringar(): Promise<ShringarItem | null> {
    const res = await api.get(ENDPOINTS.SHRINGAR.GET);
    console.log("GET Shringar API raw response:", res.data);

    const rawLevel1 = res?.data?.data;
    const rawLevel2 = rawLevel1?.data ?? rawLevel1;

    if (Array.isArray(rawLevel2) && rawLevel2.length > 0) {
      return rawLevel2[0] as ShringarItem;
    }
    if (Array.isArray(rawLevel1) && rawLevel1.length > 0) {
      return rawLevel1[0] as ShringarItem;
    }
    if (rawLevel2 && typeof rawLevel2 === "object" && !Array.isArray(rawLevel2)) {
      return rawLevel2 as ShringarItem;
    }
    if (rawLevel1 && typeof rawLevel1 === "object" && !Array.isArray(rawLevel1)) {
      return rawLevel1 as ShringarItem;
    }
    return null;
  },

  // Upload or update singleton Shringar image (POST /data/shringar)
  async uploadShringar(file: File): Promise<ShringarItem | null> {
    const formData = new FormData();
    formData.append("file", file);

    const res = await api.post(ENDPOINTS.SHRINGAR.UPLOAD, formData);
    console.log("POST Upload Shringar API response:", res.data);

    const rawLevel1 = res?.data?.data;
    const rawLevel2 = rawLevel1?.data ?? rawLevel1;

    if (Array.isArray(rawLevel2) && rawLevel2.length > 0) {
      return rawLevel2[0] as ShringarItem;
    }
    if (Array.isArray(rawLevel1) && rawLevel1.length > 0) {
      return rawLevel1[0] as ShringarItem;
    }
    if (rawLevel2 && typeof rawLevel2 === "object" && !Array.isArray(rawLevel2)) {
      return rawLevel2 as ShringarItem;
    }
    if (rawLevel1 && typeof rawLevel1 === "object" && !Array.isArray(rawLevel1)) {
      return rawLevel1 as ShringarItem;
    }
    return null;
  },
};
