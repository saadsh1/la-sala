const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const routes = ["home", "about", "menu", "kitchen", "visit"];

test("all five routes have metadata and reusable navigation/footer", () => {
  for (const route of routes) {
    const source = fs.readFileSync(path.join(root, "app", route === "home" ? "" : route, "page.jsx"), "utf8");
    assert.match(source, /export const metadata/);
    assert.match(source, new RegExp('<Header route="' + route + '"'));
    assert.match(source, new RegExp('<Footer route="' + route + '"'));
    assert.doesNotMatch(source, /<iframe\b|@@IMG:|data:image\//);
    for (const image of source.matchAll(/"\/images\/([^"]+)"/g)) {
      assert.ok(fs.existsSync(path.join(root, "public", "images", image[1])), image[1]);
    }
  }
});

test("dish image map is complete and contains only local paths", () => {
  const imageMap = fs.readFileSync(path.join(root, "lib/images.js"), "utf8");
  const images = JSON.parse(imageMap.slice(imageMap.indexOf("{"), imageMap.lastIndexOf("}") + 1));
  assert.equal(Object.keys(images).length, 27);
  for (const url of Object.values(images)) {
    assert.ok(url.startsWith("/images/"));
    assert.ok(fs.existsSync(path.join(root, "public", url.slice(1))));
  }
});

test("all routes have their own stylesheet and animation module", () => {
  for (const route of routes) {
    assert.ok(fs.existsSync(path.join(root, "styles", route + ".css")));
    assert.ok(fs.existsSync(path.join(root, "lib/effects", route + ".js")));
  }
  assert.ok(fs.existsSync(path.join(root, "app/icon.svg")));
});
