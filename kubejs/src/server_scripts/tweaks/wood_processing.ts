ServerEvents.recipes((e) => {
  e.forEachRecipe(
    {
      type: "minecraft:crafting_shapeless",
      input: "#minecraft:logs",
      output: "#minecraft:planks",
    },
    (recipe) => {
      recipe.set("result", recipe.getOriginalRecipeResult().withCount(2));
      e.shapeless(
        recipe.getOriginalRecipeResult(),
        recipe
          .getOriginalRecipeIngredients()
          .concat([Ingredient.of("#rilipackcore:crafting_tools/saws")]),
      );
    },
  );

  e.forEachRecipe(
    {
      type: "create:cutting",
      input: "#minecraft:logs",
      output: "#minecraft:planks",
    },
    (recipe) => {
      recipe.set("results", recipe.getOriginalRecipeResult().withCount(4));
    },
  );
});
