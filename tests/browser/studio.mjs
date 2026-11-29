import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chromium, expect } from "@playwright/test";
import { FBXExporter } from "../../studio/node_modules/@comfyorg/fbx-exporter-three/dist/index.js";
import { BoxGeometry, Mesh, MeshStandardMaterial, Scene } from "../../studio/node_modules/three/build/three.module.js";

const browser = await chromium.launch({
  channel: process.env.TEST_BROWSER || "chrome",
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
});

try {
  const page = await browser.newPage({ viewport: { width: 1600, height: 960 } });
  page.setDefaultTimeout(15_000);
  await page.route(/^https:\/\/(fonts\.googleapis\.com|fonts\.gstatic\.com)\//, (route) => route.abort());
  const url = process.env.TEST_URL || "http://localhost:3100/en/studio";
  const openStudio = () => page.goto(url, { waitUntil: "domcontentloaded" });
  await openStudio();
  await expect(page).toHaveTitle("PetSquare 3D Studio");
  await expect(page.getByRole("heading", { name: "Bring your model to life" })).toBeVisible();

  await page.getByRole("button", { name: /Create from HTML/ }).click();
  const htmlDialog = page.getByRole("dialog", { name: "HTML to 3D" });
  await expect(htmlDialog.frameLocator('iframe[title="HTML preview"]').getByText("Hello World")).toBeVisible();
  await htmlDialog.getByRole("button", { name: "Create 3D scene" }).click();
  await expect(htmlDialog).toBeHidden();
  await expect(page.locator("#animator-viewport canvas")).toBeVisible();

  await openStudio();
  await page.getByRole("button", { name: /Try the sample rig/ }).click();
  await expect(page.locator("#animator-viewport canvas")).toBeVisible();
  await page.getByRole("button", { name: "Animations", exact: true }).click();
  await page.getByRole("button", { name: /^Clips/ }).click();
  await page.getByPlaceholder("Animation name").fill("Studio test clip");
  await page.getByRole("button", { name: "Create", exact: true }).click();
  await page.getByRole("button", { name: "Collapse Hips branch" }).click();
  await expect(page.getByRole("button", { name: "Spine", exact: true })).toBeHidden();
  await page.getByRole("button", { name: "Expand Hips branch" }).click();
  await expect(page.getByRole("button", { name: "Spine", exact: true })).toBeVisible();
  await page.getByRole("button", { name: /^Hips$/ }).click();
  const snap = page.getByRole("button", { name: "Snap transforms" });
  await snap.click();
  await expect(snap).toHaveAttribute("aria-pressed", "true");
  await page.getByTitle(/^Lighting:/).click();
  await page.getByRole("menuitem", { name: "Sunset" }).click();
  await page.getByTitle(/^Lighting:/).click();
  await expect(page.getByRole("slider", { name: /ambient/i })).toHaveValue("1");
  await expect(page.getByRole("slider", { name: /directional/i })).toBeVisible();
  await expect(page.getByRole("slider", { name: /environment/i })).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: /^Hips$/ }).click();

  await page.keyboard.press("k");
  await page.getByRole("button", { name: "Play", exact: true }).click();
  await expect(page.getByRole("button", { name: "Pause", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Pause", exact: true }).click();
  await page.getByRole("button", { name: "Stop", exact: true }).click();

  await page.getByRole("button", { name: "Export model", exact: true }).click();
  const exportDialog = page.getByRole("dialog", { name: "Export model" });
  await exportDialog.getByLabel("File name").fill("studio-smoke");
  const downloadEvent = page.waitForEvent("download");
  await exportDialog.getByRole("button", { name: "Export GLB" }).click();
  const download = await downloadEvent;
  assert.equal(download.suggestedFilename(), "studio-smoke.glb");
  const file = await readFile(await download.path());
  assert.equal(file.toString("ascii", 0, 4), "glTF");
  const gltf = JSON.parse(file.toString("utf8", 20, 20 + file.readUInt32LE(12)));
  assert.ok(gltf.animations?.length > 0, "GLB should contain the recorded animation");

  await openStudio();
  await page.locator('main input[type="file"]').setInputFiles({
    name: "studio-smoke.glb",
    mimeType: "model/gltf-binary",
    buffer: file,
  });
  await expect(page.locator("#animator-viewport canvas")).toBeVisible();
  await page.getByRole("button", { name: "Animations", exact: true }).click();
  const importedClip = page.getByRole("button", { name: /^Play .+/ }).first();
  await importedClip.hover();
  await expect(importedClip.locator("canvas")).toBeVisible();
  await importedClip.click();
  await expect(page.getByRole("button", { name: "Pause", exact: true })).toBeVisible();

  await page.setViewportSize({ width: 390, height: 844 });
  const panels = page.getByRole("group", { name: "Workspace panel" });
  await panels.getByRole("button", { name: "Hierarchy" }).click();
  await expect(panels.getByRole("button", { name: "Hierarchy" })).toHaveAttribute("aria-pressed", "true");
  await panels.getByRole("button", { name: "Scene", exact: true }).click();
  await expect(page.locator("#animator-viewport canvas")).toBeVisible();

  await openStudio();
  const positions = Buffer.alloc(36);
  positions.writeFloatLE(1, 12);
  positions.writeFloatLE(1, 28);
  const gltfWithCompanion = {
    asset: { version: "2.0" },
    scene: 0,
    scenes: [{ nodes: [0] }],
    nodes: [{ mesh: 0 }],
    meshes: [{ primitives: [{ attributes: { POSITION: 0 } }] }],
    accessors: [{ bufferView: 0, componentType: 5126, count: 3, type: "VEC3", min: [0, 0, 0], max: [1, 1, 0] }],
    bufferViews: [{ buffer: 0, byteLength: 36 }],
    buffers: [{ uri: "mesh.bin", byteLength: 36 }],
  };
  await page.locator('main input[type="file"]').setInputFiles([
    { name: "mesh.gltf", mimeType: "model/gltf+json", buffer: Buffer.from(JSON.stringify(gltfWithCompanion)) },
    { name: "mesh.bin", mimeType: "application/octet-stream", buffer: positions },
  ]);
  await expect(page.locator("#animator-viewport canvas")).toBeVisible();

  await openStudio();
  const dropped = await page.evaluateHandle(() => {
    const transfer = new DataTransfer();
    transfer.items.add(new File(["o Triangle\nv 0 0 0\nv 1 0 0\nv 0 1 0\nf 1 2 3\n"], "triangle.obj"));
    return transfer;
  });
  await page.getByRole("button", { name: "Browse files" }).dispatchEvent("drop", { dataTransfer: dropped });
  await dropped.dispose();
  await expect(page.locator("#animator-viewport canvas")).toBeVisible();

  await openStudio();
  const scene = new Scene();
  scene.add(new Mesh(new BoxGeometry(1, 1, 1), new MeshStandardMaterial()));
  const fbx = await new FBXExporter().parseAsync(scene, { preset: "threejs", embedTextures: false });
  await page.locator('main input[type="file"]').setInputFiles({
    name: "cube.fbx",
    mimeType: "application/octet-stream",
    buffer: Buffer.from(fbx),
  });
  await expect(page.locator("#animator-viewport canvas")).toBeVisible();

  const source = await page.request.get(new URL("/studio-assets/studio-source.zip", url).href);
  assert.equal(source.status(), 200);
  assert.equal((await source.body()).toString("ascii", 0, 2), "PK");
  console.log("Studio browser smoke passed");
} finally {
  await browser.close();
}
