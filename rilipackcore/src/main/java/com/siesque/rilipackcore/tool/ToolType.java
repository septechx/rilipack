package com.siesque.rilipackcore.tool;

import com.siesque.rilipackcore.Rilipackcore;
import net.minecraft.core.registries.Registries;
import net.minecraft.resources.ResourceLocation;
import net.minecraft.tags.TagKey;
import net.minecraft.world.item.Item;
import net.minecraft.world.level.block.Block;
import net.minecraftforge.common.ToolAction;

import javax.annotation.Nullable;
import java.util.Map;
import java.util.Objects;

public record ToolType(
        String id,
        String tag,
        @Nullable String harvestTag,
        int craftDamage,
        int durabilityMultiplier,
        int baseDurability,
        float attackDamage,
        float speed,
        Map<String, String> blockTransforms,
        java.util.List<String> craftPattern,
        Map<String, String> craftKeys) {
    public TagKey<Item> itemTag() {
        return TagKey.create(Registries.ITEM, Rilipackcore.rl(tag));
    }

    @Nullable
    public TagKey<Block> blockTag() {
        if (harvestTag == null) return null;
        return TagKey.create(Registries.BLOCK,
                Objects.requireNonNull(ResourceLocation.tryParse(harvestTag), "Invalid harvest tag: " + harvestTag));
    }
    
    public ToolAction digAction() {
        return ToolAction.get(id + "_dig");
    }

    @Nullable
    public String transformFor(ResourceLocation blockId) {
        return blockTransforms == null ? null : blockTransforms.get(blockId.toString());
    }
}
