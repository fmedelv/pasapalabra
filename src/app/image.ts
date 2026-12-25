/** Reduce una imagen y la devuelve como data URL JPEG, apta para guardarla con el jugador. */
export async function resizeToDataUrl(file: Blob, maxSide: number, quality = 0.82): Promise<string> {
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()
  return canvas.toDataURL('image/jpeg', quality)
}

/** Miniatura de una foto ya guardada. */
export async function thumbnail(dataUrl: string, maxSide: number): Promise<string> {
  return resizeToDataUrl(await (await fetch(dataUrl)).blob(), maxSide)
}
