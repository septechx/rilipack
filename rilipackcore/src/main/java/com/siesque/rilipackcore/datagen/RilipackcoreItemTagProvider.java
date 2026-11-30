package com.siesque.rilipackcore.datagen;

import com.siesque.rilipackcore.Rilipackcore;
import com.siesque.rilipackcore.item.RilipackcoreItems;
import com.siesque.rilipackcore.tool.ToolDefs;
import com.siesque.rilipackcore.tool.ToolMaterial;
import com.siesque.rilipackcore.tool.ToolType;
import net.minecraft.core.HolderLookup;
import net.minecraft.data.PackOutput;
import net.minecraft.data.tags.ItemTagsProvider;
import net.minecraft.tags.TagKey;
import net.minecraft.world.item.Item;
import net.minecraft.world.level.block.Block;
import net.minecraftforge.common.data.ExistingFileHelper;

import javax.annotation.ParametersAreNonnullByDefault;
import java.util.concurrent.CompletableFuture;

@ParametersAreNonnullByDefault
public class RilipackcoreItemTagProvider extends ItemTagsProvider {

    public RilipackcoreItemTagProvider(PackOutput output, CompletableFuture<HolderLookup.Provider> lookupProvider,
                                       CompletableFuture<TagLookup<Block>> blockTags, ExistingFileHelper existingFileHelper) {
        super(output, lookupProvider, blockTags, Rilipackcore.MODID, existingFileHelper);
    }

    @Override
    protected void addTags(HolderLookup.Provider provider) {
        for (ToolType type : ToolDefs.types()) {
            TagKey<Item> tag = type.itemTag();
            var appender = tag(tag);
            for (ToolMaterial material : ToolDefs.materials()) {
                appender.add(RilipackcoreItems.TOOL_ITEMS.get(ToolDefs.itemId(type, material)).get());
            }
        }
    }
}
