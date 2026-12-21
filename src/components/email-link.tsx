"use client";

import { ReactNode, useState } from "react";

const DOMAIN = ["bristolsta", "com"];

/**
 * A mailto link whose address never appears in the page's HTML, to avoid
 * appearing in email scrapers and other fun things.
 */
export default function EmailLink({
  user,
  children,
  className,
}: {
  /** The part of the address before the @, e.g. "president". */
  user: string;
  children: ReactNode;
  className?: string;
}) {
  const [href, setHref] = useState("/contact-us");
  const reveal = () => {
    const address = `mailto:${user}@${DOMAIN.join(".")}`;
    setHref(address);
    return address;
  };

  return (
    <a
      href={href}
      className={className}
      onMouseEnter={reveal}
      onFocus={reveal}
      onTouchStart={reveal}
      onClick={(e) => {
        e.preventDefault();
        window.location.href = reveal();
      }}
    >
      {children}
    </a>
  );
}
