"use client";

import axios from "axios";
import React, { useEffect, useState } from "react";

interface CompetitionProps {
  lat: number;
  lng: number;
  businessType: string;
}

interface Place {
  placeId: string;
  name: string;
  address: string;
  rating: number | null;
  ratingCount: number;
  distance: number | null;
}

interface Summary {
  total: number;
  within500: number;
  within1km: number;
  within2km: number;
  within3km: number;
}

const formatDistance = (m: number | null) => {
  if (m === null) return "";
  return m < 1000 ? `${m} m` : `${(m / 1000).toFixed(1)} km`;
};

const Competition = ({ lat, lng, businessType }: CompetitionProps) => {
  const [places, setPlaces] = useState<Place[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (lat == null || lng == null || !businessType) return;

    let cancelled = false;

    const fetchPlaces = async () => {
      try {
        setLoading(true);
        setError(null);

        const { data } = await axios.post("/api/comp", { lat, lng, businessType });

        if (cancelled) return;
        setPlaces(data.places ?? []);
        setSummary(data.summary ?? null);
      } catch (err: any) {
        if (cancelled) return;
        console.error("Error fetching places:", err);
        setError(
          err?.response?.data?.message ||
            err?.response?.data?.error ||
            "Could not load nearby places"
        );
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchPlaces();

    return () => {
      cancelled = true;
    };
  }, [lat, lng, businessType]);

  if (loading) return <p className="text-gray-500">Loading...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold capitalize">
        Nearby {businessType.replace(/_/g, " ")}
      </h2>

      {summary && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "Within 500 m", value: summary.within500 },
            { label: "Within 1 km", value: summary.within1km },
            { label: "Within 2 km", value: summary.within2km },
            { label: "Within 3 km", value: summary.within3km },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-gray-200 dark:border-gray-800 p-3 text-center"
            >
              <p className="text-2xl font-bold">{item.value}</p>
              <p className="text-xs text-gray-500">{item.label}</p>
            </div>
          ))}
        </div>
      )}

      {places.length === 0 ? (
        <p className="text-gray-500">No places found in this area.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {places.map((place) => (
            <div
              key={place.placeId}
              onClick={() =>
                window.open(
                  `https://www.google.com/maps/place/?q=place_id:${place.placeId}`,
                  "_blank"
                )
              }
              className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-xl p-4 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center text-lg">
                  📍
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-sm line-clamp-1">{place.name}</p>
                  <p className="text-xs text-gray-500 line-clamp-2">{place.address}</p>
                </div>
              </div>

              <div className="flex items-center justify-between mt-3 text-xs">
                <span className="text-yellow-500 font-medium">
                  ⭐ {place.rating ?? "No rating"}
                  {place.ratingCount > 0 && (
                    <span className="text-gray-400"> ({place.ratingCount})</span>
                  )}
                </span>
                <span className="text-gray-500 font-medium">
                  {formatDistance(place.distance)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Competition;