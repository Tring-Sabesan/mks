export interface Content {
  id: string;
  createdAt: Date;
  updatedAt?: Date;
}

export type ContentStatus = "active" | "inactive" | "pending";

export interface ContentListResponse {
  items: Content[];
  total: number;
  page: number;
}
