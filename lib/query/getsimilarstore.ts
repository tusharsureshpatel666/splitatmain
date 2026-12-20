import prisma from "../prisma";


type CurrentStore = {
  id: string;
  storeSize: string;
  city: string;
  state: string;
  latitude: number | null;
  longitude: number | null;
};

function getDistanceKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
) {
  const toRadians = (value: number) => (value * Math.PI) / 180;
  const earthRadius = 6371;

  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) ** 2;

  return earthRadius * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export async function getSimilarStores(
  store: CurrentStore,
  limit = 6
) {
  const hasCoordinates =
    store.latitude !== null && store.longitude !== null;

  const radiusKm = 20;

  const latitudeRange = radiusKm / 111;
  const longitudeRange =
    radiusKm /
    (111 * Math.max(Math.cos((store.latitude ?? 0) * (Math.PI / 180)), 0.1));

  const locationConditions: any[] = [];

  if (hasCoordinates) {
    locationConditions.push({
      latitude: {
        gte: store.latitude! - latitudeRange,
        lte: store.latitude! + latitudeRange,
      },
      longitude: {
        gte: store.longitude! - longitudeRange,
        lte: store.longitude! + longitudeRange,
      },
    });
  }

  if (store.city) {
    locationConditions.push({ city: store.city });
  }

  if (store.state) {
    locationConditions.push({ state: store.state });
  }

  if (!locationConditions.length) return [];

  const candidates = await prisma.store.findMany({
    where: {
      id: { not: store.id },
      storeSize: store.storeSize,
      OR: locationConditions,
    },
    select: {
      id: true,
      title: true,
      storeSize: true,
      city: true,
      state: true,
      latitude: true,
      longitude: true,
      bannerImageUrl: true,
      priceInr: true,
      
    },
    take: 100,
  });

  return candidates
    .map((property) => {
      const distanceKm =
        hasCoordinates &&
        property.latitude !== null &&
        property.longitude !== null
          ? getDistanceKm(
              store.latitude!,
              store.longitude!,
              property.latitude,
              property.longitude
            )
          : null;

      return {
        ...property,
        distanceKm,
      };
    })
    .sort((a, b) => {
      if (a.distanceKm === null) return 1;
      if (b.distanceKm === null) return -1;
      return a.distanceKm - b.distanceKm;
    })
    .slice(0, limit);
}