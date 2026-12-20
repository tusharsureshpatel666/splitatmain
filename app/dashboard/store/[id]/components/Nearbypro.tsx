import Link from "next/link";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { getSimilarStores } from "@/lib/query/getsimilarstore";

type NearbyPropertiesProps = {
  store: {
    id: string;
    storeSize: string;
    city: string;
    state: string;
    latitude: number | null;
    longitude: number | null;
  };
};

function formatPrice(price: number | string) {
  return Number(price).toLocaleString("en-IN");
}

export default async function NearbyProperties({
  store,
}: NearbyPropertiesProps) {
  const properties = await getSimilarStores(store, 6);

  if (!properties.length) return null;

  return (
    <section className="mt-10 border-t border-gray-200 pt-8 dark:border-zinc-800">
      {/* HEADER */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Similar properties nearby
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Explore properties with similar size around this location.
        </p>
      </div>

      {/* PROPERTY GRID */}
      <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {properties.map((item) => (
          <Link
            href={`/dashboard/store/${item.id}`}
            key={item.id}
            className="group mb-2 cursor-pointer"
          >
            {/* PROPERTY IMAGE */}
            <div className="relative aspect-square overflow-hidden rounded-3xl bg-gray-100 dark:bg-zinc-800">
              <Image
                width={500}
                height={500}
                src={item.bannerImageUrl || "/placeholder.jpg"}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* PROPERTY DETAILS */}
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

              <p className="truncate text-xs text-gray-500">
                {item.storeSize}
              </p>

             

              {item.distanceKm !== null && (
                <p className="text-xs text-gray-400">
                  {item.distanceKm.toFixed(1)} km away
                </p>
              )}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}