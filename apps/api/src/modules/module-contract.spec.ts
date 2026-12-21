import { readdirSync, readFileSync, statSync } from "fs";
import { join } from "path";

const MODULES_DIR = __dirname;
const isDir = (p: string) => statSync(p).isDirectory();
const tsFiles = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return isDir(p) ? tsFiles(p) : p.endsWith(".ts") ? [p] : [];
  });
const modules = readdirSync(MODULES_DIR).filter((f) => isDir(join(MODULES_DIR, f)));

describe.each(modules)("module '%s'", (mod) => {
  const dir = join(MODULES_DIR, mod);
  const files = tsFiles(dir);

  it("has a manifest whose id matches its folder", () => {
    const { manifest } = require(join(dir, "manifest"));
    expect(manifest.id).toBe(mod);
  });

  it("does not import any other module", () => {
    const others = modules.filter((m) => m !== mod);
    for (const file of files) {
      const src = readFileSync(file, "utf8");
      for (const other of others) {
        const pattern = new RegExp(`from ["'][^"']*(modules/|\\.\\./)${other}[/"']`);
        expect({ file, imports: pattern.test(src) }).toEqual({ file, imports: false });
      }
    }
  });

  it("keeps every route under /api/" + mod, () => {
    for (const file of files.filter((f) => f.endsWith(".controller.ts"))) {
      const src = readFileSync(file, "utf8");
      for (const m of src.matchAll(/@Controller\(["']([^"']*)["']\)/g)) {
        expect(m[1].split("/")[0]).toBe(mod);
      }
    }
  });
});
