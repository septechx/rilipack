(() => {
  const PLATE_MATERIALS = [
    "iron",
    "copper",
    "gold",
    "netherite",
    "bronze",
    "refined_obsidian",
    "refined_glowstone",
    "osmium",
    "tin",
    "iesnium",
    "naquadah",
    "zinc",
    "brass",
    "titanium",
    "cast_iron",
    "lithium",
    "hop_graphite",
    "aluminum",
    "lead",
    "silver",
    "nickel",
    "uranium",
    "constantan",
    "electrum",
    "steel",
    "copper_alloy",
    "energetic_alloy",
    "vibrant_alloy",
    "redstone_alloy",
    "conductive_alloy",
    "pulsating_alloy",
    "dark_steel",
    "soularium",
    "end_steel",
    "obdurium",
    "tungsten",
    "martian_steel",
    "elementium",
    "manasteel",
    "terrasteel",
    "rubber",
  ];

  const $AlmostUnifiedLookup = Java.loadClass(
    "com.almostreliable.unified.api.AlmostUnifiedLookup",
  );
  const $Registries = Java.loadClass(
    "net.minecraft.core.registries.Registries",
  );
  const $TagKey = Java.loadClass("net.minecraft.tags.TagKey");
  const $ResourceLocation = Java.loadClass(
    "net.minecraft.resources.ResourceLocation",
  );
  const $RegistryInfo = Java.loadClass(
    "dev.latvian.mods.kubejs.registry.RegistryInfo",
  );

  ServerEvents.recipes((e) => {
    e.remove({ type: "minecraft:crafting_shapeless", output: "#forge:plates" });
    e.remove({ type: "minecraft:crafting_shaped", output: "#forge:plates" });
    e.remove({ type: "createdieselgenerators:hammering" });

    for (const metal of PLATE_MATERIALS) {
      let tagKey = $TagKey.create(
        $Registries.ITEM,
        new $ResourceLocation("forge", `plates/${metal}`),
      );

      let preferred: any = null;
      try {
        preferred =
          $AlmostUnifiedLookup.INSTANCE.getPreferredItemForTag(tagKey);
      } catch (err) {
        preferred = null;
      }
      if (preferred === null) continue;

      let plateId = String($RegistryInfo.ITEM.getId(preferred));
      if (plateId === "minecraft:air") continue;

      e.shaped(plateId, [" H ", " I ", " I "], {
        H: "#rilipackcore:crafting_tools/hammers",
        I: `#forge:ingots/${metal}`,
      });
    }
  });
})();
