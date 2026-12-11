# Promotional Event Planning Skill

[English](README.md)

[Promotional Event Planning Skill](https://aifrev.com/work/iprom-event-skills/) 由 AIfRev LAB 开发，为 Codex 提供 6 个活动策划角色和 10 个技能。你可以从场馆资料里提取限制，让策划比较两套展位方案，再把选定方案交给现场接待。这套技能与 IProM 共用技能标识，可以打开对应的操作手册。

## 先看一份手册

使用 Node.js 18 或更高版本，在本地运行以下命令即可得到一份中文手册。命令无需 API Key，也无需安装依赖包。

```sh
git clone https://github.com/Tmmy-inter/iprom-event-skills.git
cd iprom-event-skills
node bin/playbook.mjs booth-layout trade-show industrial shanghai zh
```

这条命令对应上海工业展的展位排布，包含启动前要收集的资料、现场决策、交接要求和具名案例来源。费用为示例，实际支出要换成供应商报价。末尾的 `zh` 可以换成 `en`，运行 `node bin/playbook.mjs --list` 可查看支持的组合。

## 在 Codex 中使用

用 Codex 打开克隆后的仓库，确认信任该项目后，在仓库目录启动新会话。六个角色位于 [.codex/agents](.codex/agents)，十个技能位于 [.agents/skills](.agents/skills)。可以复制下面这条请求，输出语言由最后一句指定。

```text
Read the brief in examples/industrial-trade-show.md. Use the iprom_planning subagent and the $iprom-booth-layout skill to compare two layouts. Hand the preferred option to iprom_operations for a reception cue card. Mark every pending venue confirmation in the handoff. Respond in Simplified Chinese.
```

[工业展位示例](examples/industrial-trade-show.md) 展示了策划收到的简报、两种排布和现场人员拿到的接待手卡。要在已有 Codex 项目中复用，可将所需角色文件放入该项目的 `.codex/agents/`，再把对应技能目录放入 `.agents/skills/`，并将 [.codex/config.toml](.codex/config.toml) 中对应的角色配置合并到项目配置。[Codex 角色说明](https://developers.openai.com/codex/subagents/) · [Codex 技能说明](https://developers.openai.com/codex/skills/)

## 按工作分工选择角色

| 角色 | 交付物 | 对应技能 |
| --- | --- | --- |
| [研究与策略](.codex/agents/iprom-strategy.toml) | 目标受众、活动目标和策略简报 | 场馆资料提取、互动演示 |
| [活动策划](.codex/agents/iprom-planning.toml) | 流程、人员分工与预算 | 展位排布、预约排程、场馆资料提取 |
| [创意制作](.codex/agents/iprom-content.toml) | 文案、脚本与物料规格 | 主视觉延展、多语言画册、互动演示 |
| [传播与合作](.codex/agents/iprom-distribution.toml) | 传播排期和赞助权益表 | 活动预约页、会后跟进 |
| [现场运营](.codex/agents/iprom-operations.toml) | 岗位指令与来宾服务手册 | 场馆资料提取、现场接待手卡、播放编排 |
| [效果评估](.codex/agents/iprom-measurement.toml) | 到场、线索与反馈复盘 | 会后跟进 |

十个技能的输入、操作步骤和验收条件，可在[技能目录](.agents/skills)逐项查看。[英文版逐项交付表](README.md#choose-a-skill)

## 与 IProM 交接

每份命令行手册都会输出一条相对预览地址，带有技能、活动类型、行业、城市和语言。在已有 IProM 部署的落地页目录下打开这条地址，即可进入相应的示例提案。从预览进入编辑器后，再把团队确认的方案手动补进去。自定义简报和生成内容需要人工交接。没有 IProM 部署也可以独立使用仓库里的角色、技能和命令行手册。

本项目由 [AIfRev LAB](https://aifrev.com/) 维护。仓库代码与原创文档采用 [MIT 许可证](LICENSE)。手册引用的外部案例保留发布机构署名。
