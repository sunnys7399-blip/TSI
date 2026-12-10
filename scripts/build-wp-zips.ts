// Packages the WordPress plugin and child theme as installable ZIPs in dist/wordpress/.
// Run through `bun run wp:zip`, which first regenerates the content export and the blueprint bundle.
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { zipSync, type Zippable } from "fflate";

const root = resolve(import.meta.dirname, "..");
const out = join(root, "dist/wordpress");
const packages = [
  {
    dir: "wordpress/plugins/tsi-studio-core",
    slug: "tsi-studio-core",
    versionFile: "tsi-studio-core.php",
  },
  { dir: "wordpress/themes/tsi-hello-child", slug: "tsi-hello-child", versionFile: "style.css" },
];

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [path];
  });
}

mkdirSync(out, { recursive: true });
for (const pkg of packages) {
  const dir = join(root, pkg.dir);
  const version = /Version:\s*([\d.]+)/.exec(readFileSync(join(dir, pkg.versionFile), "utf8"))?.[1];
  if (!version) throw new Error(`No Version header in ${pkg.dir}/${pkg.versionFile}`);
  const entries: Zippable = {};
  // ZIP entries use forward slashes and a top-level folder, as WordPress's uploader expects.
  for (const file of files(dir))
    entries[`${pkg.slug}/${relative(dir, file).replaceAll("\\", "/")}`] = readFileSync(file);
  const zip = join(out, `${pkg.slug}-${version}.zip`);
  writeFileSync(zip, zipSync(entries, { level: 9 }));
  console.log(`${relative(root, zip)}  ${Object.keys(entries).length} files`);
}
