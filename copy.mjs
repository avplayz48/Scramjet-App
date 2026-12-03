import { scramjetPath } from "@mercuryworkshop/scramjet/path";
import { libcurlPath } from "@mercuryworkshop/libcurl-transport";
import { baremuxPath } from "@mercuryworkshop/bare-mux/node";
import { cpSync, mkdirSync } from "node:fs";
mkdirSync("site", { recursive: true });
cpSync("public", "site", { recursive: true });
cpSync(scramjetPath, "site/scram", { recursive: true });
cpSync(libcurlPath, "site/libcurl", { recursive: true });
cpSync(baremuxPath, "site/baremux", { recursive: true });
