import type { DicomImage } from '../dicom/loadDicom';

export function renderImage(canvas: HTMLCanvasElement, image: DicomImage) {
  canvas.width = image.width;
  canvas.height = image.height;

  const ctx = canvas.getContext('2d');
  console.log(ctx);
  if (!ctx) return;

  const imageData = ctx.createImageData(image.width, image.height);

  // Simple normalization
  let max = 0;
    for (let i = 0; i < image.pixelData.length; i++) {
    if (image.pixelData[i] > max) {
        max = image.pixelData[i];
    }
    }


  for (let i = 0; i < image.pixelData.length; i++) {
    const value = (image.pixelData[i] / max) * 255;
    const index = i * 4;

    imageData.data[index] = value;
    imageData.data[index + 1] = value;
    imageData.data[index + 2] = value;
    imageData.data[index + 3] = 255;
  }

  ctx.putImageData(imageData, 0, 0);
}
