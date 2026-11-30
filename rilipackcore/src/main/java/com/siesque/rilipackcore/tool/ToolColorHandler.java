package com.siesque.rilipackcore.tool;

import com.siesque.rilipackcore.Rilipackcore;
import com.siesque.rilipackcore.item.RilipackcoreItems;
import net.minecraft.world.item.Item;
import net.minecraftforge.api.distmarker.Dist;
import net.minecraftforge.client.event.RegisterColorHandlersEvent;
import net.minecraftforge.eventbus.api.SubscribeEvent;
import net.minecraftforge.fml.common.Mod;
import net.minecraftforge.registries.RegistryObject;

@Mod.EventBusSubscriber(modid = Rilipackcore.MODID, bus = Mod.EventBusSubscriber.Bus.MOD, value = Dist.CLIENT)
public final class ToolColorHandler {
    private ToolColorHandler() {
    }

    @SubscribeEvent
    public static void registerColors(RegisterColorHandlersEvent.Item event) {
        Item[] tools = RilipackcoreItems.TOOL_ITEMS.values().stream()
                .map(RegistryObject::get)
                .filter(ICraftTool.class::isInstance)
                .toArray(Item[]::new);

        event.register((stack, tintIndex) -> {
            if ((tintIndex != 1 && tintIndex != 2) || !(stack.getItem() instanceof ICraftTool tool)) {
                return 0xFFFFFF;
            }
            return tool.material().colorValue();
        }, tools);
    }
}
