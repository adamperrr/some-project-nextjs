"use server";

import type { Item } from "@/lib/types/item";
import { getItemById as getItemFromStore } from "@/lib/items-store";

export async function getServerItemById(id: string): Promise<Item | undefined> {
  return getItemFromStore(id);
}
