import { apiRequest } from "./api";

export function analyzeDataset(file: File) {
  const formData = new FormData();
  formData.append("file", file);

  return apiRequest("/analytics/summary", {
    method: "POST",
    body: formData,
  });
}

export const emptyFilters = { platform: "", genre: "", year: "" };
export type Series = Record<string, number>;
export type Analytics = {
  options: Record<keyof typeof emptyFilters, string[]>;
  summary: {
    total_records: number;
    total_games: number;
    total_platforms: number;
    total_genres: number;
    total_publishers: number;
    global_sales: number;
  };
  regional_sales: Series;
  sales_by_genre: Series;
  sales_by_platform: Series;
  sales_by_year: Series;
  top_games: Series;
  top_publishers: Series;
};
export function getDatasetAnalytics(id: number, filters: typeof emptyFilters, signal: AbortSignal) {
  const params = new URLSearchParams(Object.entries(filters).filter(([, v]) => v));
  return apiRequest<{ data: Analytics }>("/analytics/summary/" + id + "?" + params, { signal });
}
