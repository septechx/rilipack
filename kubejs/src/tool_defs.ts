export type ToolDefs = {
  materials: {
    id: string;
    name: string;
    durability: number;
    harvestLevel: number;
    speed: number;
    attackDamage: number;
    enchantability: number;
    repairTag: string;
    color: string;
  }[];
  types: {
    id: string;
    tag: string;
    harvestTag: string | null;
    craftDamage: number;
    durabilityMultiplier: number;
    baseDurability: number;
    attackDamage: number;
    speed: number;
    craftPattern: [string, string, string];
    craftKeys: Record<string, string>;
  }[];
};
