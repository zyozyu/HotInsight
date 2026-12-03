---
name: dev-standards
description: >-
  Applies HotInsight development rules before coding or committing.
  Read the doc directory first; if work is outside those documents, ask the developer and update the docs before coding.
  Never delete existing comments; add short comments on new or changed code.
  Git messages use Conventional Commits with the development-plan version in parentheses, such as feat(0.1.0) or feat(0.2.0). If that feature is not finished yet, or the change is small, increment only the patch number, such as 0.0.1 or 0.1.1. Do not bump the minor or major number for those commits.
  Use when writing code, changing behavior, committing, or checking whether a change is in scope for HotInsight.
---

# 开发规范

写代码、改行为、提交之前遵守下面三条。用户当次指令与本文冲突时，以当次指令为准。

## 先看文档

动代码前先读仓库根目录 `doc/`：

- `01-需求理解与方案确认单.md`：已拍板的范围
- `02-总体设计文档.md`：架构、数据、接口、设计决定
- `03-分步骤开发计划.md`：步骤边界
- `05-开发计划表.md`：功能版本和功能点。`0.1.0`、`0.2.0` 就是提交说明里的版本号

只做文档里已有的内容。对不上号就停，说明超出哪一份文档，问开发者做不做。

开发者确认要做：先把决定补进已有文档，再写代码。补到已经覆盖该主题的那份文档，不另开文档。涉及排期时同步 `05-开发计划表.md`。未确认前不写代码、不改文档。

## 注释

- 不删除、不改写、不覆盖已有注释。只有开发者点名要改某一条时才动它。
- 不以重构、格式化、清理为由去掉注释。
- 注释和代码不一致时，保留原注释，另补一条说明。
- 新增或修改的代码写短注释，说明这段做什么。不写空话。

## 提交说明

只在开发者要求提交时提交。

格式：`类型(版本号): 说明`

- 类型用 Conventional Commits：`feat`、`fix`、`docs`、`style`、`refactor`、`perf`、`test`、`chore`、`build`、`ci`、`revert`。
- 括号里只写版本号，不写模块名。版本号与 `05-开发计划表.md` 是同一套：`大版本.中版本.小版本`。
- 进度达到该功能点时，用表里的版本，例如 `feat(0.1.0)`、`feat(0.2.0)`。这是加中版本，小版本回到 0。
- 进度还没到下一个功能版本，或只是小改：只加小版本，不加中版本，不大版本。下一项是 `0.1.0` 但还没完成时写 `0.0.1`、`0.0.2`；`0.1.0` 之后的小改写 `0.1.1`、`0.1.2`，不要写成 `0.2.0`。
- 大版本只在计划表换模块且进度达到时加，例如 `0.x` 完成后的 `1.0.0`。
- 开发者当次指定了版本号时，用指定的。未指定时，对照 `git log` 最近一条和计划表里下一个未完成的功能版本判断。
- 说明用中文，一句，写为什么改。

```
docs(0.0.1): 纳入已确认的需求、设计和开发计划
chore(0.0.2): 锁定 Spring Boot 4.1.3 并忽略构建产物
chore(0.0.3): 增加开发规范
feat(0.1.0): 管理端可以启动并打开健康检查
fix(0.1.1): 修正健康检查路径
feat(0.2.0): 管理端页面可以打开并连上数据库
```
