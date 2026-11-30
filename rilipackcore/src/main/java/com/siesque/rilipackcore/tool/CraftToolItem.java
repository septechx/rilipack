package com.siesque.rilipackcore.tool;

import net.minecraft.MethodsReturnNonnullByDefault;
import net.minecraft.network.chat.Component;
import net.minecraft.world.item.DiggerItem;
import net.minecraft.world.item.ItemStack;
import net.minecraftforge.common.ToolAction;

import javax.annotation.ParametersAreNonnullByDefault;

@MethodsReturnNonnullByDefault
@ParametersAreNonnullByDefault
public class CraftToolItem extends DiggerItem implements ICraftTool {
    private final ToolMaterial material;
    private final ToolType type;

    public CraftToolItem(ToolMaterial material, ToolType type) {
        super(type.attackDamage(), type.speed(), new ToolTier(material, type),
                type.blockTag(),
                new Properties().stacksTo(1).durability(ToolTier.uses(material, type)));
        this.material = material;
        this.type = type;
    }

    @Override
    public ToolMaterial material() {
        return material;
    }

    @Override
    public ToolType type() {
        return type;
    }

    @Override
    public Component getName(ItemStack stack) {
        return displayName();
    }

    @Override
    public boolean isValidRepairItem(ItemStack toRepair, ItemStack repair) {
        return repairWith(repair);
    }

    @Override
    public boolean canPerformAction(ItemStack stack, ToolAction action) {
        return matchesDigAction(action, super.canPerformAction(stack, action));
    }

    @Override
    public boolean hasCraftingRemainingItem(ItemStack stack) {
        return true;
    }

    @Override
    public ItemStack getCraftingRemainingItem(ItemStack stack) {
        return remainingAfterCraft(stack);
    }
}
