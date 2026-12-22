export type Item = {
  id: string;
  title: string;
  content: string;
  public: boolean;
};

export type ItemVisibilityFilter = "all" | "true" | "false";

export type ApiError = {
  error: string;
};
