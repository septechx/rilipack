import type { ToolDefs } from "../tool_defs.ts";

(() => {
  const $ToolDefs = Java.loadClass("com.siesque.rilipackcore.tool.ToolDefs");
  const defs = JSON.parse($ToolDefs.json()) as ToolDefs;

  const lines: Record<string, string> = {};
  for (const material of defs.materials) {
    for (const type of defs.types) {
      lines[`rilipackcore:${type.id}_${material.id}`] =
        `${material.durability * type.durabilityMultiplier} durability`;
    }
  }

  ItemEvents.tooltip((e) => {
    e.addAdvanced(Ingredient.all, (stack, _advanced, tooltip) => {
      const line = lines[stack.id];
      if (line) tooltip.add(Text.of(line));
    });
  });
})();
