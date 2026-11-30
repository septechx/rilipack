package com.siesque.rilipackcore.datagen;

import com.siesque.rilipackcore.Rilipackcore;
import com.siesque.rilipackcore.block.RilipackcoreBlocks;
import com.siesque.rilipackcore.tool.ToolDefs;
import com.siesque.rilipackcore.tool.ToolMaterial;
import com.siesque.rilipackcore.tool.ToolType;
import net.minecraft.data.PackOutput;
import net.minecraftforge.client.model.generators.ItemModelProvider;
import net.minecraftforge.common.data.ExistingFileHelper;

public class RilipackcoreItemModelProvider extends ItemModelProvider {
    public RilipackcoreItemModelProvider(PackOutput output, ExistingFileHelper existingFileHelper) {
        super(output, Rilipackcore.MODID, existingFileHelper);
    }

    @Override
    protected void registerModels() {
        withExistingParent(RilipackcoreBlocks.ENERGY_INPUT_HATCH.getId().getPath(), modLoc("block/energy_input_hatch"));

        withExistingParent(RilipackcoreBlocks.CLEANROOM_DOOR.getId().getPath(), mcLoc("item/generated"))
                .texture("layer0", modLoc("item/cleanroom_door"));

        for (ToolType type : ToolDefs.types()) {
            for (ToolMaterial material : ToolDefs.materials()) {
                String id = ToolDefs.itemId(type, material);
                withExistingParent(id, mcLoc("item/handheld"))
                        .texture("layer0", modLoc("item/handle_" + type.id()))
                        .texture("layer1", modLoc("item/" + type.id()))
                        .texture("layer2", modLoc("item/" + type.id() + "_overlay"));
            }
        }
    }
}
