import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";

// Exercise metadata in isolation without exposing a local server to indexing.
function compile(file, origin) {
  const code = ts
    .transpileModule(fs.readFileSync(file, "utf8"), {
      compilerOptions: {
        module: ts.ModuleKind.ESNext,
        target: ts.ScriptTarget.ES2022,
      },
    })
    .outputText.replaceAll(
      "process.env.NEXT_PUBLIC_SITE_URL",
      JSON.stringify(origin),
    )
    .replaceAll('"./data"', '"@/lib/data"')
    .replace(/"@\/lib\/(site|data|projects)"/g, (_, name) =>
      JSON.stringify(compile("src/lib/" + name + ".ts", origin)),
    );
  return "data:text/javascript;base64," + Buffer.from(code).toString("base64");
}
for (const origin of [
  "",
  "https://nm-engineering-and-construction-web.vercel.app",
]) {
  test(
    origin
      ? "public canonical, robots and sitemap agree"
      : "preview metadata stays private",
    async () => {
      const { pageMetadata } = await import(compile("src/lib/site.ts", origin));
      const { default: robots } = await import(
        compile("src/app/robots.ts", origin)
      );
      const { default: sitemap } = await import(
        compile("src/app/sitemap.ts", origin)
      );
      const entries = sitemap();
      if (!origin) {
        assert.equal(robots().rules.disallow, "/");
        assert.equal(entries.length, 0);
        assert.equal(pageMetadata("N&M", "Preview", "/").alternates, undefined);
        return;
      }
      assert.equal(robots().sitemap, origin + "/sitemap.xml");
      assert.equal(robots().rules.allow, "/");
      assert.equal(
        new Set(entries.map((item) => item.url)).size,
        entries.length,
      );
      assert.ok(entries.length >= 15);
      for (const { url } of entries) {
        const meta = pageMetadata("N&M", "Public", new URL(url).pathname);
        assert.equal(meta.alternates.canonical, url);
        assert.equal(meta.openGraph.url, url);
        assert.equal(new URL(url).origin, origin);
      }
    },
  );
}
