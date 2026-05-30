/**
 * Decodes HTML entities in a string
 * @param {string} htmlString - The HTML string to decode
 * @returns {string} - The decoded string
 */
export function decodeHtmlEntities(htmlString) {
  if (typeof htmlString !== "string") {
    return htmlString;
  }

  // Create a textarea element to leverage the browser's HTML decoding
  const textarea = document.createElement("textarea");
  textarea.innerHTML = htmlString;
  return textarea.value;
}
