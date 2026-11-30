package com.siesque.rilipackcore.tool;

import net.minecraft.network.chat.Component;
import net.minecraft.world.item.ItemStack;
import net.minecraftforge.common.ToolAction;

public interface ICraftTool {

    ToolMaterial material();

    ToolType type();

    default Component displayName() {
        return Component.translatable(ToolDefs.translationKey(type()), material().name());
    }

    default boolean repairWith(ItemStack repair) {
        return repair.is(material().repairItemTag());
    }

    default ItemStack remainingAfterCraft(ItemStack stack) {
        ItemStack remaining = stack.copy();
        ToolHelper.damageWhenCrafting(remaining, type().craftDamage());
        return remaining.getDamageValue() > remaining.getMaxDamage() ? ItemStack.EMPTY : remaining;
    }

    default boolean matchesDigAction(ToolAction action, boolean vanillaResult) {
        return action.equals(type().digAction()) || vanillaResult;
    }
}
