export default function About() {
  return (
    <div className="container py-5 my-5">
      <div className="row align-items-center">
        {/* Left Column: Elegant Typography Header */}
        <div className="col-md-5 mb-4 mb-md-0">
          <p className="text-uppercase tracking-widest text-secondary small mb-2" style={{ letterSpacing: '2px' }}>
            Our Philosophy
          </p>
          <h2 className="display-5 font-monospace text-dark fw-bold">
            Behind Closed Doors
          </h2>
          <div className="my-4 bg-dark opacity-25" style={{ width: '40px', height: '2px' }}></div>
        </div>

        {/* Right Column: The Story */}
        <div className="col-md-7 text-muted fs-5 lh-lg">
          <p className="mb-4">
            Born out of a passion for rare, historic vintages, Grace's Secret offers an unparalleled sanctuary for the discerning palate. We operate entirely on an invitation-only basis to preserve the intimacy and absolute discretion of our cellar.
          </p>
          <p>
            Here, time slows down. Every bottle tells a story of a specific soil, a dedicated artisan, and a perfect year. Our master sommeliers curate bespoke journeys tailored precisely to your taste, ensuring an unforgettable sensory experience.
          </p>
        </div>
      </div>
    </div>
  );
}