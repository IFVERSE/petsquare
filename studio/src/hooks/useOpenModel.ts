import { useCallback, useRef, type ChangeEvent } from "react";
import { isStudioFile, isTauri, openAnyFileNative, type OpenedFile } from "@/lib/tauri";
import { loadModelFromBuffer, loadModelFromFile, ModelLoadError } from "@/lib/model-loader";
import { loadModelIntoApp } from "@/lib/app-actions";
import { buildSampleRig } from "@/lib/sample-rig";
import { openRcanimFromFile, openRcanimFromNative, RcanimError, saveRcanimProject } from "@/lib/rcanim";
import { yieldToMain } from "@/lib/yield-main";
import { useModelStore } from "@/store/modelStore";

function isRcanimFile(name: string): boolean {
  return name.toLowerCase().endsWith(".rcanim");
}

export function useOpenModel() {
  const inputRef = useRef<HTMLInputElement>(null);
  const isLoading = useModelStore((s) => s.isLoading);
  const error = useModelStore((s) => s.loadError);
  const setLoading = useModelStore((s) => s.setLoading);
  const setLoadError = useModelStore((s) => s.setLoadError);

  const loadFile = useCallback(
    async (file: File, companions?: readonly File[]) => {
      setLoadError(null);
      setLoading(true, `Loading ${file.name}…`);
      await yieldToMain();
      try {
        const data = await loadModelFromFile(file, companions);
        loadModelIntoApp(data);
      } catch (err) {
        setLoadError(err instanceof ModelLoadError ? err.message : "Failed to load the model.");
        setLoading(false);
      }
    },
    [setLoadError, setLoading]
  );

  const loadBuffer = useCallback(
    async (buffer: ArrayBuffer, name: string, companions?: readonly File[]) => {
      setLoadError(null);
      setLoading(true, `Loading ${name}…`);
      await yieldToMain();
      try {
        const data = await loadModelFromBuffer(buffer, name, { companions });
        loadModelIntoApp(data);
      } catch (err) {
        setLoadError(err instanceof ModelLoadError ? err.message : "Failed to load the model.");
        setLoading(false);
      }
    },
    [setLoadError, setLoading]
  );

  const loadProjectFile = useCallback(
    async (file: File) => {
      setLoadError(null);
      setLoading(true, `Opening ${file.name}…`);
      await yieldToMain();
      try {
        await openRcanimFromFile(file);
      } catch (err) {
        setLoadError(err instanceof RcanimError ? err.message : "Failed to open project.");
        setLoading(false);
      }
    },
    [setLoadError, setLoading]
  );

  const loadSampleRig = useCallback(async () => {
    setLoadError(null);
    setLoading(true, "Building demo model…");
    await yieldToMain();
    try {
      const data = buildSampleRig();
      await yieldToMain();
      loadModelIntoApp(data);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "Failed to build demo model.");
      setLoading(false);
    }
  }, [setLoadError, setLoading]);

  const openFromNative = useCallback(
    async (opened: OpenedFile) => {
      setLoadError(null);
      setLoading(true, `Opening ${opened.name}…`);
      await yieldToMain();
      try {
        if (isRcanimFile(opened.name)) {
          await openRcanimFromNative(opened);
        } else {
          await loadBuffer(opened.data, opened.name, opened.companions);
        }
      } catch (err) {
        if (err instanceof RcanimError) {
          setLoadError(err.message);
        } else if (err instanceof ModelLoadError) {
          setLoadError(err.message);
        } else {
          setLoadError("Failed to open file.");
        }
        setLoading(false);
      }
    },
    [loadBuffer, setLoadError, setLoading]
  );

  const openLocalFiles = useCallback(
    (files: readonly File[]) => {
      const file = files.find((entry) => isStudioFile(entry.name));
      if (!file) {
        setLoadError("Select a GLB, GLTF, FBX, OBJ, or Studio project.");
        return;
      }
      if (isRcanimFile(file.name)) void loadProjectFile(file);
      else void loadFile(file, files.filter((entry) => entry !== file));
    },
    [loadFile, loadProjectFile, setLoadError]
  );

  const openFile = useCallback(async () => {
    if (isLoading) return;
    if (isTauri()) {
      try {
        const opened = await openAnyFileNative();
        if (opened) await openFromNative(opened);
      } catch (error) {
        setLoadError(error instanceof Error ? error.message : "Could not open the selected files.");
      }
      return;
    }
    inputRef.current?.click();
  }, [isLoading, openFromNative, setLoadError]);

  const saveProject = useCallback(async () => {
    if (isLoading) return;
    setLoadError(null);
    setLoading(true, "Saving project…");
    await yieldToMain();
    try {
      await saveRcanimProject();
    } catch (err) {
      setLoadError(err instanceof RcanimError ? err.message : "Failed to save project.");
    } finally {
      setLoading(false);
    }
  }, [isLoading, setLoadError, setLoading]);

  const handleInputChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(e.target.files ?? []);
      e.target.value = "";
      if (files.length > 0) openLocalFiles(files);
    },
    [openLocalFiles]
  );

  return {
    openFile,
    openLocalFiles,
    saveProject,
    loadFile,
    loadBuffer,
    loadSampleRig,
    isLoading,
    error,
    inputRef,
    handleInputChange,
  };
}
