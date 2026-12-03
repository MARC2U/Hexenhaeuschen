"use client";

import { useRef, useState } from "react";

export default function TownGallery({ children }) {
  const dialog = useRef(null);
  const [photo, setPhoto] = useState(null);

  function openPhoto(event) {
    const image = event.target
      .closest(".town-gallery button")
      ?.querySelector("img");
    if (!image) return;

    setPhoto({ src: image.currentSrc || image.src, alt: image.alt });
    dialog.current.showModal();
  }

  return (
    <section
      id="ortsgalerie"
      aria-labelledby="ortsgalerie-titel"
      onClick={openPhoto}
    >
      {children}
      <dialog ref={dialog} id="ortsfoto" aria-labelledby="ortsfoto-titel">
        <form method="dialog">
          <button type="submit" className="button">
            Schließen
          </button>
        </form>
        <figure>
          {photo && <img src={photo.src} alt={photo.alt} />}
          <figcaption id="ortsfoto-titel">{photo?.alt}</figcaption>
        </figure>
      </dialog>
    </section>
  );
}
