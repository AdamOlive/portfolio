"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { colors, animations } from "@/constants/theme";

// Utility function to add ImageKit transformations
const optimizeImageUrl = (url: string, width = 800) => {
  // Check if it's an ImageKit URL
  if (url.includes("ik.imagekit.io")) {
    // Only add transformation if not already present
    return url.includes("?tr=") ? url : `${url}?tr=w-${width},q-70`;
  }
  return url;
};

export default function Photography() {
  const [images, setImages] = useState<any[]>([]);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await fetch("/api/photos");
        const imageData = await response.json();

        if (Array.isArray(imageData)) {
          const optimizedImages = imageData.map((img) => ({
            ...img,
            url: optimizeImageUrl(img.url),
          }));
          setImages(optimizedImages);
        } else {
          throw new Error("Invalid image data received");
        }
      } catch (error) {
        console.error("Error fetching images:", error);
        // Fallback to known images if API fails
        const baseUrl = "https://ik.imagekit.io/adam28";
        const fallbackImages = [
          { url: `${baseUrl}/StLucia.jpg` },
          { url: `${baseUrl}/Strasbourg.jpg` },
          { url: `${baseUrl}/Curacao.jpg` },
        ].map((img) => ({ ...img, url: optimizeImageUrl(img.url) }));
        setImages(fallbackImages);
      }
    };

    fetchImages();
  }, []);

  return (
    <div className='min-h-screen bg-[#1a1a1a] text-white p-8'>
      <h1 className='text-4xl font-bold mb-8'>Photography</h1>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {images.map((img, index) => (
          <div
            key={img.fileId || index}
            className={`relative aspect-[4/3] overflow-hidden rounded-lg ${animations.medium} hover:transform hover:scale-[1.02]`}
          >
            <Image
              src={img.url}
              alt={img.name || `Photography ${index + 1}`}
              fill
              className='object-cover'
              sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
              loading='lazy'
            />
          </div>
        ))}
      </div>
    </div>
  );
}
