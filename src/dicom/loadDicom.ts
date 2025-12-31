import dicomParser from 'dicom-parser';

export interface DicomImage {
  width: number;
  height: number;
  pixelData: Uint16Array;
}

export async function loadDicom(file: File): Promise<DicomImage> {
    console.log("loadDicom",file);
  const buffer = await file.arrayBuffer();
  const byteArray = new Uint8Array(buffer);

  const dataSet = dicomParser.parseDicom(byteArray);

  const width = dataSet.uint16('x00280011');   // Columns
  const height = dataSet.uint16('x00280010');  // Rows

  const pixelElement = dataSet.elements.x7fe00010;
  const pixelData = new Uint16Array(
    dataSet.byteArray.buffer,
    pixelElement.dataOffset,
    pixelElement.length / 2
  );
  if (width === undefined || height === undefined) {
    throw new Error('Invalid DICOM file: missing image dimensions');
  }

  return { width, height, pixelData };
}
