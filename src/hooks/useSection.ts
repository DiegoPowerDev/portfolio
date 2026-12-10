"use client";

import { useEffect, useState } from "react";

const SECTION_IDS = ["about", "experience", "featured", "projects", "skills", "contact"];

export default function useSection() {
  const [section, setSection] = useState("#about");

  useEffect(() => {
    const elements = SECTION_IDS.map((id) =>
      document.getElementById(id),
    ).filter(Boolean) as HTMLElement[];

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Buscamos la sección más visible
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id;
          setSection(`#${id}`);
        }
      },
      {
        // Ajusta estos valores según la altura de tu header
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return { section, setSection };
}
