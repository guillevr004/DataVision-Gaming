import { apiRequest, request } from "./api";
export type Row = Record<string, unknown>;
type Stats = { rows: number; missing_values: number; duplicate_rows: number };
export type Info = Stats & { columns: number; column_names: string[]; preview: Row[] };
export type Clean = { before: Stats; after: Stats; rows_removed: number; preview: Row[] };
export type Dataset = { id: number; filename: string; total_rows: number; created_at: string };
export const defaults = { remove_missing: true, remove_duplicates: true, validate_types: true };
function post<T>(action: string, file: File, opts?: typeof defaults) {
  const body = new FormData();
  body.append("file", file);
  const query = new URLSearchParams();
  if (opts) for (const [k, v] of Object.entries(opts)) query.set(k, String(v));
  return apiRequest<{ data: T }>("/datasets/" + action + "?" + query, { method: "POST", body });
}
export const uploadDataset = (file: File) => post<Info>("upload", file);
export const cleanDataset = (file: File, opts: typeof defaults) => post<Clean>("clean", file, opts);
export const saveDataset = (file: File, opts: typeof defaults) =>
  post<{ dataset_id: number; total_rows: number }>("save", file, opts);
export const getDatasets = () => apiRequest<{ datasets: Dataset[] }>("/datasets/");
export async function sample() {
  const res = await request("/datasets/sample");
  return new File([await res.blob()], "vgsales.csv", { type: "text/csv" });
}
