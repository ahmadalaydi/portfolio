/** "ltr" for text with no Arabic letters (e.g. ".NET"), so it isn't reordered on Arabic pages. */
export function textDir(text: string): "ltr" | undefined {
  return /[\u0600-\u06FF]/.test(text) ? undefined : "ltr";
}
