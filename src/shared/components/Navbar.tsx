"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Link from "next/link";

const navLink = [
  {
    id: 1,
    name: "Home",
    link: "#Hero",
  },
  {
    id: 2,
    name: "Observatory",
    link: "#Observatory",
  },
  {
    id: 3,
    name: "Our Solar System",
    link: "#Solar-System",
  },
  {
    id: 4,
    name: "About",
    link: "#About",
  },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header>
      <div className={`navbar ${scrolled ? "scrolled" : "not-scrolled"}`}>
        <div className="logo">
          <Image
            src={"/assets/logo.png"}
            alt={"Celestia"}
            width={30}
            height={30}
          />
          <Link href="#Hero" className="gradient-clr">
            Celestia
          </Link>
        </div>

        <nav className="hidden lg:block">
          <ul className="flex gap-10">
            {navLink.map((item) => (
              <li key={item.id} className="group relative">
                <Link href={item.link}>
                  <span className="nav-link">{item.name}</span>
                  <span className="underlined-animation" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href=""
          className="text-[#B4B9CC] transition-transform duration-300 hover:scale-105 hover:text-[#E6E9F2]"
        >
          <div>
            <span className="text-accent cursor-pointer">
              Become an Observer
            </span>
          </div>
        </a>
      </div>
    </header>
  );
};

export default Navbar;
