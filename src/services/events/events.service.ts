import { api } from "@/src/lib/api";
import { ENDPOINTS } from "@/src/constants/endpoints";
import type { TempleEventInput, TempleEventRecord } from "@/src/types/events.types";

const toFormData = (input: Partial<TempleEventInput>, image?: File | null) => {
  const formData = new FormData();

  Object.entries(input).forEach(([key, value]) => {
    if (value !== undefined) formData.append(key, String(value));
  });

  // Backend expects the image under "file" (multer upload.single("file"))
  if (image) formData.append("file", image);

  return formData;
};

const asList = (payload: unknown): TempleEventRecord[] =>
  Array.isArray(payload) ? (payload as TempleEventRecord[]) : [];

export const eventsService = {
  // Published, upcoming events for the website
  async getPublishedEvents(): Promise<TempleEventRecord[]> {
    const res = await api.get(ENDPOINTS.EVENTS.GET_PUBLISHED);
    return asList(res?.data?.data);
  },

  // Every event, including drafts and past ones (admin only)
  async getAllEvents(): Promise<TempleEventRecord[]> {
    const res = await api.get(ENDPOINTS.EVENTS.GET_ALL);
    return asList(res?.data?.data);
  },

  async createEvent(input: TempleEventInput, image?: File | null): Promise<TempleEventRecord> {
    const res = await api.post(ENDPOINTS.EVENTS.CREATE, toFormData(input, image));
    return res.data.data;
  },

  async updateEvent(
    id: string,
    input: Partial<TempleEventInput>,
    image?: File | null,
  ): Promise<TempleEventRecord> {
    const res = await api.patch(ENDPOINTS.EVENTS.UPDATE(id), toFormData(input, image));
    return res.data.data;
  },

  async deleteEvent(id: string): Promise<void> {
    await api.delete(ENDPOINTS.EVENTS.DELETE(id));
  },
};
