import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/css/image-gallery.css";
import "../styles/gallery.css";

// type Item = { original: string; thumbnail: string; originalAlt?: string };
type Item = {
  original: string;
  thumbnail: string;
  originalAlt?: string;
  description?: string; // enable captions
};

export default function ProjectGallery({ items }: { items: Item[] }) {
  return (
    <ImageGallery
      items={items}
      showPlayButton={false}
      showFullscreenButton={true}
      showNav={true}
      showThumbnails={true}
      lazyLoad={true}
      thumbnailPosition="bottom"
      additionalClass="ld-gallery"
    />
  );
}