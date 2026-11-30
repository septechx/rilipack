package com.siesque.rilipackcore.tool;

import net.minecraft.core.registries.Registries;
import net.minecraft.resources.ResourceLocation;
import net.minecraft.tags.TagKey;
import net.minecraft.world.item.Item;

import java.util.Objects;

public record ToolMaterial(
        String id,
        String name,
        int durability,
        int harvestLevel,
        float speed,
        float attackDamage,
        int enchantability,
        String repairTag,
        String color) {
    public TagKey<Item> repairItemTag() {
        return TagKey.create(Registries.ITEM,
                Objects.requireNonNull(ResourceLocation.tryParse(repairTag), "Invalid repair tag: " + repairTag));
    }

    public int colorValue() {
        String hex = color.startsWith("#") ? color.substring(1) : color;
        return (int) Long.parseLong(hex, 16);
    }
}
