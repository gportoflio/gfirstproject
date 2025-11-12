
//HAMBURGER MENU//
const dropBtn = document.querySelector('.dropbtn');
const dropContent = document.querySelector('.dropdown-content');

dropBtn.addEventListener('click', () => {
  dropContent.classList.toggle('active');
});
window.addEventListener('click', (e) => {
  if (!e.target.closest('.dropdown')) {
    dropContent.classList.remove('active');
  }
});


//MAIL AREA//
const openPopup = document.getElementById('openPopup');
const closePopup = document.getElementById('closePopup');
const popupBg = document.getElementById('popupBg');

openPopup.addEventListener('click', () => {
  popupBg.style.display = 'flex';
});
closePopup.addEventListener('click', () => {
  popupBg.style.display = 'none';
});
popupBg.addEventListener('click', (e) => {
  if (e.target === popupBg) {
    popupBg.style.display = 'none';
  }
});

    
//PHOTOS FULL SIZE//
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const closeBtn = document.querySelector('.lightbox .close');

document.querySelectorAll('.overlay-btn button').forEach(button => {
  button.addEventListener('click', (e) => {
    const imgSrc = e.target.closest('.photo-item').querySelector('img').src;
    lightboxImg.src = imgSrc;
    lightbox.style.display = 'flex';
  });
});
closeBtn.addEventListener('click', () => {
  lightbox.style.display = 'none';
  lightboxImg.src = '';
});
lightbox.addEventListener('click', (e) => {
  if(e.target === lightbox) {
    lightbox.style.display = 'none';
    lightboxImg.src = '';
  }
});

