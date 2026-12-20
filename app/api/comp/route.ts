type GooglePlace = {
  id: string;
  displayName?: { text: string };
  formattedAddress?: string;
  rating?: number;
  userRatingCount?: number;
  location?: { latitude: number; longitude: number };
};

// Distance in meters between two coordinates (Haversine)
function distanceInMeters(lat1: number, lng1: number, lat2: number, lng2: number) {
  const R = 6371000;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return Math.round(2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

export async function POST(req: Request) {
  try {
    const { lat, lng, businessType, radius = 3000 } = await req.json();

    if (typeof lat !== "number" || typeof lng !== "number" || !businessType) {
      return Response.json(
        { error: "lat, lng (numbers) and businessType are required" },
        { status: 400 }
      );
    }

    const key = process.env.GOOGLE_MAPS_API_KEY;
    if (!key) {
      return Response.json({ error: "Missing API key" }, { status: 500 });
    }

    const res = await fetch("https://places.googleapis.com/v1/places:searchNearby", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask":
          "places.id,places.displayName,places.formattedAddress,places.rating,places.userRatingCount,places.location",
      },
      body: JSON.stringify({
        includedTypes: [businessType],
        maxResultCount: 20,
        rankPreference: "DISTANCE",
        locationRestriction: {
          circle: {
            center: { latitude: lat, longitude: lng },
            radius,
          },
        },
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      return Response.json(
        { error: data?.error?.status ?? "GOOGLE_ERROR", message: data?.error?.message },
        { status: res.status }
      );
    }

    const places = ((data.places ?? []) as GooglePlace[])
      .map((p) => ({
        placeId: p.id,
        name: p.displayName?.text ?? "Unnamed place",
        address: p.formattedAddress ?? "",
        rating: p.rating ?? null,
        ratingCount: p.userRatingCount ?? 0,
        distance: p.location
          ? distanceInMeters(lat, lng, p.location.latitude, p.location.longitude)
          : null,
      }))
      .sort((a, b) => (a.distance ?? Infinity) - (b.distance ?? Infinity));

    const summary = {
      total: places.length,
      within500: places.filter((p) => p.distance !== null && p.distance <= 500).length,
      within1km: places.filter((p) => p.distance !== null && p.distance <= 1000).length,
      within2km: places.filter((p) => p.distance !== null && p.distance <= 2000).length,
      within3km: places.filter((p) => p.distance !== null && p.distance <= 3000).length,
    };

    return Response.json({ summary, places });
  } catch (error) {
    console.error("comp route error:", error);
    return Response.json({ error: "Something went wrong" }, { status: 500 });
  }
}