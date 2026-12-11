import { events, industries, regions, skills, getPlaybook } from "../lib/playbook.mjs";

const projectName = "Promotional Event Planning Skill";
const usage = `${projectName}

  node bin/playbook.mjs <skill> <event> <industry> [region] [lang]
  node bin/playbook.mjs --list
  node bin/playbook.mjs --help

Region defaults to frankfurt. Language defaults to en and also accepts zh.
Example: node bin/playbook.mjs booth-layout trade-show industrial shanghai zh`;

function listCatalog() {
  for (const [name, items] of [
    ["Events", events],
    ["Industries", industries],
    ["Regions", regions],
  ]) {
    console.log(name);
    for (const item of items) {
      console.log(`  ${item.id}  ·  ${item.en}  ·  ${item.zh}`);
    }
    console.log();
  }

  console.log("Skills and supported combinations");
  for (const skill of skills) {
    console.log(`  ${skill.id}  ·  ${skill.en}  ·  ${skill.zh}`);
    console.log(`    Events      ${skill.eventIds.join(", ")}`);
    console.log(`    Industries  ${skill.industryIds.join(", ")}`);
  }
}

function printPlaybook(playbook) {
  const { title, sections, budget, previewPath, eventId, industryId, regionId, language } =
    playbook;
  const localize = (en, zh) => (language === "zh" ? zh : en);
  const label = (items, id) => items.find((item) => item.id === id)[language];

  console.log(`# ${projectName} · ${title}`);
  console.log(
    [label(events, eventId), label(industries, industryId), label(regions, regionId)].join(" · "),
  );
  console.log();
  console.log(
    localize(
      "Illustrative budget in USD. Confirm current venue and supplier quotes before committing spend.",
      "以下为美元预算示例，支出前请向场馆和供应商确认实际报价。",
    ),
  );
  const costs = [
    ["site", "Site", "场地"],
    ["build", "Production and equipment", "制作与设备"],
    ["labour", "Labour", "人力"],
    ["hospitality", "Hospitality", "接待"],
    ["reserve", "Reserve", "预备金"],
    ["total", "Total", "合计"],
  ];
  for (const [key, en, zh] of costs) {
    console.log(`- ${localize(en, zh)}  ${budget[key].toLocaleString("en-US")}`);
  }
  for (const section of sections) {
    console.log(`\n## ${section.title}\n\n${section.body}`);
    if (section.source) {
      console.log(`\n${section.source.name} — ${section.source.url}`);
    }
  }
  console.log(
    localize(
      "\nIProM preview path (relative to the product site)",
      "\nIProM 预览路径（相对于产品站点）",
    ),
  );
  console.log(previewPath);
}

function main(args) {
  if (args.length === 1 && args[0] === "--help") {
    console.log(usage);
    return;
  }
  if (args.length === 1 && args[0] === "--list") {
    listCatalog();
    return;
  }

  const playbook = getPlaybook(...args);
  if (args.length > 5 || !playbook) {
    console.error("Unsupported combination or argument. Run with --list to see valid IDs.\n");
    console.error(usage);
    process.exitCode = 1;
    return;
  }
  printPlaybook(playbook);
}

main(process.argv.slice(2));
