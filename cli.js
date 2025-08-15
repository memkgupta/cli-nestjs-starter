#!/usr/bin/env node
const degit = require("degit");
const { execSync } = require("child_process");

const repo = "memkgupta/cli-nestjs-starter"; // GitHub repo with boilerplate
const target = process.argv[2] || "my-app";

console.log(`🚀 Creating new NestJS app: ${target}...`);
const emitter = degit(repo, { cache: false, force: true });

emitter.clone(target)
  .then(() => {
    console.log("📦 Installing dependencies...");
    execSync(`cd ${target} && npm install`, { stdio: "inherit" });

    console.log("✅ Done! Run:");
    console.log(`   cd ${target}`);
    console.log(`   npm run start:dev`);

    process.exit(0);
  })
  .catch(err => {
    console.error("❌ Failed to create project:", err);
    process.exit(1);
  });
