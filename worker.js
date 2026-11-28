const params = new URLSearchParams(self.location.search)
const scriptName = params.get("script") || "./beastify.js"
// The wasm filename hash differs from the JS hash, so the app passes it explicitly.
const wasmName = params.get("wasm") || scriptName.replace(".js", "_bg.wasm")

try {
  const beastifyModule = await import(scriptName)
  await beastifyModule.default({ module_or_path: wasmName })
} catch (e) {
  console.error("worker failed to initialize:", e)
  throw e
}
