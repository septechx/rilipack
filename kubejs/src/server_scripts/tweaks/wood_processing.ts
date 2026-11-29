ServerEvents.recipes((e) => {
  e.forEachRecipe(
    {
      type: "minecraft:crafting_shapeless",
      input: "#minecraft:logs",
      output: "#minecraft:planks",
    },
    (recipe) => {
      recipe.set("result", recipe.getOriginalRecipeResult().withCount(2));
    },
  );
});
