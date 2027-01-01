export const viewer = document.querySelector<HTMLDialogElement>('dialog.guide-image')!;
const preview = viewer.querySelector('img')!;
export function openImage(image: HTMLImageElement) {
  preview.src = image.currentSrc || image.src;
  preview.alt = image.alt;
  viewer.querySelector('#image-caption')!.textContent = image.closest('figure')?.querySelector('figcaption')?.textContent || image.alt;
  viewer.showModal();
  preview.parentElement!.scrollTo(0, 0);
}
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
