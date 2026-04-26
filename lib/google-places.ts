import { unstable_cache } from "next/cache";

export type GoogleReview = {
  authorName: string;
  rating: number;
  text: string;
  relativeTime: string;
  profilePhotoUrl?: string;
};

export type PlaceInfo = {
  rating: number;
  totalRatings: number;
  reviews: GoogleReview[];
};

async function fetchPlaceData(): Promise<PlaceInfo | null> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!apiKey || !placeId) return null;

  try {
    const url =
      `https://maps.googleapis.com/maps/api/place/details/json` +
      `?place_id=${placeId}` +
      `&fields=rating,user_ratings_total,reviews` +
      `&reviews_sort=most_relevant` +
      `&key=${apiKey}`;

    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) return null;

    const data = await res.json();
    if (data.status !== "OK" || !data.result) return null;

    const { rating, user_ratings_total, reviews } = data.result;

    const mapped: GoogleReview[] = (reviews ?? [])
      .filter((r: GoogleReviewRaw) => r.text?.trim())
      .slice(0, 6)
      .map((r: GoogleReviewRaw) => ({
        authorName: r.author_name,
        rating: r.rating,
        text: r.text,
        relativeTime: r.relative_time_description,
        profilePhotoUrl: r.profile_photo_url,
      }));

    return {
      rating: rating ?? 5,
      totalRatings: user_ratings_total ?? 0,
      reviews: mapped,
    };
  } catch {
    return null;
  }
}

type GoogleReviewRaw = {
  author_name: string;
  rating: number;
  text: string;
  relative_time_description: string;
  profile_photo_url?: string;
};

// Cache for 1 hour — revalidated on next request after expiry
export const getPlaceData = unstable_cache(fetchPlaceData, ["google-place-data"], {
  revalidate: 3600,
});
