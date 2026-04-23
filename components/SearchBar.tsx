import Link from "next/link";

type SearchBarProps = {
  destination?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
};

export function SearchBar({
  destination = "Miami Beach, Florida",
  checkIn = "Fri, Sep 4",
  checkOut = "Mon, Sep 7",
  guests = "2 Adults · 1 Room",
}: SearchBarProps) {
  return (
    <div className="mr-search-wrap">
      <div className="mr-search">
        <div className="mr-search-field">
          <div className="mr-search-icon">
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </div>
          <div>
            <div className="mr-search-label">Destination</div>
            <div className="mr-search-value">{destination}</div>
          </div>
        </div>
        <div className="mr-search-field">
          <div className="mr-search-icon">
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </div>
          <div>
            <div className="mr-search-label">Check-in</div>
            <div className="mr-search-value">{checkIn}</div>
          </div>
        </div>
        <div className="mr-search-field">
          <div className="mr-search-icon">
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </div>
          <div>
            <div className="mr-search-label">Check-out</div>
            <div className="mr-search-value">{checkOut}</div>
          </div>
        </div>
        <div className="mr-search-field">
          <div className="mr-search-icon">
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
              <circle cx="9" cy="7" r="4" />
            </svg>
          </div>
          <div>
            <div className="mr-search-label">Guests</div>
            <div className="mr-search-value">{guests}</div>
          </div>
        </div>
        <Link href="/hotels" className="mr-search-btn">
          <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          Search
        </Link>
      </div>
    </div>
  );
}
