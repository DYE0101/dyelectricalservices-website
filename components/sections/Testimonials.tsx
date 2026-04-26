import { getPlaceData, type GoogleReview } from "@/lib/google-places";
import { TESTIMONIALS } from "@/lib/constants";

type ReviewItem = {
  name: string;
  suburb: string;
  rating: number;
  text: string;
  relativeTime?: string;
  source: "google" | "static";
};

export default async function Testimonials() {
  const placeData = await getPlaceData();

  const reviews: ReviewItem[] = placeData?.reviews.length
    ? placeData.reviews.map((r: GoogleReview) => ({
        name: r.authorName,
        suburb: r.relativeTime,
        rating: r.rating,
        text: r.text,
        source: "google" as const,
      }))
    : TESTIMONIALS.map((t) => ({
        name: t.name,
        suburb: t.suburb,
        rating: t.rating,
        text: t.text,
        source: "static" as const,
      }));

  const overallRating = placeData?.rating ?? 5.0;
  const totalRatings = placeData?.totalRatings ?? null;

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-gold text-xs tracking-widest uppercase font-medium mb-3">
            Client Reviews
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl text-charcoal gold-underline-center">
            What Our Clients Say
          </h2>

          {/* Overall rating row */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} filled={i < Math.round(overallRating)} />
              ))}
            </div>
            <span className="text-charcoal font-semibold text-lg">{overallRating.toFixed(1)}</span>
            {totalRatings && (
              <span className="text-text-mid text-sm">
                ({totalRatings} Google {totalRatings === 1 ? "review" : "reviews"})
              </span>
            )}
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.slice(0, 3).map((r, i) => (
            <div
              key={i}
              className="bg-off-white border border-light-gray p-8 relative flex flex-col"
            >
              {/* Quote mark */}
              <div className="text-gold text-6xl font-heading leading-none mb-4 select-none">&ldquo;</div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <StarIcon key={j} filled />
                ))}
              </div>

              <p className="text-text-dark text-sm leading-relaxed mb-6 italic flex-1">
                &ldquo;{r.text}&rdquo;
              </p>

              <div className="border-t border-light-gray pt-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-charcoal text-sm">{r.name}</p>
                  <p className="text-text-mid text-xs mt-0.5">{r.suburb}</p>
                </div>
                {r.source === "google" && <GoogleBadge />}
              </div>
            </div>
          ))}
        </div>

        {/* Footer link */}
        <div className="text-center mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          {placeData ? (
            <a
              href={`https://search.google.com/local/reviews?placeid=${process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID ?? ""}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-text-mid hover:text-gold text-sm transition-colors"
            >
              <GoogleBadge />
              <span>Read all our Google reviews</span>
              <span aria-hidden>→</span>
            </a>
          ) : (
            <p className="text-text-mid text-sm">
              ⭐ Find us on{" "}
              <a
                href="https://www.facebook.com/dyelectricalservices/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:underline"
              >
                Facebook
              </a>{" "}
              for more reviews
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

function StarIcon({ filled = true }: { filled?: boolean }) {
  return (
    <svg
      className={`w-4 h-4 ${filled ? "text-gold" : "text-light-gray"}`}
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
    </svg>
  );
}

function GoogleBadge() {
  return (
    <svg className="w-14 h-5" viewBox="0 0 56 20" fill="none" aria-label="Google">
      <text x="0" y="15" fontFamily="Arial, sans-serif" fontSize="13" fontWeight="bold">
        <tspan fill="#4285F4">G</tspan>
        <tspan fill="#EA4335">o</tspan>
        <tspan fill="#FBBC05">o</tspan>
        <tspan fill="#4285F4">g</tspan>
        <tspan fill="#34A853">l</tspan>
        <tspan fill="#EA4335">e</tspan>
      </text>
    </svg>
  );
}
