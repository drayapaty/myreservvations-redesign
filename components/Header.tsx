import Link from "next/link";

type HeaderProps = {
  withHero?: boolean;
  children?: React.ReactNode;
};

export function Header({ withHero = false, children }: HeaderProps) {
  return (
    <header className={`mr-header ${withHero ? "mr-header-bg" : ""}`}>
      <div className="mr-header-top">
        <div className="mr-logo-block">
          <Link href="/">
            <img
              className="mr-logo"
              src="https://a-us.storyblok.com/f/1016730/1915x319/40860172d3/my-reservations-logo_1.svg"
              alt="My Reservations"
            />
          </Link>
        </div>
        <nav className="mr-nav">
          <Link href="/support">
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
              <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
            Support
          </Link>
          <Link href="/bookings">
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l7-3 7 3z" />
            </svg>
            My Bookings
          </Link>
          <div className="mr-currency">
            USD ${" "}
            <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
          <a href="tel:+18883898640" className="mr-phone">
            <svg fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
            </svg>
            1-888-389-8640
          </a>
        </nav>
      </div>
      {children}
    </header>
  );
}
