(() => {
  const galleries = Array.from(document.querySelectorAll("[data-random-gallery]"));

  if (!galleries.length && !window.KahsiGameStats) {
    return;
  }

  const dialog = document.createElement("dialog");
  dialog.className = "gallery-lightbox";
  dialog.setAttribute("aria-label", "Photo viewer");
  dialog.innerHTML = `
    <p class="gallery-counter" aria-live="polite"></p>
    <button class="gallery-close" type="button" aria-label="Close image viewer">Close</button>
    <button class="gallery-arrow gallery-arrow-prev" type="button" aria-label="Previous image">&lsaquo;</button>
    <figure>
      <img alt="">
    </figure>
    <button class="gallery-arrow gallery-arrow-next" type="button" aria-label="Next image">&rsaquo;</button>
    <div class="gallery-thumbnails" aria-label="All album photos"></div>
    <div class="gallery-photo-actions">
      <button class="button primary gallery-save" type="button">Share / Save Photo</button>
      <a class="gallery-download" download hidden aria-hidden="true" tabindex="-1"></a>
    </div>
    <p class="mobile-save-instruction" role="status">On your phone, use Share / Save Photo or press and hold the image to save.</p>
  `;
  document.body.append(dialog);

  const lightboxImage = dialog.querySelector("img");
  const closeButton = dialog.querySelector(".gallery-close");
  const prevButton = dialog.querySelector(".gallery-arrow-prev");
  const nextButton = dialog.querySelector(".gallery-arrow-next");
  const saveButton = dialog.querySelector(".gallery-save");
  const counter = dialog.querySelector('.gallery-counter');
  const downloadLink = dialog.querySelector('.gallery-download');
  const thumbnails = dialog.querySelector('.gallery-thumbnails');
  const saveInstruction = dialog.querySelector('.mobile-save-instruction');
  let returnFocus;
  let activeImages = [];
  let activeIndex = 0;

  const shuffle = (items) => {
    const shuffled = [...items];

    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
    }

    return shuffled;
  };

  const filenameFromSrc = (src) => src.split("/").pop() || "kahsi-photo.jpg";

  const updateLightbox = () => {
    const image = activeImages[activeIndex];

    if (!image) {
      return;
    }

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    counter.textContent = `${activeIndex + 1} / ${activeImages.length}`;
    downloadLink.href = image.src;
    downloadLink.download = filenameFromSrc(image.src);
    saveInstruction.textContent = 'On your phone, use Share / Save Photo or press and hold the image to save.';
    thumbnails.querySelectorAll('button').forEach((button, index) => button.setAttribute('aria-pressed', String(index === activeIndex)));
  };

  const saveImage = async () => {
    const image = activeImages[activeIndex];
    if (!image || saveButton.disabled) return;
    saveButton.disabled = true;
    try {
      const response = await fetch(image.src);
      if (!response.ok) throw new Error('Photo unavailable');
      const blob = await response.blob();
      const file = new File([blob], filenameFromSrc(image.src), { type: blob.type || 'image/jpeg' });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: 'Kahsi Morgan photo' });
      } else {
        downloadLink.click();
        saveInstruction.textContent = 'Photo download started. On your phone, you can also press and hold the photo and choose Save Image.';
      }
    } catch (error) {
      if (error.name !== 'AbortError') saveInstruction.textContent = 'Unable to share this photo. Please press and hold the photo to save, or try again.';
    } finally {
      saveButton.disabled = false;
    }
  };

  const openLightbox = (images, index) => {
    returnFocus = document.activeElement;
    activeImages = images;
    thumbnails.replaceChildren();
    images.forEach((image, photoIndex) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', `View photo ${photoIndex + 1}`);
      const thumb = document.createElement('img');
      thumb.src = image.thumbnail || image.src;
      thumb.alt = '';
      thumb.loading = 'lazy';
      button.append(thumb);
      button.addEventListener('click', () => { activeIndex = photoIndex; updateLightbox(); });
      thumbnails.append(button);
    });
    activeIndex = index;
    updateLightbox();
    document.body.classList.add("gallery-lightbox-open");
    dialog.showModal();
    closeButton.focus();
  };

  const moveLightbox = (direction) => {
    activeIndex = (activeIndex + direction + activeImages.length) % activeImages.length;
    updateLightbox();
  };

  closeButton.addEventListener("click", () => dialog.close());
  prevButton.addEventListener("click", () => moveLightbox(-1));
  nextButton.addEventListener("click", () => moveLightbox(1));
  saveButton.addEventListener("click", saveImage);

  dialog.addEventListener("close", () => {
    document.body.classList.remove("gallery-lightbox-open");
    returnFocus?.focus();
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  window.addEventListener("keydown", (event) => {
    if (!dialog.open) {
      return;
    }

    if (event.key === "ArrowLeft") {
      moveLightbox(-1);
    }

    if (event.key === "ArrowRight") {
      moveLightbox(1);
    }
  });

  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-game-photo]');
    if (!trigger) return;
    const photos = window.KahsiGameStats?.photosForGame(trigger.dataset.gamePhoto);
    if (photos?.length) openLightbox(photos, Number(trigger.dataset.photoIndex) || 0);
  });

  galleries.forEach((gallery, galleryIndex) => {
    const showAllButton = gallery.parentElement.querySelector("[data-gallery-show-all]");
    const allFigures = Array.from(gallery.querySelectorAll("figure"));
    const galleryFigures = gallery.dataset.gallerySport === "basketball" ? allFigures : shuffle(allFigures);
    const defaultLimit = window.matchMedia("(max-width: 760px)").matches ? 3 : 6;
    const featuredSrc = window.kahsiFeaturedProfileImages?.[gallery.dataset.gallerySport];
    const matchingFeatured = (figure) => figure.querySelector("img")?.getAttribute("src") === featuredSrc;
    const figures = gallery.dataset.gallerySport !== "basketball" && featuredSrc && galleryFigures.length > defaultLimit
      ? galleryFigures.filter((figure) => !matchingFeatured(figure)).concat(galleryFigures.filter(matchingFeatured))
      : galleryFigures;
    const images = figures.map((figure) => figure.querySelector("img")).filter(Boolean).map(image => ({src: image.dataset.fullSrc || image.src, thumbnail: image.src, alt: image.alt}));
    const defaultCount = Math.min(defaultLimit, figures.length);

    figures.forEach((figure, index) => {
      gallery.append(figure);
      figure.hidden = index >= defaultCount;
      figure.tabIndex = 0;
      figure.setAttribute("role", "button");
      figure.setAttribute("aria-label", "Open photo");

      const openCurrentImage = () => openLightbox(images, figures.indexOf(figure));

      figure.addEventListener("click", openCurrentImage);
      figure.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openCurrentImage();
        }
      });
    });

    if (showAllButton && figures.length > defaultCount) {
      const collectionDialog = document.createElement('dialog');
      collectionDialog.className = 'highlights-dialog photo-gallery-dialog';
      collectionDialog.id = `photo-gallery-${galleryIndex}`;
      collectionDialog.setAttribute('aria-labelledby', `photo-gallery-title-${galleryIndex}`);
      collectionDialog.innerHTML = `<div class="highlights-dialog-header"><h2 id="photo-gallery-title-${galleryIndex}">Photo Gallery</h2><button class="button secondary" type="button" data-photos-close>Close</button></div><div class="photo-gallery-grid"></div>`;
      document.body.append(collectionDialog);
      const collectionGrid = collectionDialog.querySelector('.photo-gallery-grid');
      const collectionClose = collectionDialog.querySelector('[data-photos-close]');
      showAllButton.hidden = false;
      showAllButton.setAttribute('aria-haspopup', 'dialog');
      showAllButton.setAttribute('aria-controls', collectionDialog.id);
      showAllButton.addEventListener('click', () => {
        if (!collectionGrid.childElementCount) {
          images.forEach((image, index) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.setAttribute('aria-label', `Open photo ${index + 1}: ${image.alt}`);
            button.setAttribute('aria-haspopup', 'dialog');
            const preview = document.createElement('img');
            preview.src = image.thumbnail;
            preview.alt = image.alt;
            preview.loading = 'lazy';
            button.append(preview);
            button.addEventListener('click', () => openLightbox(images, index));
            collectionGrid.append(button);
          });
        }
        collectionDialog.showModal();
        collectionDialog.scrollTop = 0;
        document.body.classList.add('photo-gallery-open');
        collectionClose.focus();
      });
      collectionClose.addEventListener('click', () => collectionDialog.close());
      collectionDialog.addEventListener('click', event => {
        if (event.target !== collectionDialog) return;
        const bounds = collectionDialog.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) collectionDialog.close();
      });
      collectionDialog.addEventListener('close', () => {
        document.body.classList.remove('photo-gallery-open');
        showAllButton.focus({preventScroll:true});
      });
    }
  });
})();
