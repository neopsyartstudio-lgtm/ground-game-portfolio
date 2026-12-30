'use strict';

// Only the selected film plays. Playback always begins with a user action.
const videos = [...document.querySelectorAll('video')];
videos.forEach(video => video.addEventListener('play', () => {
  videos.forEach(other => { if (other !== video) other.pause(); });
}));

const gallery = [...document.querySelectorAll('[data-gallery]')];
const lightbox = document.querySelector('.lightbox');
const fullImage = lightbox.querySelector('.lightbox-image');
const caption = document.querySelector('#lightbox-caption');
let current = 0;
let opener = null;

function showImage(index) {
  current = (index + gallery.length) % gallery.length;
  const link = gallery[current];
  fullImage.src = link.href;
  fullImage.alt = link.querySelector('img').alt;
  caption.textContent = `${current + 1} / ${gallery.length} — ${link.dataset.caption}`;
}

gallery.forEach((link, index) => link.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || typeof lightbox.showModal !== 'function') return;
  event.preventDefault();
  opener = link;
  showImage(index);
  lightbox.showModal();
}));

lightbox.querySelector('.close-lightbox').addEventListener('click', () => lightbox.close());
lightbox.querySelector('.gallery-prev').addEventListener('click', () => showImage(current - 1));
lightbox.querySelector('.gallery-next').addEventListener('click', () => showImage(current + 1));
lightbox.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showImage(current + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
lightbox.addEventListener('click', event => {
  if (event.target !== lightbox) return;
  const rect = lightbox.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) lightbox.close();
});
lightbox.addEventListener('close', () => opener?.focus());
