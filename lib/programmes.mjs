// Illustrative event concepts by industry, format and language.
export const programmes = {
  industrial: {
    "trade-show": {
      en: {
        title: "Reject or Release",
        venue: "an inspection-technology aisle booth",
        activation:
          "Buyers run a known faulty part beside a clean sample and collect the annotated defect image.",
      },
      zh: {
        title: "放行还是剔除",
        venue: "检测技术展区转角展位",
        activation: "采购将带缺陷件与合格件逐一检测，领取标出差异的图像。",
      },
    },
    expo: {
      en: {
        title: "Factory Under Glass",
        venue: "a three-cell manufacturing pavilion",
        activation:
          "Follow one part from marking to inspection to quarantine; scan its trace record at the exit.",
      },
      zh: {
        title: "透明产线",
        venue: "设有三个工位的制造主题馆",
        activation: "跟随一个零件完成打标、检测和隔离，在出口扫码领取追踪记录。",
      },
    },
    "open-house": {
      en: {
        title: "Bring Your Reject",
        venue: "a distributor’s enclosed applications lab",
        activation:
          "A visiting production team brings its own labelled reject; an engineer records a trial and agrees the next sample set.",
      },
      zh: {
        title: "带上你的不良件",
        venue: "经销商封闭式应用实验室",
        activation: "产线团队带来已标注的不良件，由工程师记录试测并约定下一批样本。",
      },
    },
    launch: {
      en: {
        title: "One Frame Earlier",
        venue: "a darkened press screening room beside the test cell",
        activation:
          "Journalists see the same defect at normal speed and frame by frame, then collect matching demo stills.",
      },
      zh: {
        title: "早一帧发现",
        venue: "检测工位旁的媒体放映室",
        activation: "媒体先看常速演示，再逐帧查看缺陷，随后领取对应演示静帧。",
      },
    },
    partner: {
      en: {
        title: "Retrofit Bench",
        venue: "a training room with dealer workbenches",
        activation:
          "Each distributor scopes one retrofit using a sample drawing and submits the parts it needs quoted.",
      },
      zh: {
        title: "改造工作台",
        venue: "带经销商工作台的培训室",
        activation: "经销商根据样图为一项改造划定范围，提交待报价部件。",
      },
    },
    summit: {
      en: {
        title: "False Reject Clinic",
        venue: "a technical forum with a sample review desk",
        activation:
          "Panelists compare two inspection thresholds. Visitors tag an ambiguous sample for a follow-up review.",
      },
      zh: {
        title: "误剔诊断会",
        venue: "配有样件评审台的技术论坛",
        activation: "专家对照两个检测阈值，访客为有歧义的样件贴签，预约后续评审。",
      },
    },
    roadshow: {
      en: {
        title: "Line Stop Tour",
        venue: "a portable inspection bay at regional distributor depots",
        activation:
          "The field engineer tests one local customer's part at each stop and hands over a numbered test record.",
      },
      zh: {
        title: "产线巡诊车",
        venue: "区域经销商仓内的移动检测台",
        activation: "现场工程师每站试测一件当地客户样品，交付带编号的记录。",
      },
    },
    retail: {
      en: {
        title: "Spot the Fault",
        venue: "a temporary diagnostic counter at an industrial distributor",
        activation:
          "Maintenance buyers sort three sealed samples by eye, compare a camera overlay, then book a fixture review.",
      },
      zh: {
        title: "找出那道划痕",
        venue: "工业经销商营业厅内的临时诊断柜台",
        activation: "维修采购先目测判断三个封装样件，再对照相机标注，预约夹具评审。",
      },
    },
  },
  software: {
    "trade-show": {
      en: {
        title: "Beat the Backlog",
        venue: "a service-operations demo stand",
        activation:
          "A support lead routes a synthetic escalation and takes away the rule that assigned it.",
      },
      zh: {
        title: "积压工单挑战",
        venue: "服务运营展台",
        activation: "客服主管分派一条模拟升级工单，带走产生该分派结果的规则。",
      },
    },
    expo: {
      en: {
        title: "Service City",
        venue: "a three-desk software pavilion",
        activation:
          "A visitor carries one ticket through intake, routing and reporting to see where responsibility changes.",
      },
      zh: {
        title: "服务城市",
        venue: "三席联动软件体验馆",
        activation: "访客带着一张工单走过受理、路由和报告三个席位，找出责任交接点。",
      },
    },
    "open-house": {
      en: {
        title: "Queue Surgery",
        venue: "a customer sandbox room",
        activation:
          "The account team sketches the guest's backlog, then rebuilds one anonymised rule in the sandbox.",
      },
      zh: {
        title: "队列门诊",
        venue: "客户沙盒体验室",
        activation: "客户团队梳理积压队列，在沙盒中重建一条匿名化的分派规则。",
      },
    },
    launch: {
      en: {
        title: "The First Response",
        venue: "a product press theatre with demo desks",
        activation:
          "Reviewers watch one incident switch owners live and replay its audit trail on a supplied demo account.",
      },
      zh: {
        title: "首次响应",
        venue: "配有体验台的新品媒体厅",
        activation: "评测人观看事件实时转派，再用演示账户回放审计记录。",
      },
    },
    partner: {
      en: {
        title: "Integrator Lab",
        venue: "an integration partner classroom",
        activation:
          "Partners map a sample payload into a test connector and leave with a named technical reviewer.",
      },
      zh: {
        title: "集成伙伴实验室",
        venue: "集成合作伙伴教室",
        activation: "伙伴把样例数据接入测试连接器，确定负责后续审核的工程师。",
      },
    },
    summit: {
      en: {
        title: "Queue Economics",
        venue: "a support-operations roundtable hall",
        activation:
          "Managers compare two routing policies on identical tickets and take an annotated decision log to the clinic.",
      },
      zh: {
        title: "工单成本论坛",
        venue: "客服运营圆桌会场",
        activation: "运营主管用同一组工单比较两种路由策略，带着决策记录参加咨询。",
      },
    },
    roadshow: {
      en: {
        title: "Desk to Desk",
        venue: "a briefing suite at a regional technology hub",
        activation:
          "Each local team brings a handover diagram; a facilitator translates one bottleneck into a test case.",
      },
      zh: {
        title: "移动服务台",
        venue: "区域科技园的巡回简报室",
        activation: "当地团队带来交接流程图，主持人将一个瓶颈转化为可测试用例。",
      },
    },
    retail: {
      en: {
        title: "Ticket Bar",
        venue: "a temporary counter in a coworking lobby",
        activation:
          "Teams try a five-minute routing challenge on dummy tickets and email themselves their rule blueprint.",
      },
      zh: {
        title: "五分钟工单吧",
        venue: "共享办公大堂内的临时服务台",
        activation: "访客用模拟工单做五分钟分派挑战，将规则蓝图发给自己。",
      },
    },
  },
  medical: {
    "trade-show": {
      en: {
        title: "Phantom Bench",
        venue: "a supervised imaging stand",
        activation:
          "Educators compare two saved presets on a phantom and collect the approved training image pair.",
      },
      zh: {
        title: "仿体影像台",
        venue: "专业人员值守的影像展台",
        activation: "培训师用仿体比较两组预设，领取核准教学对照图。",
      },
    },
    expo: {
      en: {
        title: "Image Pathway",
        venue: "a clinical education pavilion",
        activation:
          "Visitors follow console setup, phantom acquisition and debrief stations with a trainer at each handoff.",
      },
      zh: {
        title: "影像路径",
        venue: "临床教学展区",
        activation: "访客依次体验设备设置、仿体采集和复盘，每次交接均有培训师引导。",
      },
    },
    "open-house": {
      en: {
        title: "Preset Studio",
        venue: "a simulation centre classroom",
        activation:
          "Invited trainers reproduce one teaching preset and leave with a checklist for their own training room.",
      },
      zh: {
        title: "预设训练室",
        venue: "模拟中心教室",
        activation: "受邀培训师重现一组教学预设，带走适用于本培训室的清单。",
      },
    },
    launch: {
      en: {
        title: "Console Reveal",
        venue: "an imaging press room with a phantom lab",
        activation:
          "Press photograph the portable setup, then review an approved phantom-image caption with a product educator.",
      },
      zh: {
        title: "设备首映",
        venue: "设有仿体实验台的影像媒体室",
        activation: "媒体拍摄设备布置，由产品培训师核对仿体图说。",
      },
    },
    partner: {
      en: {
        title: "Train the Trainer",
        venue: "a distributor education suite",
        activation:
          "Each partner teaches a peer one setup sequence and records unresolved training questions.",
      },
      zh: {
        title: "培训师接力",
        venue: "经销商教学中心",
        activation: "每位伙伴向同伴讲授一遍设置流程，并登记未解决的培训问题。",
      },
    },
    summit: {
      en: {
        title: "Preset Exchange",
        venue: "an auditorium with simulation breakout desks",
        activation:
          "Educators discuss two phantom teaching cases and vote on the next module to develop.",
      },
      zh: {
        title: "预设交流论坛",
        venue: "配有仿真分组台的会议厅",
        activation: "培训师讨论两组仿体教学案例，票选下一份开发模块。",
      },
    },
    roadshow: {
      en: {
        title: "Mobile Simulation Lab",
        venue: "a travelling training room at distributor sites",
        activation:
          "The team sets up the same phantom at each stop and checks repeatability before the first demonstration.",
      },
      zh: {
        title: "移动仿真室",
        venue: "经销商场地内的巡回培训室",
        activation: "团队每站布置同一教学仿体，首场演示前核对结果可重复。",
      },
    },
    retail: {
      en: {
        title: "Device Discovery Desk",
        venue: "a professional equipment supplier’s showroom",
        activation:
          "Pre-booked equipment staff explore the console controls using stored training images and request an educator visit.",
      },
      zh: {
        title: "设备认识角",
        venue: "专业设备供应商展厅",
        activation: "预约到场的设备人员用存档教学图像熟悉控制台，申请培训师到访。",
      },
    },
  },
  food: {
    "trade-show": {
      en: {
        title: "Blind Pour",
        venue: "a two-lane buyer tasting bar",
        activation:
          "Café buyers taste two coded cold brews, reveal the blend, then request the matching wholesale sample.",
      },
      zh: {
        title: "盲品采购台",
        venue: "两条试饮动线的采购吧台",
        activation: "咖啡馆采购盲品两款编码冷萃，揭晓拼配后申领对应批发茶样。",
      },
    },
    expo: {
      en: {
        title: "Leaf to Glass",
        venue: "a tea origins pavilion",
        activation:
          "Guests compare a leaf sample, an extraction note and the finished cup before marking their preferred blend.",
      },
      zh: {
        title: "从茶叶到杯中",
        venue: "茶产区主题展馆",
        activation: "来宾对照茶叶、萃取记录与成品，再标出偏好的拼配。",
      },
    },
    "open-house": {
      en: {
        title: "Brew Table",
        venue: "a roaster’s test kitchen",
        activation:
          "Invited café teams taste the same brew with two service recipes and choose one for a menu trial.",
      },
      zh: {
        title: "共创冷萃桌",
        venue: "茶饮品牌测试厨房",
        activation: "门店团队按两种出品配方试饮同款冷萃，选定一款试上菜单。",
      },
    },
    launch: {
      en: {
        title: "First Pour",
        venue: "a press tasting room with a reveal bar",
        activation:
          "Writers taste the unbranded cup before seeing packaging, then verify flavour notes against the producer sheet.",
      },
      zh: {
        title: "第一杯新品",
        venue: "设有揭杯吧台的媒体品鉴室",
        activation: "媒体先盲饮后看包装，再对照出品资料核对风味描述。",
      },
    },
    partner: {
      en: {
        title: "Menu Lab",
        venue: "a distributor training kitchen",
        activation:
          "Buyer groups build a two-drink menu, check portion yield and request a costed sample pack.",
      },
      zh: {
        title: "合作门店菜单实验室",
        venue: "经销商培训厨房",
        activation: "采购小组拟定两款饮品，核对每批出杯数并申领附成本的样品包。",
      },
    },
    summit: {
      en: {
        title: "The Extraction Forum",
        venue: "a beverage forum with tasting benches",
        activation:
          "A brewer and buyer compare extraction notes, then delegates rank two pours against their own menu brief.",
      },
      zh: {
        title: "萃取论坛",
        venue: "带试饮台的饮品论坛",
        activation: "制茶师和买手对照萃取记录，参会者按门店菜单需求为两杯茶排序。",
      },
    },
    roadshow: {
      en: {
        title: "Cold Brew Circuit",
        venue: "a mobile tasting station inside host cafés",
        activation:
          "Repeat one tasting flight in each city, preserving blend codes so buyers' feedback can be compared.",
      },
      zh: {
        title: "冷萃巡店",
        venue: "合作咖啡馆内的移动试饮站",
        activation: "各城市采用相同拼配编号完成一轮试饮，让门店反馈可以横向比较。",
      },
    },
    retail: {
      en: {
        title: "The Two-Cup Counter",
        venue: "a weekend counter inside a tea shop",
        activation:
          "Walk-ins taste a bright and a roasted blend, post one flavour vote and redeem the matching recipe card.",
      },
      zh: {
        title: "双杯快闪吧",
        venue: "茶饮门店周末快闪吧",
        activation: "散客品尝清爽与焙火两款冷萃，投一票后领取对应配方卡。",
      },
    },
  },
  electronics: {
    "trade-show": {
      en: {
        title: "A/B Listening Bench",
        venue: "an audio show listening pod",
        activation:
          "Retail buyers switch two headphone modes on the same passage, then request a test unit.",
      },
      zh: {
        title: "双模式试听台",
        venue: "音响展隔音试听位",
        activation: "零售买手用同一段音频切换两种模式，再申领测试样机。",
      },
    },
    expo: {
      en: {
        title: "The Sound Gallery",
        venue: "a multi-zone audio pavilion",
        activation:
          "Walk through commuting, studio and travel listening scenes; save the preferred preset at the last station.",
      },
      zh: {
        title: "声音展廊",
        venue: "多分区音频体验馆",
        activation: "依次体验通勤、工作室和旅行声场，在最后一站保存偏好预设。",
      },
    },
    "open-house": {
      en: {
        title: "Inside the Mix",
        venue: "a distributor listening studio",
        activation:
          "Store staff bring one familiar track and learn how to run a repeatable in-store audition.",
      },
      zh: {
        title: "走进混音间",
        venue: "经销商试听工作室",
        activation: "门店人员带一首熟悉的曲目，练习可复现的店内试听。",
      },
    },
    launch: {
      en: {
        title: "Silence Switch",
        venue: "a listening theatre with reviewer booths",
        activation:
          "Reviewers hear one passage before and after mode switching and capture the exact timestamp for their notes.",
      },
      zh: {
        title: "静音切换",
        venue: "带评测包间的试听发布厅",
        activation: "评测人听同一段音频的模式切换前后差异，记录对应时间点。",
      },
    },
    partner: {
      en: {
        title: "Counter Ready",
        venue: "a retailer merchandising workshop",
        activation:
          "Dealers set up a demo unit, check the listening loop and book a display kit for a named store.",
      },
      zh: {
        title: "门店上样会",
        venue: "零售陈列工作坊",
        activation: "经销商布置样机、核对试听循环，并为具体门店预订展示套件。",
      },
    },
    summit: {
      en: {
        title: "Listening Evidence",
        venue: "an audio panel room with reference headsets",
        activation:
          "Engineers explain a labelled sample clip, then take questions tied to a precise listening moment.",
      },
      zh: {
        title: "聆听证据论坛",
        venue: "配有参考耳机的音频讨论厅",
        activation: "工程师讲解有标记的试听片段，并回答针对具体时间点的问题。",
      },
    },
    roadshow: {
      en: {
        title: "Sound Check Tour",
        venue: "a portable listening room at retail partners",
        activation:
          "The touring host calibrates a reference track at each stop before pairing guests with a local dealer.",
      },
      zh: {
        title: "声场巡回",
        venue: "零售伙伴门店内的移动试听间",
        activation: "巡展负责人逐站校核参考音轨，将体验者交接给本地经销商。",
      },
    },
    retail: {
      en: {
        title: "One Track Only",
        venue: "a temporary headphone bar in an audio shop",
        activation:
          "Shoppers choose one track, toggle two modes and leave with a QR link to the preset they preferred.",
      },
      zh: {
        title: "一首歌试听亭",
        venue: "音响门店内的限时耳机吧",
        activation: "顾客选一首曲目，切换两种模式，扫码带走自己偏好的预设。",
      },
    },
  },
  lifestyle: {
    "trade-show": {
      en: {
        title: "Shade Buyer's Edit",
        venue: "a refillable beauty trade stand",
        activation:
          "Buyers compare shade pairs under fixed light and build a coded shortlist for a starter display.",
      },
      zh: {
        title: "买手色号精选",
        venue: "可替换彩妆展位",
        activation: "买手在固定光源下对比色样，为首批陈列列出带编号的候选色。",
      },
    },
    expo: {
      en: {
        title: "Pigment House",
        venue: "a pigment and packaging pavilion",
        activation:
          "Visitors choose a finish, compare refills and assemble a take-home shade palette on paper.",
      },
      zh: {
        title: "色彩体验馆",
        venue: "色彩与包装主题馆",
        activation: "访客选妆效、比较替换芯，并在纸卡上组合自己的色盘。",
      },
    },
    "open-house": {
      en: {
        title: "Counter Session",
        venue: "a brand studio with artist mirrors",
        activation:
          "Artists demonstrate two finishes, then the guest selects a refill combination for their next display.",
      },
      zh: {
        title: "柜台试色课",
        venue: "设有化妆镜的品牌工作室",
        activation: "彩妆师演示两种妆效，再请来宾为下一次陈列选择替换芯组合。",
      },
    },
    launch: {
      en: {
        title: "Colour Drop",
        venue: "a press studio with daylight-colour lamps",
        activation:
          "Editors shoot colour swatches under controlled lighting and collect the launch-day shade index.",
      },
      zh: {
        title: "新色首发",
        venue: "配有日光色灯具的媒体摄影棚",
        activation: "编辑在受控光线下拍摄色样，领取发布日色号索引。",
      },
    },
    partner: {
      en: {
        title: "Refill Roundtable",
        venue: "a retail partner training loft",
        activation:
          "Partners build a display plan, mark replenishment levels and nominate a store for a pilot.",
      },
      zh: {
        title: "替换芯圆桌",
        venue: "零售伙伴培训空间",
        activation: "伙伴制定陈列方案、标记补货点，并提名一家试点门店。",
      },
    },
    summit: {
      en: {
        title: "Finish Matters",
        venue: "a beauty retail forum with swatch desks",
        activation:
          "A buyer and makeup artist compare two finishes; delegates vote for the assortment worth piloting.",
      },
      zh: {
        title: "妆效研究会",
        venue: "配有试色桌的美妆零售论坛",
        activation: "买手和彩妆师比较两种妆效，代表票选值得试销的组合。",
      },
    },
    roadshow: {
      en: {
        title: "Shade Atlas Tour",
        venue: "a touring shade bar in department stores",
        activation:
          "Guests record local shade preferences on the same chart, then staff compare demand between stops.",
      },
      zh: {
        title: "色谱巡店",
        venue: "百货门店内的巡回试色吧",
        activation: "来宾使用统一色卡记录偏好，门店团队比较各站需求。",
      },
    },
    retail: {
      en: {
        title: "Refill Weekend",
        venue: "a refill bar near the shop entrance",
        activation:
          "Shoppers try two swatches with single-use applicators and pair an existing case with a new refill.",
      },
      zh: {
        title: "换芯周末",
        venue: "门店入口旁的换芯吧",
        activation: "顾客用一次性工具试两款色样，为现有外壳选配新色芯。",
      },
    },
  },
  mobility: {
    "trade-show": {
      en: {
        title: "Fit Before You Ride",
        venue: "a cycle trade stand with static fitting rigs",
        activation:
          "Dealers compare two frame sizes and receive a fit card to use when booking a supervised ride.",
      },
      zh: {
        title: "先适配，再试骑",
        venue: "设有静态调车架的自行车展位",
        activation: "经销商比较两种车架尺码，领取适配卡以预约带队试骑。",
      },
    },
    expo: {
      en: {
        title: "The Commuter Pavilion",
        venue: "a mobility hall with a static fit zone",
        activation:
          "Visitors choose a commute profile, compare accessories and match a frame at the fitting station.",
      },
      zh: {
        title: "通勤车体验馆",
        venue: "设有静态适配区的出行展馆",
        activation: "访客选择通勤场景、比较配件，在调车区匹配车架。",
      },
    },
    "open-house": {
      en: {
        title: "First Lap Saturday",
        venue: "a dealer courtyard beside a proposed closed loop",
        activation:
          "Three groups of twenty receive mechanic-led fitting; the ride lead releases each group only after a route check.",
      },
      zh: {
        title: "周六第一圈",
        venue: "紧邻拟用封闭路线的经销商庭院",
        activation: "三组各二十人由技师完成适配；领骑员确认路线后逐组出发。",
      },
    },
    launch: {
      en: {
        title: "The City Bike Edit",
        venue: "a press courtyard and controlled photo lane",
        activation:
          "Journalists compare loaded and unloaded handling in a supervised session, then interview the designer.",
      },
      zh: {
        title: "城市车发布日",
        venue: "媒体庭院及受控拍摄通道",
        activation: "媒体在带队体验中比较负载与空载操控，随后采访设计师。",
      },
    },
    partner: {
      en: {
        title: "Dealer Fit School",
        venue: "a dealer workshop with fitting rigs",
        activation:
          "Mechanics run peer fittings, exchange signed setup cards and reserve fleet sizes for the next demo day.",
      },
      zh: {
        title: "经销商适配学校",
        venue: "设有调车架的经销商工坊",
        activation: "技师相互完成适配，交换核对后的设置卡，为下一场预留车队尺码。",
      },
    },
    summit: {
      en: {
        title: "Commuter Futures",
        venue: "a mobility forum beside a component gallery",
        activation:
          "Riders map daily route friction; designers turn one recurring observation into a dealer trial brief.",
      },
      zh: {
        title: "通勤设计论坛",
        venue: "毗邻零部件展廊的出行论坛",
        activation: "骑行者标出通勤障碍，设计师据此形成一份门店试用简报。",
      },
    },
    roadshow: {
      en: {
        title: "Fit Van Circuit",
        venue: "a mobile fit van parked at partner dealerships",
        activation:
          "A mechanic records fit and size at each city stop, with local dealers taking the return booking.",
      },
      zh: {
        title: "移动适配车",
        venue: "停靠合作车店的移动适配车",
        activation: "技师在每站记录尺码和适配结果，由当地门店承接预约。",
      },
    },
    retail: {
      en: {
        title: "Ten-Minute Fit",
        venue: "a weekend fitting counter at a bicycle shop",
        activation:
          "Walk-ins compare two saddle positions on a stationary rig and leave with a dealer fitting appointment.",
      },
      zh: {
        title: "十分钟调车台",
        venue: "自行车门店周末调车台",
        activation: "顾客在静态车架上比较两种坐垫位置，领取门店适配预约。",
      },
    },
  },
  interiors: {
    "trade-show": {
      en: {
        title: "Surface Specification Bar",
        venue: "a materials fair stand with raking-light benches",
        activation:
          "Architects compare two finishes under side light and submit a coded sample request for a project board.",
      },
      zh: {
        title: "饰面选型吧",
        venue: "设有侧光台的材料展位",
        activation: "建筑师在侧光下比较两种饰面，为项目材料板提交编码样片申请。",
      },
    },
    expo: {
      en: {
        title: "Material Library Live",
        venue: "a material-library pavilion",
        activation:
          "Visitors trace one slab from finish to installation mock-up, then collect the matching specification sheet.",
      },
      zh: {
        title: "现场材料图书馆",
        venue: "材料图书馆主题展馆",
        activation: "访客沿着同一块板材从饰面看到安装样板，领取对应规格表。",
      },
    },
    "open-house": {
      en: {
        title: "The Sample Table",
        venue: "a design showroom with a project pin-up wall",
        activation:
          "Architects bring a mood board and leave with two coded samples matched to its light and surface brief.",
      },
      zh: {
        title: "样片工作桌",
        venue: "设有项目板墙的设计展厅",
        activation: "建筑师带来情绪板，根据项目光线和表面要求选走两件编码样片。",
      },
    },
    launch: {
      en: {
        title: "Light Across Stone",
        venue: "a materials press gallery with movable lighting",
        activation:
          "Editors photograph one tile under two angles and attach the exact finish code to both images.",
      },
      zh: {
        title: "光掠石面",
        venue: "配有移动光源的材料媒体展廊",
        activation: "编辑在两个光照角度拍摄同一块砖，为两张照片标注准确饰面编号。",
      },
    },
    partner: {
      en: {
        title: "Specifiers' Exchange",
        venue: "a distributor sample library",
        activation:
          "Dealers assemble a mini specification board and confirm which finishes can ship locally.",
      },
      zh: {
        title: "选材伙伴会",
        venue: "经销商材料样品库",
        activation: "经销商组装小型选材板，并核对可在本地供货的饰面。",
      },
    },
    summit: {
      en: {
        title: "The Surface Forum",
        venue: "an architecture forum with sample review tables",
        activation:
          "A specifier annotates two installation details; guests request the drawings that match their project.",
      },
      zh: {
        title: "建筑表面论坛",
        venue: "设有样片评审桌的建筑论坛",
        activation: "选型师标注两个安装节点，来宾申领适合自己项目的图纸。",
      },
    },
    roadshow: {
      en: {
        title: "Spec Kit on Tour",
        venue: "a portable sample wall in design districts",
        activation:
          "Each city host reassembles one coded wall, then records which samples local architects need next.",
      },
      zh: {
        title: "选材箱巡回",
        venue: "设计街区内的可移动样品墙",
        activation: "每站按统一编码复装样品墙，记录当地建筑师下一步需要的样片。",
      },
    },
    retail: {
      en: {
        title: "Touch the Finish",
        venue: "a weekend sample counter in a design store",
        activation:
          "Visitors compare matte and honed finishes in store light, then label a take-home sample pair.",
      },
      zh: {
        title: "触摸饰面",
        venue: "设计商店周末样片柜台",
        activation: "顾客在店内灯光下比较哑光与磨面，为带走的一对样片贴签。",
      },
    },
  },
};
