import { createContext, useContext, useState, useEffect, useRef, type ReactNode } from "react";
import {
  getDatasets,
  defaults,
  cleanDataset,
  saveDataset,
  uploadDataset,
  sample,
  type Info,
  type Dataset,
  type Clean,
} from "../services/datasetService";
import { emptyFilters, getDatasetAnalytics, type Analytics } from "../services/analyticsService";
const message = (err: unknown) =>
  err instanceof Error ? err.message : "No se pudo completar la operación";
function useWorkspaceState() {
  const [file, setFile] = useState<File | null>(null);
  const [dataset, setDataset] = useState<Info | null>(null);
  const [options, setOptions] = useState(defaults);
  const [clean, setClean] = useState<Clean>();
  const [saved, setSaved] = useState<number>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");
  const lock = useRef(false);
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [id, setId] = useState<number>();
  const [filters, setFilters] = useState(emptyFilters);
  const [data, setData] = useState<Analytics>();
  const [listError, setListError] = useState("");
  const [queryError, setQueryError] = useState("");
  const [refresh, setRefresh] = useState(0);
  const [listing, setListing] = useState(true);
  function select(value: number) {
    setId(value);
    setFilters(emptyFilters);
  }
  useEffect(() => {
    let active = true;
    setListing(true);
    setListError("");
    getDatasets()
      .then(({ datasets: list }) => {
        if (!active) return;
        setDatasets(list);
        setId((prev) => list.find((x) => x.id === prev)?.id ?? list[0]?.id);
      })
      .catch((e) => {
        if (active) setListError(message(e));
      })
      .finally(() => {
        if (active) setListing(false);
      });
    return () => {
      active = false;
    };
  }, [refresh]);
  useEffect(() => {
    const controller = new AbortController();
    setData(undefined);
    setQueryError("");
    if (id)
      getDatasetAnalytics(id, filters, controller.signal)
        .then((res) => {
          if (!controller.signal.aborted) setData(res.data);
        })
        .catch((e) => {
          if (!controller.signal.aborted) setQueryError(message(e));
        });
    return () => controller.abort();
  }, [id, filters, refresh]);
  async function run(label: string, action: () => Promise<void>) {
    if (lock.current) return;
    lock.current = true;
    setBusy(label);
    setError("");
    try {
      await action();
    } catch (e) {
      setError(message(e));
    } finally {
      lock.current = false;
      setBusy("");
    }
  }
  function removeFile() {
    setFile(null);
    setDataset(null);
    setClean(undefined);
    setSaved(undefined);
    setOptions(defaults);
    setError("");
  }
  function handleFile(input?: File) {
    return run("Importando", async () => {
      const selected = input ?? (await sample());
      if (!selected.name.toLowerCase().endsWith(".csv") || selected.size > 50 * 1024 * 1024)
        throw new Error("Selecciona un CSV de hasta 50 MB.");
      const result = await uploadDataset(selected);
      removeFile();
      setFile(selected);
      setDataset(result.data);
    });
  }
  function toggle(key: keyof typeof defaults) {
    setOptions({ ...options, [key]: !options[key] });
    setClean(undefined);
    setError("");
  }
  function process() {
    return run("Procesando", async () => {
      if (file) setClean((await cleanDataset(file, options)).data);
    });
  }
  function save() {
    return run("Guardando", async () => {
      if (!file || !clean?.after.rows || saved) return;
      const result = await saveDataset(file, options);
      setSaved(result.data.dataset_id);
      select(result.data.dataset_id);
      setRefresh((n) => n + 1);
    });
  }
  return {
    file,
    dataset,
    options,
    clean,
    saved,
    error,
    busy,
    handleFile,
    removeFile,
    toggle,
    process,
    save,
    datasets,
    id,
    select,
    filters,
    setFilters,
    data,
    listing,
    problem: listError || queryError,
    retry: () => setRefresh((n) => n + 1),
  };
}
const Context = createContext<ReturnType<typeof useWorkspaceState> | null>(null);
export function Workspace({ children }: { children: ReactNode }) {
  const state = useWorkspaceState();
  return <Context.Provider value={state}>{children}</Context.Provider>;
}
export function useWorkspace() {
  return useContext(Context)!;
}
