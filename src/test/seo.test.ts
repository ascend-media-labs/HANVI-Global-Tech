import { describe, it, expect, beforeEach } from "vitest";
import { applyPageSeo, PAGE_SEO, SERVICE_SEO, SITE_CONFIG } from "../lib/seo";

describe("SEO & Structured Data", () => {
  beforeEach(() => {
    document.head.innerHTML = "";
    document.title = "";
  });

  it("applies home page title, meta tags, canonical link, and JSON-LD sitelinks", () => {
    applyPageSeo(PAGE_SEO.home);

    expect(document.title).toBe(PAGE_SEO.home.title);

    const desc = document.head.querySelector('meta[name="description"]')?.getAttribute("content");
    expect(desc).toBe(PAGE_SEO.home.description);

    const keywords = document.head.querySelector('meta[name="keywords"]')?.getAttribute("content");
    expect(keywords).toContain("HANVI GLOBAL TECH PVT LTD");

    const canonical = document.head.querySelector('link[rel="canonical"]')?.getAttribute("href");
    expect(canonical).toBe(`${SITE_CONFIG.siteUrl}/`);

    const jsonLd = document.getElementById("hanvi-seo-jsonld")?.textContent;
    expect(jsonLd).toBeTruthy();
    const parsed = JSON.parse(jsonLd!);
    expect(parsed["@context"]).toBe("https://schema.org");
    expect(Array.isArray(parsed["@graph"])).toBe(true);
    const types = parsed["@graph"].flatMap((node: { "@type": string | string[] }) =>
      Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]]
    );
    expect(types).toContain("Organization");
    expect(types).toContain("WebSite");
    expect(types).toContain("BreadcrumbList");
    expect(types).toContain("ItemList");
  });

  it("applies individual product/service SEO title, keywords, canonical URL, and Product/Service schema", () => {
    const fireAlarm = SERVICE_SEO["fire-alarm"];
    applyPageSeo(fireAlarm, fireAlarm, [{ label: "Detection Delay", value: "< 3 Seconds" }]);

    expect(document.title).toBe(fireAlarm.title);
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(
      `${SITE_CONFIG.siteUrl}/services/fire-alarm`
    );
    expect(document.head.querySelector('meta[name="keywords"]')?.getAttribute("content")).toContain(
      "Addressable Fire Alarm System"
    );
    expect(document.head.querySelector('meta[property="og:type"]')?.getAttribute("content")).toBe("product");

    const parsed = JSON.parse(document.getElementById("hanvi-seo-jsonld")!.textContent!);
    const serviceNode = parsed["@graph"].find(
      (node: { "@type": string | string[] }) =>
        Array.isArray(node["@type"]) && node["@type"].includes("Product")
    );
    expect(serviceNode).toBeTruthy();
    expect(serviceNode.name).toBe("Fire Alarm System");
    expect(serviceNode.additionalProperty).toEqual([
      { "@type": "PropertyValue", name: "Detection Delay", value: "< 3 Seconds" },
    ]);
  });

  it("has SEO definitions for all 7 pages and all 6 services", () => {
    expect(Object.keys(PAGE_SEO)).toEqual([
      "home",
      "about",
      "services",
      "clients",
      "partners",
      "why-us",
      "contact",
    ]);
    expect(Object.keys(SERVICE_SEO)).toEqual([
      "fire-alarm",
      "fire-hydrant",
      "cctv-surveillance",
      "data-center",
      "networking-intercom",
      "smart-home",
    ]);
  });
});
