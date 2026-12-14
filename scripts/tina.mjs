/**
 * Runs the TinaCMS command-line tool (used by the npm scripts in package.json).
 *
 * Why this wrapper: Tina's build breaks when the project's folder path contains a space
 * (e.g. ".../Coding Projects/..."). If it does, this script points Tina at a shortcut
 * (symlink) to the project in the system's temp folder, whose path has no spaces.
 * Files are still read from and written to this project.
 *
 * Usage: node scripts/tina.mjs <tinacms arguments>, e.g. node scripts/tina.mjs build
 */
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let rootPath = projectRoot;

if (/\s/.test(projectRoot)) {
  const id = createHash("sha1").update(projectRoot).digest("hex").slice(0, 8);
  const link = path.join(fs.realpathSync(os.tmpdir()), `tina-project-${id}`);
  if (/\s/.test(link)) {
    console.error(`Cannot work around the space in the project path (temp folder: ${link}).`);
    process.exit(1);
  }
  let current = null;
  try {
    current = fs.realpathSync(link);
  } catch {
    // No shortcut yet.
  }
  if (current !== fs.realpathSync(projectRoot)) {
    fs.rmSync(link, { force: true, recursive: false });
    fs.symlinkSync(projectRoot, link, "junction");
  }
  rootPath = link;
}

const cli = path.join(projectRoot, "node_modules", "@tinacms", "cli", "bin", "tinacms");
const args = [cli, ...process.argv.slice(2), "--rootPath", rootPath, "--noTelemetry"];
const child = spawn(process.execPath, args, { stdio: "inherit", cwd: projectRoot });
child.on("exit", (code, signal) => process.exit(signal ? 1 : (code ?? 0)));
