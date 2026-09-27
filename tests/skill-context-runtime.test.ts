import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cp, mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const contextScript = path.join(repoRoot, "skill", "scripts", "context.mjs");

// 含 cmd.exe 元字符的 query：一旦这个入口通过 shell 启动，参数会被截断或改写。
const trickyQuery = 'cities & units "quoted" %PATH% ^caret';

test("skill context runtime forwards the query to the tooling entry without mangling it", async () => {
  const tempDir = await mkdtemp(path.join(os.tmpdir(), "civ6-ai-copilot-context-"));
  const toolingDir = path.join(tempDir, "tooling");
  const skillRoot = path.join(tempDir, "skill");
  try {
    // 复制真实入口到临时 skill 目录，并写入指向临时 tooling 的 runtime.json。
    await mkdir(path.join(skillRoot, "scripts"), { recursive: true });
    await cp(contextScript, path.join(skillRoot, "scripts", "context.mjs"));
    await writeFile(
      path.join(skillRoot, "runtime.json"),
      `${JSON.stringify({ contractVersion: "1", toolingDir }, null, 2)}\n`,
      "utf8"
    );

    // 假 tooling：把收到的 argv 原样回显，用于断言参数是否被 shell 破坏。
    await mkdir(toolingDir, { recursive: true });
    await writeFile(
      path.join(toolingDir, "package.json"),
      `${JSON.stringify(
        { name: "civ6-ai-copilot-fake-tooling", version: "0.0.0", scripts: { context: "node echo-argv.mjs" } },
        null,
        2
      )}\n`,
      "utf8"
    );
    await writeFile(
      path.join(toolingDir, "echo-argv.mjs"),
      'console.log(JSON.stringify({ argv: process.argv.slice(2) }));\n',
      "utf8"
    );

    const result = spawnSync(
      process.execPath,
      [path.join(skillRoot, "scripts", "context.mjs"), "--query", trickyQuery],
      { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }
    );

    // 在 Windows 上，入口若用不带 shell 的 npm.cmd 启动会得到 EINVAL 并被静默吞掉：
    // stdout 为空、stderr 为空、退出码 1。这条断言专门拦住这种形态。
    assert.equal(result.error, undefined, String(result.error));
    assert.notEqual(result.stdout.trim(), "", `context runtime produced no output; stderr=${result.stderr}`);

    const forwarded = JSON.parse(result.stdout) as { argv: string[] };
    const queryIndex = forwarded.argv.indexOf("--query");
    assert.notEqual(queryIndex, -1, `--query should survive forwarding: ${result.stdout}`);
    assert.equal(forwarded.argv[queryIndex + 1], trickyQuery, "query must not be truncated or rewritten");
  } finally {
    await rm(tempDir, { recursive: true, force: true });
  }
});

test("bundled Skill renders Chinese PNG and data sidecars outside the repository",async()=>{
  const {readFile}=await import("node:fs/promises");
  const {createHash}=await import("node:crypto");
  const temp=await mkdtemp(path.join(os.tmpdir(),"copilot-bundled-map-"));
  try{
    await cp(path.join(repoRoot,"skill"),path.join(temp,"skill"),{recursive:true});
    const snapshot=JSON.parse(await readFile(path.join(repoRoot,"tests/fixtures/minimal-player-visible.snapshot.json"),"utf8"));
    const snapshotDir=path.join(temp,"current");await mkdir(snapshotDir);
    const latestPath=path.join(snapshotDir,"latest.json"),json=JSON.stringify(snapshot);
    await writeFile(latestPath,json);
    await writeFile(path.join(snapshotDir,"latest-manifest.json"),JSON.stringify({exportId:snapshot.source.exportId,checksumScope:"latest-json-file",checksumSha256:createHash("sha256").update(json).digest("hex"),latestPath,snapshotPath:latestPath,writtenAt:new Date().toISOString()}));
    const run=spawnSync(process.execPath,[path.join(temp,"skill/scripts/context.mjs"),"--refresh","none","--snapshot-dir",snapshotDir,"--map","local:city:Capital:3","--map","local:coord:12,18:3"],{cwd:temp,encoding:"utf8",env:{...process.env,CIV6_COPILOT_OFFLINE:"1"},timeout:30000,maxBuffer:4*1024*1024});
    assert.equal(run.status,0,run.stderr+run.stdout);
    const report=JSON.parse(run.stdout);assert.equal(report.status,"ready");assert.equal(report.mapViews.length,4);
    assert.deepEqual(report.mapViews[2].focus,{kind:"coord",x:12,y:18});
    const v=report.mapViews[0];assert.equal((await readFile(v.image.path)).subarray(0,8).toString("hex"),"89504e470d0a1a0a");
    const data=JSON.parse(await readFile(v.dataPath,"utf8"));assert.equal(data.identity.exportId,report.identity.exportId);
  }finally{await rm(temp,{recursive:true,force:true});}
});
