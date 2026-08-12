export type ShringarItem = {
  _id?: string;
  admin?: string;
  folder?: string;
  url_path?: string;
  publicId?: string;
  contentType?: string;
  mimeType?: string;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown;
};

export type ShringarApiResponse = {
  statusCode: number;
  success: boolean;
  message: string;
  data?: {
    data?: ShringarItem;
  } | ShringarItem;
};
