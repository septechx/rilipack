import type { ToolDefs } from "../tool_defs.ts";

(() => {
  const $ToolDefs = Java.loadClass("com.siesque.rilipackcore.tool.ToolDefs");
  const defs = JSON.parse($ToolDefs.json()) as ToolDefs;

  ServerEvents.recipes((e) => {
    for (const material of defs.materials) {
      for (const type of defs.types) {
        // using const here makes kubejs reuse the object (???)
        let keys: Record<string, string> = {};
        for (const [symbol, ingredient] of Object.entries(type.craftKeys)) {
          keys[symbol] = ingredient.replace("%s", material.id);
        }
        e.shaped(
          `rilipackcore:${type.id}_${material.id}`,
          type.craftPattern,
          keys,
        );
      }
    }
  });
})();
