import { api } from "@/src/lib/api";
import { ENDPOINTS } from "@/src/constants/endpoints";
import type { GalleryData, GalleryImage } from "@/src/types/gallery.types";

export const galleryService = {
  // Returns full gallery data payload (images + pagination)
  async getGalleryData(params?: {
    page?: number;
    limit?: number;
    category?: string;
    search?: string;
  }): Promise<GalleryData | null> {
    const res = await api.get(ENDPOINTS.GALLERY.GET_ALL, { params });
    console.log("GET Gallery API raw response:", res.data);

    const rawData = res?.data?.data;
    if (Array.isArray(rawData)) {
      return {
        images: rawData,
        pagination: {
          page: 1,
          limit: 20,
          totalItems: rawData.length,
          totalPages: 1,
          hasNextPage: false,
          hasPrevPage: false,
        },
      };
    }

    return res?.data?.data ?? null;
  },

  // Convenience helper returning just the images array
  async getGalleryImages(params?: {
    page?: number;
    limit?: number;
    category?: string;
    search?: string;
  }): Promise<GalleryImage[]> {
    const res = await api.get(ENDPOINTS.GALLERY.GET_ALL, { params });
    console.log("GET Gallery Images API raw response:", res.data);

    const rawData = res?.data?.data;
    if (Array.isArray(rawData)) return rawData;
    if (Array.isArray(rawData?.images)) return rawData.images;
    if (Array.isArray(res?.data?.images)) return res.data.images;
    if (Array.isArray(res?.data)) return res.data;
    return [];
  },

  // Upload new gallery image
  async uploadGalleryImage(payload: FormData | Record<string, unknown>) {
    const res = await api.post(ENDPOINTS.GALLERY.UPLOAD, payload);
    console.log("POST Upload Gallery API response:", res.data);
    return res.data;
  },

  // Delete gallery image by ID
  async deleteGalleryImage(id: string) {
    const res = await api.delete(ENDPOINTS.GALLERY.DELETE(id));
    console.log("DELETE Gallery API response:", res.data);
    return res.data;
  },
};
