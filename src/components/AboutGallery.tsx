// src/components/HeroGallery.tsx
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/css/image-gallery.css";
import "../styles/gallery.css";

type Item = { original: string; thumbnail?: string; originalAlt?: string };

export default function HeroGallery({ items }: { items: Item[] }) {
  return (
    <ImageGallery
      items={items}
      showThumbnails={false}
      showPlayButton={false}
      showFullscreenButton={false}
      showNav={true}
      autoPlay={true}
      infinite={true}
      slideInterval={4500}   // ← auto-scroll timer (ms)
      slideDuration={550}    // ← transition speed (ms)
      lazyLoad={true}
      additionalClass="ld-gallery"
    />
  );
}
