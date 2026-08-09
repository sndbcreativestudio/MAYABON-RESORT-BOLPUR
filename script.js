/**
 * MAYABON RESORT BOLPUR - OFFICIAL JAVASCRIPT
 * Handles mobile menu navigation, booking modal, gallery lightbox,
 * smooth scrolling, and WhatsApp inquiry formatting.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. STICKY HEADER & SCROLL BEHAVIOR
  const siteHeader = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      siteHeader?.classList.add('scrolled');
    } else {
      siteHeader?.classList.remove('scrolled');
    }
  });

  // 2. MOBILE NAVIGATION MENU
  const mobileToggle = document.querySelector('.mobile-nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const isExpanded = navLinks.classList.contains('active');
      mobileToggle.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
      mobileToggle.innerHTML = isExpanded ? '✕' : '☰';
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        if (mobileToggle) mobileToggle.innerHTML = '☰';
      });
    });
  }

  // 3. BOOK A STAY MODAL CONTROLS
  const modalBackdrop = document.getElementById('bookingModal');
  const openModalBtns = document.querySelectorAll('.trigger-booking-modal');
  const closeModalBtn = document.querySelector('.modal-close-btn');
  const bookingForm = document.getElementById('bookingInquiryForm');

  function openBookingModal() {
    if (modalBackdrop) {
      modalBackdrop.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeBookingModal() {
    if (modalBackdrop) {
      modalBackdrop.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openBookingModal();
    });
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeBookingModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) {
        closeBookingModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop?.classList.contains('active')) {
      closeBookingModal();
    }
  });

  // 4. WHATSAPP FORM SUBMISSION FORMATTER
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const guestName = document.getElementById('modalName')?.value || 'Valued Guest';
      const guestPhone = document.getElementById('modalPhone')?.value || '';
      const checkIn = document.getElementById('modalCheckIn')?.value || 'Flexible';
      const checkOut = document.getElementById('modalCheckOut')?.value || 'Flexible';
      const guestsCount = document.getElementById('modalGuests')?.value || '1-2 Guests';
      const messageNotes = document.getElementById('modalMessage')?.value || '';

      const waText = `Hello Mayabon Resort Bolpur! 🌿%0A%0AI would like to inquire about room availability:%0A%0A👤 *Name:* ${encodeURIComponent(guestName)}%0A📞 *Phone:* ${encodeURIComponent(guestPhone)}%0A📅 *Check-in:* ${encodeURIComponent(checkIn)}%0A📅 *Check-out:* ${encodeURIComponent(checkOut)}%0A👨‍👩‍👧‍👦 *Guests:* ${encodeURIComponent(guestsCount)}%0A📝 *Notes:* ${encodeURIComponent(messageNotes)}%0A%0APlease confirm availability and rates for our stay. Thank you!`;

      const whatsappURL = `https://wa.me/917595899421?text=${waText}`;
      
      closeBookingModal();
      window.open(whatsappURL, '_blank', 'noopener,noreferrer');
    });
  }

  // 5. GALLERY LIGHTBOX PREVIEW
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.querySelector('.lightbox-close');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (img && lightboxModal && lightboxImg) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt || 'Mayabon Resort Gallery Photo';
        lightboxModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  if (lightboxClose && lightboxModal) {
    lightboxClose.addEventListener('click', () => {
      lightboxModal.classList.remove('active');
      document.body.style.overflow = '';
    });

    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        lightboxModal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // Set default min check-in date to today
  const checkInInput = document.getElementById('modalCheckIn');
  if (checkInInput) {
    const today = new Date().toISOString().split('T')[0];
    checkInInput.setAttribute('min', today);
  }
});
