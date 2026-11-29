const REMOVALS = {
  immersiveengineering: [
    "blastfurnace/steel_block",
    "blastfurnace/steel",
    "crafting/treated_wood_horizontal",
    "crafting/rs_engineering",
    "crafting/component_steel",
    "crafting/component_iron",
    "crafting/heavy_engineering",
    "crafting/electrum_mix",
    "crafting/constantan_mix",
    "crafting/capacitor_lv",
    "crafting/capacitor_mv",
    "crafting/capacitor_hv",
    "blueprint/component_steel",
    "blueprint/component_iron",
    "crusher/raw_ore_aluminum",
    "crusher/raw_block_aluminum",
    "cokeoven/charcoal",
    "cokeoven/coke_block",
    "cokeoven/coke",
    "alloysmelter/bronze",
    "alloysmelter/brass",
    "alloysmelter/constantan",
    "alloysmelter/electrum",
    "arcfurnace/ore_aluminum",
    "arcfurnace/raw_ore_aluminum",
    "arcfurnace/raw_block_aluminum",
    "arcfurnace/steel",
  ],
  tfmg: [
    "industrial_blasting/steel",
    "industrial_blasting/steel_from_dust",
    "industrial_blasting/steel_from_raw_iron",
    "industrial_blasting/silicon",
    "vat_machine_recipe/arc_furnace_steel",
    "filling/hardened_planks",
    "crafting/kinetics/empty_circuit_board",
    "crafting/kinetics/fireproof_chemical_vat",
    "crafting/kinetics/steel_chemical_vat",
    "crafting/kinetics/cast_iron_chemical_vat",
    "sequenced_assembly/heavy_plate",
    "sequenced_assembly/steel_mechanism",
    "pressing/synthetic_leather",
    "casting/steel",
    "casting/silicon",
    "casting/cinderblock",
    "mixing/constantan",
    "synthetic_string_from_ingots_rubber_stonecutting",
  ],
  jaopca: [
    "create.material_to_plate.plastic",
    "immersiveengineering.material_to_plate_hammer.plastic",
    "immersiveengineering.material_to_plate.plastic",
    "immersiveengineering.dust_to_material.refined_obsidian",
    "immersiveengineering.raw_material_to_dust_hammer.iesnium",
    "immersiveengineering.raw_material_to_dust_hammer.naquadah",
    "immersiveengineering.raw_material_to_dust_hammer.titanium",
    "storage_blocks.to_material.obsidian",
  ],
  minecraft: [
    "enchanting_table",
    "netherite_ingot",
    "copper_ingot_from_waxed_copper_block",
  ],
  quark: ["automation/crafting/obsidian_pressure_plate"],
  cyclic: ["disenchanter"],
  brewinandchewin: ["emptying/create/honey_bottle"],
  explorerscompass: ["explorers_compass"],
  xycraft_machines: [
    "compat/create/printed_silicon",
    "compat/create/printed_calculation",
    "compat/create/printed_engineering",
    "compat/create/printed_logic",
  ],
  laserio: ["logic_chip"],
  createdieselgenerators: ["compression_molding/blaze_rod"],
  enderio: [
    "smelting/laserio/logic_chip",
    "smelting/mekanism/processing/netherite/ingot_from_dust_smelting",
    "smelting/mekanism/processing/bronze/ingot/from_dust_smelting",
  ],
  hostilenetworks: [
    "sim_chamber",
    "loot_fabricator",
    "framework",
    "prediction_matrix",
  ],
  occultism: [
    "crushing/aluminum_dust_from_raw",
    "crushing/aluminum_dust_from_raw_block",
  ],
  create: [
    "crushing/raw_aluminum",
    "crushing/raw_aluminum_block",
    "crushing/aluminum_ore",
    "mixing/brass_ingot",
  ],
  northstar: [
    "crushing/mars_deep_iron_ore",
    "crushing/mars_iron_ore",
    "electrolysis/brine",
  ],
  createaddition: ["compat/immersiveengineering/constantan", "mixing/electrum"],
  createmetallurgy: [
    "entity_melting/wither_skeleton",
    "alloying/steel",
    "alloying/netherite",
    "melting/lithium/raw_material",
    "melting/aluminum/raw_material",
    "bulk_melting/lithium/raw_block",
    "bulk_melting/aluminum/raw_block",
  ],
};

const SMELTING_METALS = [
  "iron",
  "copper",
  "gold",
  "netherite",
  "bronze",
  "refined_obsidian",
  "osmium",
  "tin",
  "iesnium",
  "naquadah",
  "zinc",
  "brass",
  "titanium",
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
];
const SMELTING_OUTPUT_CATEGORIES = ["ingots", "storage_blocks"];

ServerEvents.recipes((e) => {
  global.forEachItem(REMOVALS, (ident) => e.remove({ id: ident }));

  for (const metal of SMELTING_METALS) {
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
