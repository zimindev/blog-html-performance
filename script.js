document.querySelector('#load').addEventListener('click', () => {
  document.querySelectorAll('img[data-src]').forEach((img) => {
    img.src = img.dataset.src;
  });
});
