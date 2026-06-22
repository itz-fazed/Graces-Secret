export default function Home() {
  return (
    <div className="container text-center py-5 my-5">
      {/* Small luxury accent subtitle */}
      <p className="text-uppercase tracking-widest text-secondary small mb-2" style={{ letterSpacing: '3px' }}>
        Est. 2026 • Private Lounge
      </p>
      
      {/* Main Hero Header */}
      <h1 className="display-2 font-monospace text-dark fw-bold mb-4">
        Grace's Secret
      </h1>
      
      {/* Elegant Divider Line */}
      <div className="mx-auto my-4 bg-dark opacity-25" style={{ width: '60px', height: '2px' }}></div>
      
      {/* Subtext */}
      <p className="lead text-muted mx-auto mb-5 fs-4" style={{ maxWidth: '600px' }}>
        An ultra-exclusive space dedicated to rare vintages, meticulous sommelier pairings, and absolute discretion.
      </p>

      {/* Luxury Call-To-Action Button */}
      <div>
        <button className="btn btn-outline-dark btn-lg rounded-0 px-4 py-3 font-monospace text-uppercase fs-6">
          Request An Invitation
        </button>
      </div>
    </div>
  );
}