const METALS = [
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
];
const SMELTING_OUTPUT_CATEGORIES = ["ingots", "storage_blocks"];

ServerEvents.recipes((e) => {
  for (const metal of METALS) {
    e.remove({
      id: `immersiveengineering:crafting/raw_hammercrushing_${metal}`,
    });
    e.remove({ id: `immersiveengineering:crafting/hammercrushing_${metal}` });

    e.remove({
      input: `#forge:nuggets/${metal}`,
      output: `#forge:ingots/${metal}`,
    });
    e.remove({
      input: `#forge:ingots/${metal}`,
      output: `#forge:nuggets/${metal}`,
    });
    e.remove({
      input: `#forge:storage_blocks/${metal}`,
      output: `#forge:ingots/${metal}`,
    });
    e.remove({
      input: `#forge:ingots/${metal}`,
      output: `#forge:storage_blocks/${metal}`,
    });

    e.remove({
      type: "occultism:crushing",
      output: `#forge:dusts/${metal}`,
    });

    e.forEachRecipe(
      {
        type: `immersiveengineering:crusher`,
        input: `#forge:raw_materials/${metal}`,
        output: `#forge:dusts/${metal}`,
      },
      (recipe) => {
        recipe.remove();
        e.recipes.immersiveengineering.crusher(
          `#create:crushed_raw_materials/${metal}`,
          `#forge:raw_materials/${metal}`,
          [Item.of("create:experience_nugget").withChance(0.75)],
        );
      },
    );
    e.forEachRecipe(
      {
        type: `immersiveengineering:crusher`,
        input: `#forge:storage_blocks/raw_${metal}`,
        output: `#forge:dusts/${metal}`,
      },
      (recipe) => {
        recipe.remove();
        e.recipes.immersiveengineering.crusher(
          Item.of(`#create:crushed_raw_materials/${metal}`, 9),
          `#forge:storage_blocks/raw_${metal}`,
          [Item.of("create:experience_nugget", 9).withChance(0.75)],
        );
      },
    );

    for (const category of SMELTING_OUTPUT_CATEGORIES) {
      e.forEachRecipe(
        {
          type: "minecraft:smelting",
          output: `#forge:${category}/${metal}`,
        },
        (recipe) => {
          recipe.remove();
          e.remove({
            id: `enderio:smelting/${recipe.getId().replace(":", "/")}`,
          });
        },
      );
      e.remove({
        type: "minecraft:blasting",
        output: `#forge:${category}/${metal}`,
      });
    }
  }
});
