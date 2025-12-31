import dicomParser from 'dicom-parser';

export interface DicomImage {
  width: number;
  height: number;
  pixelData: Uint16Array;
}

export async function loadDicom(file: File): Promise<DicomImage> {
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

  const { windowCenter, windowWidth } = wwwc(dataSet);
  console.log('Window Center:', windowCenter, 'Window Width:', windowWidth);

  return { width, height, pixelData };
}

function wwwc(dataSet: dicomParser.DataSet) {
  const windowCenter = dataSet.float('x00281050');
  const windowWidth = dataSet.float('x00281051');
  if (!windowCenter || !windowWidth) {
    throw new Error('Invalid dicom file: ww wc missing')
  }
  return { windowCenter, windowWidth };
}