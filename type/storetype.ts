import { FaStore, FaBuilding, FaWarehouse } from "react-icons/fa";
import { IoMdCafe } from "react-icons/io";

/**
 * Single source of truth for store types.
 * `title` is the exact value saved on a store and sent to the API filter.
 * Don't rename a title without migrating the stored data.
 */
export const STORE_TYPES = [
  {
    id: 1,
    title: "Small Store / Single Room",
    tabLabel: "Small store",
    description: "Ideal for kirana, salon, mobile repair",
    icon: FaStore,
  },
  {
    id: 2,
    title: "Medium Store",
    tabLabel: "Medium store",
    description: "Suitable for café, boutique, coaching center",
    icon: IoMdCafe,
  },
  {
    id: 3,
    title: "Large Store / Showroom",
    tabLabel: "Large store",
    description: "Best for restaurant, gym, electronics",
    icon: FaBuilding,
  },
  {
    id: 4,
    title: "Warehouse / Godown",
    tabLabel: "Warehouse",
    description: "Used for storage, wholesale, logistics",
    icon: FaWarehouse,
  },
] as const;

export type StoreTypeTitle = (typeof STORE_TYPES)[number]["title"];