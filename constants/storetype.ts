
import { FaStore, FaBuilding, FaWarehouse } from "react-icons/fa";
import { IoMdCafe } from "react-icons/io";

export const storeTypes = [
  {
    id: "SMALL",
    title: "Small Store / Single Room",
    description: "Ideal for kirana, salon, mobile repair",
    icon: FaStore,
  },
  {
    id: "MEDIUM",
    title: "Medium Store",
    description: "Suitable for café, boutique, coaching center",
    icon: IoMdCafe,
  },
  {
    id: "LARGE",
    title: "Large Store / Showroom",
    description: "Best for restaurant, gym, electronics",
    icon: FaBuilding,
  },
  {
    id: "WAREHOUSE",
    title: "Warehouse / Godown",
    description: "Used for storage, wholesale, logistics",
    icon: FaWarehouse,
  },
] as const;
