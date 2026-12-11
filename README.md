# Promotional Event Planning Skill

[简体中文](README.zh-CN.md)

[Promotional Event Planning Skill](https://aifrev.com/work/iprom-event-skills/) by AIfRev LAB brings six event-team roles and ten skills to Codex. Use a venue brief to identify constraints, compare two booth layouts and hand reception staff a set of cue cards. The skill identifiers also work with the corresponding playbooks in IProM.

## Try one playbook

Use Node.js 18 or later to print a field guide in English or Chinese. The command runs locally and needs no API key or package installation.

```sh
git clone https://github.com/Tmmy-inter/iprom-event-skills.git
cd iprom-event-skills
node bin/playbook.mjs booth-layout trade-show industrial shanghai en
```

The guide covers what to collect, what the crew needs to decide and how to check the handoff. It includes attributed precedents and illustrative costs. Substitute supplier quotes before committing spend. Use `zh` for Chinese or run `node bin/playbook.mjs --list` for supported combinations.

## Plan an event in Codex

Open the cloned repository in Codex. The project provides its roles in [.codex/agents](.codex/agents) and its skills in [.agents/skills](.agents/skills). If you trust this checkout, enable its project configuration when prompted. Start a new session there to pick up the roles. For a first task, open the sample brief and paste this request.

```text
Read the brief in examples/industrial-trade-show.md. Use the iprom_planning subagent and the $iprom-booth-layout skill to compare two layouts. Hand the preferred option to iprom_operations for a reception cue card. Mark every pending venue confirmation in the handoff.
```

The [worked example](examples/industrial-trade-show.md) shows the two options and the cue card that reception gets. To use the same workflows in another Codex project, copy the relevant role files into its `.codex/agents/` directory and their associated skill folders into `.agents/skills/`. Merge the matching role entries from [.codex/config.toml](.codex/config.toml) into your project configuration. [Codex subagents](https://developers.openai.com/codex/subagents/) · [Codex skills](https://developers.openai.com/codex/skills/)

## Choose a role

| Subagent | What it hands back | Skills it uses |
| --- | --- | --- |
| [Research & Strategy](.codex/agents/iprom-strategy.toml) | Audience, event objective and campaign brief | Venue brief, interactive demo |
| [Event Planning](.codex/agents/iprom-planning.toml) | Run of show, staff assignments and budget | Booth layout, appointment scheduling, venue brief |
| [Creative Studio](.codex/agents/iprom-content.toml) | Copy, scripts and visual specifications | Key visual, multilingual brochure, interactive demo |
| [Outreach & Partnerships](.codex/agents/iprom-distribution.toml) | Outreach calendar and sponsor commitments | Registration page, post-event follow-up |
| [Event Operations](.codex/agents/iprom-operations.toml) | Production cues and guest handoffs | Venue brief, host cue cards, screen playlist |
| [Measurement](.codex/agents/iprom-measurement.toml) | Attendance, lead and feedback analysis | Post-event follow-up |

## Choose a skill

| Skill | Deliverable |
| --- | --- |
| [Booth layout](.agents/skills/iprom-booth-layout/SKILL.md) | Two floor-plan options with visitor routes, equipment and unresolved conflicts |
| [Key visual adaptation](.agents/skills/iprom-key-visual/SKILL.md) | Print and screen adaptations of an approved campaign visual |
| [Appointment scheduling](.agents/skills/iprom-appointment-schedule/SKILL.md) | Proposed guest and host schedule with table assignments and buffers |
| [Interactive product demo](.agents/skills/iprom-interactive-demo/SKILL.md) | A visitor task, observable result, reset procedure and fallback |
| [Multilingual brochure](.agents/skills/iprom-multilingual-brochure/SKILL.md) | Language editions with consistent product codes, units and sign-off |
| [Venue brief](.agents/skills/iprom-venue-brief/SKILL.md) | Sourced venue constraints, open questions and technical owners |
| [Screen playlist](.agents/skills/iprom-screen-playlist/SKILL.md) | Playback cues by screen, asset and fallback |
| [Registration page](.agents/skills/iprom-registration-page/SKILL.md) | Draft fields, session choices and confirmation copy |
| [Host cue cards](.agents/skills/iprom-host-cue-cards/SKILL.md) | Opening lines, next destinations and exception handoffs by role |
| [Post-event follow-up](.agents/skills/iprom-event-follow-up/SKILL.md) | A recap, promised material and a next action for the account owner |

## Use the result with IProM

The CLI prints a relative `event-preview.html` address with its skill, event type, industry, region and language. Open that address relative to an IProM installation’s landing-page directory to read its matching proposal example. Then use the editor to adapt the proposal with the decisions from your team. The address selects an example. Any custom brief or generated copy is transferred manually. The CLI and the worked example can also be used on their own.

Maintained by [AIfRev LAB](https://aifrev.com/). The code and original documentation in this repository are available under the [MIT License](LICENSE). Linked third-party case studies are credited to their publishers.
