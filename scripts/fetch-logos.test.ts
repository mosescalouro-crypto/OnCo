import { describe, expect, it } from "vitest";
import { svgContainsActiveContent } from "./lib/svg-active-content";

const svg = (body: string) => Buffer.from(`<?xml version="1.0"?><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10">${body}</svg>`);

describe("svgContainsActiveContent", () => {
  it("accepts a plain logo", () => {
    expect(svgContainsActiveContent(svg('<rect width="10" height="10" fill="#0b5cad"/>'))).toBe(false);
  });

  it("rejects script, event handlers and javascript: URLs", () => {
    expect(svgContainsActiveContent(svg('<script>alert(document.domain)</script>'))).toBe(true);
    expect(svgContainsActiveContent(svg('<rect width="10" height="10" onload="alert(1)"/>'))).toBe(true);
    expect(svgContainsActiveContent(svg('<a href="javascript:alert(1)"><rect width="10" height="10"/></a>'))).toBe(true);
  });

  it("rejects nested browsing contexts", () => {
    expect(svgContainsActiveContent(svg('<foreignObject width="10" height="10"><body xmlns="http://www.w3.org/1999/xhtml"><script>alert(1)</script></body></foreignObject>'))).toBe(true);
    expect(svgContainsActiveContent(svg('<iframe xmlns="http://www.w3.org/1999/xhtml" src="https://example.com"/>'))).toBe(true);
  });
});
