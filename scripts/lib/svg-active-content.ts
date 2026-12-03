/**
 * True when an SVG document can run script or load a nested browsing context if opened as a
 * same-origin page (not when used as <img>). Commons files and favicon fallbacks are written
 * under public/logos/ and served from onco.cc, so a scripted SVG is XSS in the site origin.
 */
export function svgContainsActiveContent(buf: Buffer): boolean {
  const text = buf.toString("utf8");
  return /<script[\s>/]/i.test(text)
    || /\bon[a-z]+\s*=/i.test(text)
    || /javascript\s*:/i.test(text)
    || /<foreignObject[\s>]/i.test(text)
    || /<(?:iframe|embed|object|html)[\s>]/i.test(text);
}
