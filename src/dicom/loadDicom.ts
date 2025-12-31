import dicomParser from 'dicom-parser';
import type { DicomImage } from '../types/dicom';
import type { Windowing } from '../types/windowind';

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

  const windowing: Windowing = wwwc(dataSet);
  console.log('Window Center:',windowing.windowCenter, 'Window Width:', windowing.windowWidth);

  return { width, height, pixelData };
}

function wwwc(dataSet: dicomParser.DataSet) : Windowing {
  const windowCenterRaw = dataSet.floatString('x00281050');
  const windowWidthRaw = dataSet.floatString('x00281051');
  const windowCenter = Array.isArray(windowCenterRaw) ? windowCenterRaw[0] : windowCenterRaw;
  const windowWidth = Array.isArray(windowWidthRaw) ? windowWidthRaw[0] : windowWidthRaw;
  return { windowCenter, windowWidth };
}