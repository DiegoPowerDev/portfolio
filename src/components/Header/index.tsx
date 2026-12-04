"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import useSection from "@/hooks/useSection";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface MenuItem {
  title: string;
  url: string;
}

const menuOptions: MenuItem[] = [
  { title: "About", url: "#about" },
  { title: "Experience", url: "#experience" },
  { title: "SaaS", url: "#featured" },
  { title: "Skills", url: "#skills" },
  { title: "Contact", url: "#contact" },
];

export default function Header() {
  const { section, setSection } = useSection();
  const [open, setOpen] = useState(false);

  const handleNavClick = (url: string) => {
    setSection(url);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-800/80 bg-[#0B0E12]/50 backdrop-blur-sm">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-4">
        {/* Logo / Name (opcional) */}
        <div className="w-full h-full flex items-center justify-center">
          <Image
            src="/holidays.webp"
            alt="holidays logo"
            className="object-contain z-10 w-full h-full"
            fetchPriority="high"
            width={100}
            height={100}
          />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-8">
            {menuOptions.map((item) => (
              <li key={item.url}>
                <a
                  style={{
                    textShadow:
                      section === item.url
                        ? item.url === "#featured"
                          ? "0px 5px 10px #facc15"
                          : "0px 5px 10px #a3e635"
                        : "none",
                  }}
                  href={item.url}
                  onClick={() => setSection(item.url)}
                  className={cn(
                    "font-bold outline-none hover:underline py-4 transition-colors",
                    section === item.url && "text-lime-400",
                    item.url === "#featured" &&
                      section === item.url &&
                      "text-yellow-400",
                  )}
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Hamburger + Sheet */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-white hover:bg-white/10 focus:outline-none"
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </SheetTrigger>

          <SheetContent
            side="right"
            className="w-[280px] sm:w-[320px] bg-[#0B0E12] border-neutral-800 text-white p-0"
          >
            <SheetHeader className="px-6 pt-6 pb-4 border-b border-neutral-800">
              <SheetTitle className="text-left text-white text-lg font-semibold">
                Diego <span className="text-lime-400">Torres</span>
              </SheetTitle>
            </SheetHeader>

            <nav className="flex flex-col gap-1 p-4">
              {menuOptions.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  style={{
                    textShadow:
                      section === item.url
                        ? item.url === "#featured"
                          ? "0px 2px 20px #facc15"
                          : "0px 2px 20px #a3e635"
                        : "none",
                  }}
                  onClick={() => handleNavClick(item.url)}
                  className={cn(
                    "px-4 py-3 text-base font-medium rounded-lg transition-colors",
                    section === item.url
                      ? " text-lime-400"
                      : "text-neutral-300 hover:bg-white/10 hover:text-white",
                    item.url === "#featured" &&
                      section === item.url &&
                      "text-yellow-500",
                  )}
                >
                  {item.title}
                </a>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
