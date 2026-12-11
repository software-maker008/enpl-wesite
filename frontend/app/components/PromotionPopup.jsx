
"use client";

import { useEffect, useState } from "react";

export default function PromotionPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem(
      "entimehr-promotion-dismissed"
    );

    if (!dismissed) {
      setIsOpen(true);
    }
  }, []);

  const closePopup = () => {
    sessionStorage.setItem(
      "entimehr-promotion-dismissed",
      "true"
    );
    setIsOpen(false);
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closePopup();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[99999] flex items-center
                 justify-center bg-black/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="EN-TIME HR Promotion"
      onClick={closePopup}
    >
      <div
        className="relative w-full max-w-[800px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={closePopup}
          aria-label="Close promotion"
          autoFocus
          className="absolute -right-2 -top-3 z-10
                     flex h-10 w-10 items-center
                     justify-center rounded-full
                     bg-white text-2xl font-bold
                     text-black shadow-lg
                     hover:bg-gray-200"
        >
          &times;
        </button>

        {/* Clickable Promotional Image */}
        <a
          href="https://entimehr.com/"
          target="_blank"
          rel="noopener noreferrer"
          onClick={closePopup}
          className="block"
        >
          <img
            src="/entimehr-promotion.webp"
            alt="Discover EN-TIME HR - Employee Management Software"
            className="mx-auto block h-auto w-full
                       max-h-[85vh] rounded-lg
                       object-contain shadow-2xl"
          />
        </a>
      </div>
    </div>
  );
}
