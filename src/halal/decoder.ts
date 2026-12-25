import BarcodeFormat from "@zxing/library/esm/core/BarcodeFormat";
import BinaryBitmap from "@zxing/library/esm/core/BinaryBitmap";
import DecodeHintType from "@zxing/library/esm/core/DecodeHintType";
import HybridBinarizer from "@zxing/library/esm/core/common/HybridBinarizer";
import MultiFormatOneDReader from "@zxing/library/esm/core/oned/MultiFormatOneDReader";
import RGBLuminanceSource from "@zxing/library/esm/core/RGBLuminanceSource";
import { barcode } from "./product.ts";

/** Reads barcodes in browsers that have no reader of their own. */
export function reader() {
  const zxing = new MultiFormatOneDReader(
    new Map<DecodeHintType, unknown>([
      [
        DecodeHintType.POSSIBLE_FORMATS,
        [BarcodeFormat.EAN_13, BarcodeFormat.EAN_8, BarcodeFormat.UPC_A],
      ],
      [DecodeHintType.TRY_HARDER, true],
    ]),
  );
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d", { willReadFrequently: true })!;
  let turned = false;
  return async (video: HTMLVideoElement): Promise<string | null> => {
    // The middle of the picture, now upright and now on its side.
    const part = Math.min(video.videoWidth, video.videoHeight);
    if (!part) return null;
    const size = Math.min(part, 800);
    turned = !turned;
    canvas.width = canvas.height = size;
    if (turned) {
      context.translate(size, 0);
      context.rotate(Math.PI / 2);
    }
    context.drawImage(
      video,
      (video.videoWidth - part) / 2,
      (video.videoHeight - part) / 2,
      part,
      part,
      0,
      0,
      size,
      size,
    );
    const { data } = context.getImageData(0, 0, size, size);
    const light = new Uint8ClampedArray(size * size);
    for (let i = 0; i < light.length; i++)
      light[i] =
        (data[i * 4] * 77 + data[i * 4 + 1] * 150 + data[i * 4 + 2] * 29) >> 8;
    try {
      const image = new BinaryBitmap(
        new HybridBinarizer(new RGBLuminanceSource(light, size, size)),
      );
      return barcode(zxing.decode(image).getText());
    } catch {
      return null;
    }
  };
}
