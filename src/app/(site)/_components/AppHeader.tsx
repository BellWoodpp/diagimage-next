import Link from "next/link";

export default function AppHeader() {
  return (
    <header className="header">
      <Link className="brand" href="/">
        <img
          className="brand-logo"
          src="https://r2bucket.diagimage.com/logo/diagimage.ico"
          alt="diagimage logo"
          loading="lazy"
        />
        <div>
          <p className="brand-title">diagimage</p>
          <p className="brand-tagline">Precision image diagnostics for every clinical team</p>
        </div>
      </Link>
      <nav className="nav">
        <Link className="nav-link" href="/">
          Home
        </Link>
        <Link className="nav-link" href="/diage">
          Upload Center
        </Link>
      </nav>
    </header>
  );
}
