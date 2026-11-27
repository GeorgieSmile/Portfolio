"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@/components/Lightbox";

type GalleryImage = {
  src: string;
  alt: string;
};

// The three winning-team photos: a small thumbnail beside its caption on phones, one row of three above that.

function CampPhoto({
  img,
  index,
  onClick,
}: {
  img: GalleryImage;
  index: number;
  onClick: () => void;
}) {
  return (
    <figure className="flex gap-4 items-start sm:block">
      <button
        type="button"
        onClick={onClick}
        data-reveal="shutter"
        style={{ "--i": index } as React.CSSProperties}
        className="group relative block w-2/5 shrink-0 sm:w-full aspect-[3/2] overflow-hidden bg-surface cursor-zoom-in"
        aria-label={`Enlarge: ${img.alt}`}
      >
        <Image
          src={img.src}
          alt={img.alt}
          fill
          // Three photos only: load them with the page so a quick scroll never meets an empty frame
          loading="eager"
          sizes="(min-width: 640px) 30vw, 40vw"
          className="object-cover brightness-[0.85] group-hover:brightness-100"
        />
      </button>
      <figcaption className="text-small text-muted sm:mt-3 max-w-[48ch]">{img.alt}</figcaption>
    </figure>
  );
}

export default function CampGallery({ images }: { images: GalleryImage[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  return (
    <>
      <div className="grid sm:grid-cols-3 gap-x-[var(--gutter)] gap-y-6 sm:gap-y-10">
        {images.map((img, i) => (
          <CampPhoto key={img.src} img={img} index={i} onClick={() => setActiveIndex(i)} />
        ))}
      </div>
      <Lightbox
        items={images}
        index={activeIndex}
        onIndex={setActiveIndex}
        onClose={() => setActiveIndex(null)}
        label="Enlarged photo"
      />
    </>
  );
}
