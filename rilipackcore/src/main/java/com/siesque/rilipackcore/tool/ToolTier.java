package com.siesque.rilipackcore.tool;

import net.minecraft.MethodsReturnNonnullByDefault;
import net.minecraft.tags.BlockTags;
import net.minecraft.tags.TagKey;
import net.minecraft.world.item.Tier;
import net.minecraft.world.item.crafting.Ingredient;
import net.minecraft.world.level.block.Block;

@MethodsReturnNonnullByDefault
public record ToolTier(ToolMaterial material, ToolType type) implements Tier {
    public static int uses(ToolMaterial material, ToolType type) {
        return material.durability() * type.durabilityMultiplier() + type.baseDurability() - 1;
    }

    @Override
    public int getUses() {
        return uses(material, type);
    }

    @Override
    public float getSpeed() {
        return material.speed();
    }

    @Override
    public float getAttackDamageBonus() {
        return material.attackDamage();
    }

    @Override
    public int getLevel() {
        return material.harvestLevel();
    }

    @Override
    public int getEnchantmentValue() {
        return material.enchantability();
    }

    @Override
    public Ingredient getRepairIngredient() {
        return Ingredient.of(material.repairItemTag());
    }

    @Override
    public TagKey<Block> getTag() {
        TagKey<Block> tag = type.blockTag();
        return tag != null ? tag : BlockTags.MINEABLE_WITH_PICKAXE;
    }
}
