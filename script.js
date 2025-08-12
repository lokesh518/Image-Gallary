function filterImages(category) {
  const images = document.querySelectorAll('.gallery .image');
  images.forEach(img => {
    if (category === 'all' || img.classList.contains(category)) {
      img.style.display = 'block';
    } else {
      img.style.display = 'none';
    }
  });
}

let currentIndex = 0;
let imageElements = [];

function openLightbox(imgElement) {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  imageElements = Array.from(document.querySelectorAll('.gallery img'));
  currentIndex = imageElements.indexOf(imgElement);
  lightboxImg.src = imgElement.src;
  lightbox.style.display = 'flex';
}

function closeLightbox() {
  document.getElementById('lightbox').style.display = 'none';
}

function changeImage(direction) {
  currentIndex += direction;
  if (currentIndex < 0) currentIndex = imageElements.length - 1;
  if (currentIndex >= imageElements.length) currentIndex = 0;
  document.getElementById('lightbox-img').src = imageElements[currentIndex].src;
}