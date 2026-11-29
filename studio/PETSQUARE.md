# PetSquare 3D Studio

The studio is based on Roboticela Animator at commit `ec8e6f9e7763a31a6e45fd4dd84714b341328fc9`. The studio source and modifications are available under AGPL-3.0. See [LICENSE](./LICENSE) and the [upstream README](./README.md) for the original attribution and documentation.

## Browser

From the PetSquare project root, run `npm ci`, then `npm run studio:install` and `npm run dev`. Open **3D Studio** from the navigation. `npm run build` builds the editor and packages its source before building PetSquare. Vercel uses the install command in `vercel.json`.

Open the sample rig to explore the viewport, bone tree, animation library, and timeline. Use **Open** for GLB, GLTF, FBX, and OBJ or drop a model on the import card. Select any external GLTF buffers and textures alongside the GLTF. Use **Export** for GLB. The HTML-to-3D preview and imported planes render HTML and CSS. The JavaScript field is available for generated code.

## Desktop

Run `npm run studio:desktop` from the project root. Windows builds require Rust with the MSVC target, Visual Studio's **Desktop development with C++** components including the Windows SDK, and WebView2. The Tauri build uses native open and save dialogs.

## Builds and icons

The **PetSquare 3D Studio builds** GitHub Actions workflow packages Windows, Linux, macOS, and Android builds and generates SHA-256 checksums. Android artifacts use debug signing. A `studio-v*` tag creates a draft release after all builds pass. Rebuild platform icons and browser favicons from `public/favicon.svg` with `npm run icons:generate -- --defaults` in this directory.
