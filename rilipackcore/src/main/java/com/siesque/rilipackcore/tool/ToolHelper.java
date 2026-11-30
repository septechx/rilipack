package com.siesque.rilipackcore.tool;

import net.minecraft.util.RandomSource;
import net.minecraft.world.entity.player.Player;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.enchantment.DigDurabilityEnchantment;
import net.minecraft.world.item.enchantment.Enchantments;
import net.minecraftforge.common.ForgeHooks;

import javax.annotation.Nullable;

public final class ToolHelper {
    private ToolHelper() {
    }

    public static void damageItem(ItemStack stack, int amount, @Nullable Player player) {
        if (player != null && player.isCreative()) return;
        if (amount <= 0 || !stack.isDamageableItem()) return;

        RandomSource random = player != null ? player.getRandom() : RandomSource.create();
        int unbreaking = stack.getEnchantmentLevel(Enchantments.UNBREAKING);
        int negated = 0;
        for (int k = 0; unbreaking > 0 && k < amount; k++) {
            if (DigDurabilityEnchantment.shouldIgnoreDurabilityDrop(stack, unbreaking, random)) {
                negated++;
            }
        }
        amount -= negated;
        if (amount <= 0) return;

        int next = stack.getDamageValue() + amount;
        stack.setDamageValue(next);
    }
    
    public static void damageWhenCrafting(ItemStack stack, int amount) {
        damageItem(stack, amount, ForgeHooks.getCraftingPlayer());
    }
}
