"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Header = () => {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Home" },
    { href: "/my-library", label: "My Library" },
  ];

  return (
    <div className="container">
      <div className="navbar">
        <div className="nav-brand">
          <Link href="/">
            <h1>Book Tracker</h1>
          </Link>
        </div>
        <div className="nav-links">
          {links.map((link) => {
            const isActive =
              pathname === link.href ||
              (pathname.startsWith(link.href) && link.href !== "/");

            return (
              <Link
                key={link.href}
                href={link.href}
                className={isActive ? "active-link" : ""}
              >
                <label>{link.label}</label>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Header;
