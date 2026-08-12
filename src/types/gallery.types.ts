export type GalleryImage = {
  _id?: string;
  id?: string;
  title?: string;
  url_path?: string;
  imageUrl?: string;
  url?: string;
  category?: string;
  createdAt?: string;
  [key: string]: unknown;
};

export type PaginationInfo = {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
};

export type GalleryData = {
  images: GalleryImage[];
  pagination: PaginationInfo;
};

export type GalleryApiResponse = {
  statusCode: number;
  success: boolean;
  message: string;
  data: GalleryData;
};
