import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, existsSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import yaml from "js-yaml";
import validate from "../src/_data/eleventyDataSchema.js";
import filters from "../_config/filters.js";

const read = path => readFileSync(path, "utf8");

test("draft validation and UTC sitemap dates", () => {
  for (const draft of [undefined, true, false]) validate({ draft });
  for (const draft of ["false", 0, null]) {
    assert.throws(() => validate({ draft }), /draft must be a boolean/);
  }
  filters({ addFilter(name, fn) {
    assert.equal(name, "htmlDateString");
    assert.equal(fn(new Date("2026-09-26T23:30:00-04:00")), "2026-09-27");
  } });
});

test("production output preserves routes, links, images, feed and path prefixes", () => {
  const output = mkdtempSync(join(tmpdir(), "dofd-build-"));
  try {
    for (const prefix of ["/", "/adamdjbrett/"]) {
      const result = spawnSync(process.execPath, [
        "node_modules/@11ty/eleventy/cmd.cjs", "--quiet",
        `--output=${output}`, `--pathprefix=${prefix}`,
      ], { encoding: "utf8", timeout: 30000 });
      assert.equal(result.status, 0, result.stdout + result.stderr);
      for (const route of ["index.html", "about/index.html", "404.html", "sitemap.xml", "robots.txt", "humans.txt", "feed/feed.xml", "feed/pretty-atom-feed.xsl"]) {
        assert.ok(existsSync(join(output, route)), route);
      }
      const home = read(join(output, "index.html"));
      assert.ok(home.includes(`src="${prefix}images/doctrineofdiscovery.webp"`));
      assert.ok(home.includes(`href="${prefix}css/main.css"`));
      assert.doesNotMatch(home, /<picture|srcset=/);
      assert.ok(home.includes('width="770" height="190"'));
      const frontmatter = yaml.load(read("src/index.md").split("---")[1]);
      for (const link of frontmatter.link_list) {
        assert.ok(home.includes(link.url.replaceAll("&", "&amp;")) || home.includes(link.url), link.url);
      }
      assert.deepEqual(readFileSync(join(output, "images/doctrineofdiscovery.webp")), readFileSync("src/images/doctrineofdiscovery.webp"));
      const redirects = read(join(output, "_redirects"));
      for (const { from, to } of yaml.load(read("src/_data/redirect.yaml")).item) {
        assert.ok(redirects.includes(`${from}    ${to}`), from);
      }
      assert.match(read(join(output, "sitemap.xml")), /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
      assert.match(read(join(output, "feed/feed.xml")), /<feed\s/);
    }
  } finally {
    rmSync(output, { recursive: true, force: true });
  }
});
