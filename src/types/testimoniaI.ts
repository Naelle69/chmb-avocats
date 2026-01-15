export type TestimonialStatus = "pending" | "approved" | "rejected";
export type TestimonialAuthorType = "individual" | "company";

export type TestimonialListItem = {
  id: number;
  nickname: string | null;
  authorType: TestimonialAuthorType;
  companyName: string | null;
  rating: number;
  message: string;
  status?: TestimonialStatus;
  createdAt?: string; // ISO (si ton API l’expose)
};

export type TestimonialCreatePayload = {
  firstName: string;
  lastName: string;
  nickname: string;
  authorType: TestimonialAuthorType;
  companyName: string | null;
  rating: number;
  message: string;
};
