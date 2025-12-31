import { loadDicom } from './dicom/loadDicom';
import { renderImage } from './render/renderImage';

const fileInput = document.getElementById('fileInput') as HTMLInputElement;
const canvas = document.getElementById('canvas') as HTMLCanvasElement;
// const loadButton = document.getElementById('loadButton') as HTMLButtonElement;

// loadButton.addEventListener('click', async () => {
//   const file = fileInput.files?.[0];
//   console.log(file);
//   if (!file) return;

//   const image = await loadDicom(file);
//   renderImage(canvas, image);
// });

fileInput.addEventListener('change', async () => {
  const file = fileInput.files?.[0];
  console.log(file);
  if (!file) return;

  const image = await loadDicom(file);
  renderImage(canvas, image);
});
