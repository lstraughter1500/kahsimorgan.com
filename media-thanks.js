(() => {
  // Add partners here once; both sport profiles and highlights pages share this section.
  const gbrewLogos = ['assets/media-partners/gbrewinfocus-heart.png', 'assets/media-partners/gbrewinfocus-camera.png'];
  const gbrewLogo = gbrewLogos[Math.floor(Math.random() * gbrewLogos.length)];
  const partners = [
    { name: 'gbrewinfocus', logo: gbrewLogo, invertLogo: gbrewLogo.includes('-camera.'), url: 'https://www.instagram.com/gbrewinfocus/' },
    { name: 'Country Roads Hoops', logo: 'assets/media-partners/country-roads-hoops.png', url: 'https://www.instagram.com/countryroadhoops?rpxt=MTBudzNhYmU3NmhqaQ==' },
    { name: 'Pizzographyy', logo: 'assets/media-partners/pizzographyy.png', url: 'https://www.instagram.com/pizzographyy?psln=MWo1aTI2MmdybmUzcQ%3D%3D' },
    { name: 'Haus Media', logo: 'assets/media-partners/haus-media.png', url: 'https://www.facebook.com/share/1DWEiRPz4A/?mibextid=wwXIfr' },
    { name: 'Hurricane Media', logo: 'assets/media-partners/hurricane-media.png', url: 'https://www.facebook.com/share/1FSC4wUxdm/?mibextid=wwXIfr' },
    { name: "Le'quan Lee Photography", logo: 'assets/media-partners/lequan-lee-photography.png', url: 'https://www.facebook.com/share/19Hh1xZXpj/?mibextid=wwXIfr' },
    { name: 'Petersen Photography', logo: 'assets/media-partners/petersen-photography.png', url: 'https://www.facebook.com/share/1Bp5yGcCfn/?mibextid=wwXIfr' },
    { name: "Steve's Sports", logo: 'assets/media-partners/steves-sports.png', url: 'https://www.facebook.com/share/1Ges1Tzymb/?mibextid=wwXIfr' },
    { name: 'Treehouse Photography', logo: 'assets/media-partners/treehouse-photography.png', url: 'https://www.facebook.com/share/19vqSXzGYs/?mibextid=wwXIfr' }
  ];
  // Keep the carousel and popup alphabetical as new partners are added.
  partners.sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));

  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);

  const partnerCard = (partner) => partner.url ? `
    <a class="thanks-partner thanks-partner-link" href="${escapeHTML(partner.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(partner.name)} ${partner.url.includes('instagram.com/') ? 'Instagram' : 'Facebook'} page (opens in a new tab)">
      <span class="thanks-logo"><img src="${escapeHTML(partner.logo)}"${partner.invertLogo ? ' style="filter:invert(1)"' : ''} alt="" loading="lazy"></span>
      <span class="thanks-partner-name">${escapeHTML(partner.name)}</span>
    </a>
  ` : `
    <figure class="thanks-partner">
      <div class="thanks-logo"><img src="${escapeHTML(partner.logo)}"${partner.invertLogo ? ' style="filter:invert(1)"' : ''} alt="" loading="lazy"></div>
      <figcaption>${escapeHTML(partner.name)}</figcaption>
    </figure>
  `;
  // The same selected logo appears throughout this visit; both have equal odds on reload.
  const carouselCards = partners.map(partnerCard).join('');
  const repeatedCards = carouselCards.replaceAll('<a class=', '<a tabindex="-1" class=');

  document.querySelectorAll('[data-media-thanks]').forEach((container) => {
    container.innerHTML = `
      <section class="media-thanks" id="media-thanks" aria-labelledby="media-thanks-title">
        <div class="thanks-intro">
          <div>
            <p class="thanks-eyebrow">With appreciation // Photo &amp; Film</p>
            <h2 id="media-thanks-title">Behind <span>the lens.</span></h2>
          </div>
          <p class="thanks-copy">Thank you to the photographers and videographers who capture the work, the energy, and the moments that tell Kahsi’s story.</p>
        </div>
        <div class="thanks-carousel" aria-label="Photographers and videographers">
          <span class="thanks-track">
            <span class="thanks-track-group">${carouselCards}</span>
            <span class="thanks-track-group" aria-hidden="true">${repeatedCards}</span>
          </span>
        </div>
        <div class="thanks-controls">
          <span>Tap a logo to visit their page.</span>
          <button class="thanks-view-all thanks-motion" type="button" data-thanks-open aria-haspopup="dialog">View all photographers</button>
          <button class="thanks-motion" type="button" data-thanks-motion aria-pressed="false">Pause motion</button>
        </div>
        <p class="thanks-signoff">Your talent helps bring every moment to life. Thank you.</p>
        <dialog class="highlights-dialog thanks-dialog" aria-labelledby="thanks-dialog-title">
          <div class="highlights-dialog-header">
            <h2 id="thanks-dialog-title">Photographers &amp; Videographers</h2>
            <button class="button secondary" type="button" data-thanks-close autofocus>Close</button>
          </div>
          <div class="thanks-logos">${partners.map(partnerCard).join('')}</div>
        </dialog>
      </section>
    `;

    const section = container.querySelector('.media-thanks');
    const opener = section.querySelector('[data-thanks-open]');
    const dialog = section.querySelector('dialog');
    const motion = section.querySelector('[data-thanks-motion]');
    motion.addEventListener('click', () => {
      const paused = section.classList.toggle('thanks-paused');
      motion.setAttribute('aria-pressed', String(paused));
      motion.textContent = paused ? 'Resume motion' : 'Pause motion';
    });
    opener.addEventListener('click', () => {
      dialog.showModal();
      section.classList.add('thanks-modal-open');
      document.body.classList.add('thanks-dialog-open');
    });
    section.querySelector('[data-thanks-close]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => {
      section.classList.remove('thanks-modal-open');
      document.body.classList.remove('thanks-dialog-open');
      opener.focus();
    });
  });
})();
