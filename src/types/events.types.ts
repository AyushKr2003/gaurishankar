export type TempleEventRecord = {
  _id: string;
  title: string;
  dateLabel: string;
  eventDate: string | null;
  description: string;
  imageUrl: string;
  link: string;
  tithi: string;
  sunrise: string;
  sunset: string;
  nakshatra: string;
  yoga: string;
  isPublished: boolean;
  createdAt?: string;
  updatedAt?: string;
};

// Values the admin form sends. eventDate is "YYYY-MM-DD" or "" for no date.
export type TempleEventInput = {
  title: string;
  dateLabel: string;
  eventDate: string;
  description: string;
  link: string;
  tithi: string;
  sunrise: string;
  sunset: string;
  nakshatra: string;
  yoga: string;
  isPublished: boolean;
};
