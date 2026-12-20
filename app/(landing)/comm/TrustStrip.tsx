const metrics = [
  { value: "01", label: "One flexible platform" },
  { value: "24/7", label: "Space on your schedule" },
  { value: "100%", label: "Business-first thinking" },
  { value: "∞", label: "Ways to make space work" },
];

export default function TrustStrip() {
  return (
    <section className="border-y border-black/[.07] bg-purple-500">
      <div className="container-shell grid grid-cols-2 lg:grid-cols-4">
        {metrics.map((item) => (
          <div
            key={item.label}
            className={[
              "border-white/40 px-4 py-6 text-center sm:px-6 sm:py-8",
              // 2-column layout (mobile + tablet): vertical line after left column, horizontal line under first row
              "[&:nth-child(odd)]:border-r [&:nth-child(-n+2)]:border-b",
              // 4-column layout (desktop): line after every item except the last, no row line
              "lg:border-r lg:last:border-r-0 lg:[&:nth-child(-n+2)]:border-b-0",
              // left-align on desktop, flush with the container edge
              "lg:text-left lg:first:pl-0",
            ].join(" ")}
          >
            <p className="text-2xl font-semibold tracking-[-.06em] text-white sm:text-3xl lg:text-4xl">
              {item.value}
            </p>
            <p className="mt-1.5 text-xs text-white/90 sm:text-sm">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}