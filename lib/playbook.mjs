import { skills, events, industries, regions } from "./catalog.mjs";
import { procedures, references, locations, audiences, formats } from "./guidance.mjs";
import { programmes } from "./programmes.mjs";

export { skills, events, industries, regions };

// Quantities and prices are comparison assumptions in USD, not local quotations.
const costBases = {
  "trade-show": [6200, 2800, 2400, 1800, 12],
  expo: [12400, 7600, 5400, 4500, 24],
  "open-house": [1500, 1200, 1200, 1650, 6],
  launch: [7800, 5400, 3600, 3300, 14],
  partner: [5800, 3100, 4200, 5800, 22],
  summit: [9400, 6200, 5400, 4000, 18],
  roadshow: [2800, 3100, 2400, 2100, 8],
  retail: [1400, 950, 1200, 850, 4],
};
const equipmentAllowance = {
  industrial: 1400,
  software: 350,
  medical: 1600,
  food: 550,
  electronics: 750,
  lifestyle: 450,
  mobility: 1100,
  interiors: 950,
};
function costs(eventId, industryId) {
  const base = costBases[eventId];
  const [site, production, labour, hospitality, nights] = base;
  const build = production + equipmentAllowance[industryId];
  const reserve = Math.ceil(((site + build + labour + hospitality) * 0.1) / 10) * 10;
  return {
    site,
    build,
    labour,
    hospitality,
    nights,
    reserve,
    total: site + build + labour + hospitality + reserve,
  };
}

export function getPlaybook(skillId, eventId, industryId, regionId = "frankfurt", language = "en") {
  const skill = skills.find((item) => item.id === skillId);
  const region = regions.find((item) => item.id === regionId);
  if (
    !skill?.eventIds.includes(eventId) ||
    !skill.industryIds.includes(industryId) ||
    !region ||
    !["en", "zh"].includes(language)
  ) {
    return null;
  }

  const localize = (en, zh) => (language === "zh" ? zh : en);
  const title = skill[language];
  const procedure = procedures[skillId];
  const location = locations[regionId];
  const audience = audiences[industryId];
  const programme = programmes[industryId][eventId][language];
  const budget = costs(eventId, industryId);
  const sections = [];
  function plan(title, body) {
    sections.push({ title, body });
  }
  function precedent(title, id) {
    const record = references[id];
    sections.push({
      title,
      body: record[language],
      source: { name: record.name, url: record.url },
    });
  }

  plan(
    localize("The working brief", "本场任务"),
    localize(
      `${programme.title} at ${programme.venue}. ${programme.activation} The production owner commissions ${title.toLowerCase()} against this guest action.`,
      `“${programme.title}”落在${programme.venue}。${programme.activation} 项目负责人据此签发“${title}”任务。`,
    ),
  );
  precedent(localize("A documented precedent", "案例依据"), procedure.source);
  plan(localize("Inputs to collect", "启动前收集"), procedure.inputs[language]);
  plan(localize("How to make the decision", "取舍与判断"), procedure.decision[language]);
  plan(localize("Industry controls", "行业现场细节"), audience.controls[language]);
  plan(
    localize("Client selection and invitations", "客户遴选与邀约"),
    localize(
      `Prioritise ${audience.invite.en}. D−21: the account owner names one reason to meet. D−7: confirm the guest, time and language. D−1: send the meeting point and release unconfirmed slots to the waitlist.`,
      `优先邀请${audience.invite.zh}。建议 D−21 由客户负责人写明邀约理由；D−7 确认来宾、时段和语言；D−1 发送集合点，把未确认名额释放给候补。`,
    ),
  );
  plan(localize("Operating this format", "按活动类型运营"), formats[eventId][language]);
  plan(
    localize(`Local programme · ${region.en}`, `举办地适配 · ${region.zh}`),
    location.programme[language],
  );
  precedent(localize("Local event evidence", "当地活动依据"), regionId);
  plan(
    localize("Food, service and guest choice", "餐饮、服务与来宾选择"),
    location.hospitality[language] +
      localize(
        " Collect dietary requests at RSVP; confirm ingredients and escalation contact with the caterer before publishing the menu.",
        " 报名时收集餐饮需求；公布菜单前，与餐饮方核对配料和现场异常联系人。",
      ),
  );
  const ancillary = Math.round(budget.hospitality * 0.32),
    nightCap = Math.floor((budget.hospitality - ancillary) / budget.nights);
  plan(
    localize("Hotel shortlist and room-night ceiling", "酒店筛选与房晚限额"),
    localize(
      `Working hospitality ceiling: USD ${budget.hospitality.toLocaleString("en-US")}. Protect USD ${ancillary} for transfers, meals and change fees. With ${budget.nights} hosted room-nights, the maximum average room rate including tax is USD ${nightCap}. Compare two written quotes on total cost, accessible rooms, cut-off and unsold-room penalty. If both exceed the cap, reduce hosted nights or self-fund optional stays. Verify early calls before signing.`,
      `本案接待预算假设为 ${budget.hospitality.toLocaleString("en-US")} 美元；先留 ${ancillary} 美元给接驳、餐饮与变更费，${budget.nights} 个赞助房晚上限约为每晚含税 ${nightCap} 美元。至少比较两家书面报价的总价、无障碍房、释放日和未用房罚金。都超额则减少赞助房晚或让自选延住自费，签约前核实首班集合时间。`,
    ),
  );
  const onsiteRate = nightCap + 22,
    remoteRate = Math.max(1, nightCap - 18),
    shuttle = 100;
  const onsite = onsiteRate * budget.nights + ancillary,
    remote = remoteRate * budget.nights + ancillary + shuttle;
  plan(
    localize("Compare two hotel offers", "两家酒店怎么算账"),
    localize(
      `Illustrative bids for the same ${budget.nights} room-nights: A at the venue, USD ${onsiteRate} incl. tax/night, total USD ${onsite} including the protected spend. B near transit, USD ${remoteRate}/night plus USD ${shuttle} extra transfer, total USD ${remote}. ${remote <= budget.hospitality ? "Shortlist B if the transfer serves the first call." : "Neither fits: reduce hosted nights or negotiate the transfer."} Reprice at the cancellation deadline using confirmed rooms, deposits at risk and actual transfer hours.`,
      `同样 ${budget.nights} 个房晚的模拟比价：A 馆旁，每晚含税 ${onsiteRate} 美元，含预留开支共 ${onsite} 美元；B 交通节点旁，每晚 ${remoteRate} 美元，另加 ${shuttle} 美元接驳，合计 ${remote} 美元。${remote <= budget.hospitality ? "若能赶上首班集合，优先入围 B。" : "两者都超额，应减少赞助房晚或重谈接送。"}到免罚取消日，以确认房数、不可退订金和实际用车时数再算一次。`,
    ),
  );
  const service = {
    food: localize(
      "Count each tasting pour separately from a meal. Fix the blend, cup size and number of pours on the sample log.",
      "试饮份数与正餐分算，在试饮表固定拼配、杯量及每人杯数。",
    ),
    medical: localize(
      "Keep food outside the phantom and equipment area. Provide a separate seated break for trainers.",
      "餐饮远离仿体与设备，给培训人员单设就座休息区。",
    ),
    industrial: localize(
      "Place drinks beyond the test cell and label a clean break area for engineers.",
      "饮水点放在检测区外，为工程人员标出洁净休息区。",
    ),
    electronics: localize(
      "Keep cups off the powered demo tables and place a drop-off bin before the listening stations.",
      "饮品不上通电演示台，在试听前设置空杯回收点。",
    ),
    lifestyle: localize(
      "Do not share food preparation surfaces with cosmetic testers. Keep disposal and replenishment routes separate.",
      "餐食备制面与彩妆试用台分开，废弃物与补货路线分开。",
    ),
    mobility: localize(
      "Position drinking water at fit check-in and return; collect cups before riders approach the fleet.",
      "在适配签到和回场点设置饮水，访客靠近车辆前回收杯具。",
    ),
    interiors: localize(
      "Serve refreshments away from the sample boards so grease cannot mark finish comparisons.",
      "茶歇与样品板分开，避免油渍影响饰面对比。",
    ),
    software: localize(
      "Keep the coffee pickup outside the demo queue and offer a seated break beside the meeting desks.",
      "咖啡取餐点避开演示队列，在洽谈桌旁另设就座休息区。",
    ),
  }[industryId];
  plan(
    localize("Order quantities and place the service point", "餐饮估量与点位"),
    localize(
      `Count eligible hosted guests per service window plus crew on that shift. Enter dietary portions as part of that total, then ask the supplier to price a separately releasable 5% reserve. The floor lead checks actual arrivals before releasing it. ${service}`,
      `按每次供餐的实际受邀来宾加当班团队计数，特殊餐计入总数，另请供应商报价可按需启用的 5% 机动份额，到场核数后由现场主管决定是否启用。${service}`,
    ),
  );
  precedent(
    localize("Hosted buyer precedent", "商务接待案例"),
    procedure.source === "buyer" ? "lead" : "buyer",
  );
  plan(localize("Release and handoff", "交付与验收"), procedure.handoff[language]);

  const query = new URLSearchParams({
    skill: skillId,
    event: eventId,
    industry: industryId,
    lang: language,
    region: regionId,
  });
  return {
    title,
    sections,
    budget,
    eventId,
    industryId,
    regionId,
    language,
    previewPath: `event-preview.html?${query}`,
  };
}
