
"use client";

import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import {
  FaStore,
  FaBuilding,
  FaWarehouse,
} from "react-icons/fa";
import { TiWorld } from "react-icons/ti";

import { IoMdCafe } from "react-icons/io";

import { StoreCardSkeleton } from "../store/[id]/components/storeSkeleton";
import LoveStore from "../addstore/components/StoreLikebutton";


// ==========================================
// STORE TYPE CONFIGURATION
// ==========================================

const storeTypes = [
  {
    id: "ALL",
    title: "All",
  },
  {
    id: "SMALL",
    title: "Small Store / Single Room",
    icon: FaStore,
  },
  {
    id: "MEDIUM",
    title: "Medium Store",
    icon: IoMdCafe,
  },
  {
    id: "LARGE",
    title: "Large Store / Showroom",
    icon: FaBuilding,
  },
  {
    id: "WAREHOUSE",
    title: "Warehouse / Godown",
    icon: FaWarehouse,
  },
];

// ==========================================
// GRAPHQL QUERY
// ==========================================

const STORES_CARD_QUERY = gql`
  query StoresCard($storeType: String) {
    stores(storeType: $storeType) {
      id
      title
      bannerImageUrl
      priceInr
      storeSize
    }
  }
`;

// ==========================================
// TYPESCRIPT TYPES
// ==========================================

type Store = {
  id: string;
  title: string;
  bannerImageUrl?: string | null;
  priceInr: number;
  storeSize: string;
  

};

// ==========================================
// PRICE FORMATTER
// ==========================================

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(price);
};

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function ListedStore() {
  const [activeTab, setActiveTab] = useState("ALL");

  // Get selected store type title
  const selectedStoreType =
    storeTypes.find((type) => type.id === activeTab);

  // Fetch stores according to selected tab
  const {
    data,
    loading,
    error,
  } = useQuery(STORES_CARD_QUERY, {
    variables: {
      storeType:
        activeTab === "ALL"
          ? null
          : selectedStoreType?.title,
    },
    notifyOnNetworkStatusChange: true,
    fetchPolicy: "cache-and-network",
  });

  const stores: Store[] = data?.stores ?? [];

  // ========================================
  // RENDER
  // ========================================

  return (
    <section className="w-full py-5">

      {/* ================================== */}
      {/* STORE CATEGORY TABS */}
      {/* ================================== */}

     
{/* ================================== */}
{/* AIRBNB STYLE STORE CATEGORY TABS */}
{/* ================================== */}

{/* AIRBNB STYLE STORE CATEGORY TABS */}

<div className="mb-7 border-b border-gray-200 dark:border-zinc-800">
  <div
    className="
      flex w-full items-stretch
      justify-between
      gap-3
      overflow-x-auto overflow-y-hidden
      scrollbar-hide scroll-smooth
      md:gap-5
      lg:gap-8
    "
  >
    {storeTypes.map((type) => {
      const Icon = "icon" in type ? type.icon : null;
      const isActive = activeTab === type.id;

      return (
        <button
          key={type.id}
          type="button"
          onClick={() => setActiveTab(type.id)}
          className={`
            relative flex min-w-fit shrink-0 flex-col
            items-center justify-center gap-2
            px-3 pb-4 pt-2 text-center
            transition-all duration-200

            lg:flex-1 lg:min-w-0
            ${
              isActive
                ? "text-gray-900 dark:text-white"
                : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
            }
          `}
        >
          {/* ICON */}
          {Icon ? (
            <Icon
              size={23}
              className={
                isActive
                  ? "text-gray-900 dark:text-white"
                  : "text-gray-500 dark:text-gray-400"
              }
            />
          ) : (
            <TiWorld size={23} />
          )}

          {/* LABEL */}
          <span className="whitespace-nowrap text-xs font-medium">
            {type.id === "ALL"
              ? "All"
              : type.id === "SMALL"
                ? "Small stores"
                : type.id === "MEDIUM"
                  ? "Medium stores"
                  : type.id === "LARGE"
                    ? "Large stores"
                    : "Warehouses"}
          </span>

          {/* ACTIVE UNDERLINE */}
          <span
            className={`
              absolute bottom-0 left-0 h-[3px] w-full
              rounded-full transition-all duration-200
              ${
                isActive
                  ? "bg-gray-900 dark:bg-white"
                  : "bg-transparent"
              }
            `}
          />
        </button>
      );
    })}
  </div>
</div>

      

      {/* ================================== */}
      {/* LOADING STATE */}
      {/* ================================== */}

      {loading && (
        <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

          {Array.from({ length: 8 }).map((_, index) => (
            <StoreCardSkeleton key={index} />
          ))}

        </div>
      )}

      {/* ================================== */}
      {/* ERROR STATE */}
      {/* ================================== */}

      {error && !loading && (
        <div className="py-16 text-center">

          <h3 className="text-base font-semibold text-gray-800 dark:text-white">
            Something went wrong
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            We couldn't load commercial spaces.
            Please try again.
          </p>

          <button
            onClick={() => window.location.reload()}
            className="mt-4 rounded-full bg-black px-5 py-2.5 text-sm font-medium text-white"
          >
            Try again
          </button>

        </div>
      )}

      {/* ================================== */}
      {/* STORE GRID */}
      {/* ================================== */}

      {!loading && !error && (

        stores.length > 0 ? (

          <div className="grid grid-cols-2 mb-6 gap-x-3 gap-y-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

            {stores.map((item) => (

              <Link
                href={`/dashboard/store/${item.id}`}
                key={item.id}
                className="group mb-2 cursor-pointer"
              >

                {/* STORE IMAGE */}
                

               <div className="relative aspect-square overflow-hidden rounded-3xl">
  <Image
    src={item.bannerImageUrl || "/placeholder.png"}
    alt={item.title}
    fill
    className="object-cover"
  />

  <LoveStore
    storeId={item.id}
    initialLiked={ false}
  />
</div>

                {/* STORE DETAILS */}


                <div className="mt-3 space-y-1">
                           
                  <h3 className="truncate text-xs font-semibold capitalize text-gray-800 dark:text-white">
                     
                    {item.title}

                  </h3>

                  <p className="text-sm font-medium text-gray-900 dark:text-white">

                    ₹{formatPrice(item.priceInr)}

                    <span className="text-xs font-normal text-gray-500">
                      {" "}/ month
                    </span>

                  </p>

                </div>

              </Link>

            ))}

          </div>

        ) : (

          // ==================================
          // EMPTY STATE
          // ==================================

          <div className="py-20 text-center">

            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 dark:bg-zinc-800">

              <FaStore
                size={22}
                className="text-gray-500"
              />

            </div>

            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">

              No stores found

            </h3>

            <p className="mt-2 text-sm text-gray-500">

              There are currently no spaces available
              in this category.

            </p>

            <button
              onClick={() => setActiveTab("ALL")}
              className="mt-5 rounded-full bg-black px-5 py-2.5 text-sm font-medium text-white"
            >

              View all stores

            </button>

          </div>

        )

      )}

    </section>
  );
}
