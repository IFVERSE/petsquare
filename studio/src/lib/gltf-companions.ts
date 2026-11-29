const MIME_TYPES: Record<string, string> = {
  bin: "application/octet-stream",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  avif: "image/avif",
  ktx2: "image/ktx2",
};

function asDataUrl(file: File): Promise<string> {
  const type = MIME_TYPES[file.name.split(".").pop()?.toLowerCase() ?? ""] ?? "application/octet-stream";
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error ?? new Error("Could not read " + file.name));
    reader.readAsDataURL(file.slice(0, file.size, type));
  });
}

/** Inline local companions so a saved project can reopen on its own. */
export async function inlineGltfCompanions(buffer: ArrayBuffer, files: readonly File[]): Promise<ArrayBuffer> {
  type Resource = { uri?: string };
  const model = JSON.parse(new TextDecoder().decode(buffer)) as { buffers?: Resource[]; images?: Resource[] };
  const resources = [...(model.buffers ?? []), ...(model.images ?? [])];
  const local = resources.filter((resource) => resource.uri && !resource.uri.startsWith("data:"));
  if (local.length === 0) return buffer;

  const cached = new Map<File, Promise<string>>();
  await Promise.all(local.map(async (resource) => {
    const uri = resource.uri!;
    const path = decodeURIComponent(uri).replace(/^\.\//, "");
    const exact = files.filter((file) => (file.webkitRelativePath || file.name) === path);
    const matches = exact.length > 0 ? exact : files.filter((file) => file.name === path.split("/").at(-1));
    if (matches.length !== 1) {
      throw new Error("Select a single copy of " + uri + " alongside the GLTF file.");
    }
    const file = matches[0];
    if (!cached.has(file)) cached.set(file, asDataUrl(file));
    resource.uri = await cached.get(file)!;
  }));
  return new TextEncoder().encode(JSON.stringify(model)).buffer;
}
