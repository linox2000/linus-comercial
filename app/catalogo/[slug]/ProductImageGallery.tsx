
"use client";

import { useState } from "react";
import ProductImageZoom from "./ProductImageZoom";
import styles from "./page.module.css";

type ProductImageGalleryProps = {
  images: string[];
  alt: string;
};

export default function ProductImageGallery({
  images,
  alt,
}: ProductImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(images[0]);

  if (images.length === 0) {
    return null;
  }

  return (
    <div className={styles.gallery}>
      {images.length > 1 && (
        <div className={styles.thumbnailList}>
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setSelectedImage(image)}
              className={`${styles.thumbnailButton} ${
                selectedImage === image ? styles.selectedThumbnail : ""
              }`}
              aria-label={`Ver fotografia ${index + 1}`}
              aria-pressed={selectedImage === image}
            >
              <img
                src={image}
                alt={`${alt} - fotografia ${index + 1}`}
              />
            </button>
          ))}
        </div>
      )}

      <div className={styles.galleryMain}>
        <ProductImageZoom
          src={selectedImage}
          alt={alt}
        />
      </div>
    </div>
  );
}
