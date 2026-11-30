package com.siesque.rilipackcore.item;

import com.siesque.rilipackcore.Rilipackcore;
import com.siesque.rilipackcore.tool.CraftToolItem;
import com.siesque.rilipackcore.tool.CraftingOnlyToolItem;
import com.siesque.rilipackcore.tool.ToolDefs;
import com.siesque.rilipackcore.tool.ToolMaterial;
import com.siesque.rilipackcore.tool.ToolType;
import net.minecraft.world.item.Item;
import net.minecraftforge.registries.DeferredRegister;
import net.minecraftforge.registries.ForgeRegistries;
import net.minecraftforge.registries.RegistryObject;

import java.util.LinkedHashMap;
import java.util.Map;

public class RilipackcoreItems {
    public static final DeferredRegister<Item> ITEMS =
            DeferredRegister.create(ForgeRegistries.ITEMS, Rilipackcore.MODID);

    public static final Map<String, RegistryObject<Item>> TOOL_ITEMS = new LinkedHashMap<>();

    static {
        for (ToolType type : ToolDefs.types()) {
            for (ToolMaterial material : ToolDefs.materials()) {
                String id = ToolDefs.itemId(type, material);
                TOOL_ITEMS.put(id, ITEMS.register(id, () -> type.blockTag() == null
                        ? new CraftingOnlyToolItem(material, type)
                        : new CraftToolItem(material, type)));
            }
        }
    }

    public static void register() {
        ITEMS.register(Rilipackcore.EVENT_BUS);
    }
}
