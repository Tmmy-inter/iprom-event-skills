// Case notes summarize the credited sources. The remaining guidance is from IProM.
export const references = {
  booth: {
    name: "Freeman · Red Hat at GITEX",
    url: "https://www.freeman.com/case-studies/driving-exhibit-engagement-from-afar/",
    en: "The producer describes a one-way visitor journey, gesture-operated demos and a separate space for online meetings with staff.",
    zh: "制作方记录了单向参观动线、手势体验设备，以及用于远程洽谈的独立空间。",
  },
  visual: {
    name: "Pentagram · London Design Festival",
    url: "https://www.pentagram.com/work/london-design-festival-2026",
    en: "The festival identity uses a framing device to show designers’ work across the campaign and signs.",
    zh: "设计团队把“框取作品”用于活动识别与导视，让参展设计作品占据视觉中心。",
  },
  buyer: {
    name: "GCB · IMEX hosted buyers",
    url: "https://www.gcb.de/en/gcb-events-und-messen/messen/imex-frankfurt/gcb-hosted-buyer/",
    en: "GCB’s hosted itinerary paired accommodation and transfers with a commitment to genuine exhibitor appointments.",
    zh: "德国会议局把住宿、接送与真实的展商商务预约安排在同一套接待计划内。",
  },
  language: {
    name: "UNFCCC · COP28 participant information",
    url: "https://unfccc.int/cop28/ifp",
    en: "The participant guide distinguishes registration, badges, interpretation and access instructions. Those are separate information needs for an international visitor.",
    zh: "联合国气候大会参会指南分别说明注册、证件、口译及入场流程。这些是国际来宾不同的信息需求。",
  },
  venue: {
    name: "Messe Frankfurt · IMEX stand designs",
    url: "https://www.messefrankfurt.com/frankfurt/en/location/newsroom/years-of-sustainable-stand-design-at-imex.html",
    en: "The venue’s exhibit team reused structural elements across editions while changing textile graphics and activations.",
    zh: "场馆参展团队跨届复用了结构件，并更换织物画面和互动内容。",
  },
  stage: {
    name: "TEDx · speaker and programme guide",
    url: "https://www.ted.com/tedx/organizer-guide/prepare-speakers-and-program",
    en: "The organizer guide recommends running the presentation from show computers, keeping a backup and rehearsing at the event site.",
    zh: "主办指南建议用现场主控电脑播放，保留备用设备，并在正式场地进行联排。",
  },
  registration: {
    name: "Singapore FinTech Festival · visitor FAQ",
    url: "https://www.fintechfestival.sg/faq",
    en: "The festival explains where guests can upgrade passes and distinguishes delegate and other on-site registration points.",
    zh: "金融科技节分别说明了升级证件的位置与不同参会身份的现场注册安排。",
  },
  lead: {
    name: "IMEX · Know before you go",
    url: "https://frankfurt.imexevents.com/know-before-you-go",
    en: "IMEX describes pre-show messaging, meeting etiquette and lead scanning in its event app.",
    zh: "IMEX 指南列出了会前消息、会面礼仪与活动应用里的线索扫描功能。",
  },
  dubai: {
    name: "Gulfood · exhibitor information",
    url: "https://www.gulfood.com/exhibit-gulfood-wy3w",
    en: "Gulfood distinguishes product sampling from retail selling and refers exhibitors to venue instructions and official contractors.",
    zh: "Gulfood 区分产品试样与现场零售，并引导展商核对场馆说明与指定承办商。",
  },
  frankfurt: {
    name: "Messe Frankfurt · IMEX stand catering",
    url: "https://www.messefrankfurt.com/frankfurt/en/location/newsroom/years-of-sustainable-stand-design-at-imex.html",
    en: "At its IMEX stand the venue used seasonal or regional dishes and vegetarian meals, changing the refreshment offer between editions.",
    zh: "法兰克福展览公司在 IMEX 自有展台采用当季、本地及素食餐点，并按届次调整供应。",
  },
  singapore: {
    name: "Singapore FinTech Festival · food and drink",
    url: "https://www.fintechfestival.sg/faq",
    en: "The festival describes standard, vegetarian or vegan menus and halal-certified options in its zones.",
    zh: "新加坡金融科技节说明其餐区提供常规菜单、素食或纯素菜单，并有经清真认证的选择。",
  },
  "las-vegas": {
    name: "CES · transportation",
    url: "https://www.ces.tech/attendee-guides/transportation/",
    en: "CES runs venue shuttles from selected hotels. Its transport guide lists the covered venues and access arrangements.",
    zh: "CES 从指定酒店提供场馆班车，交通指南列出了服务场馆与无障碍安排。",
  },
  shanghai: {
    name: "CIIE · Catering service",
    url: "https://www.ciie.org/zbh/en/24SER/Food%26Beverage/",
    en: "Shanghai’s import expo published separate visitor dining and group-catering directories, including local snacks, halal choices and multiple group meal formats.",
    zh: "上海进博会分别发布观众餐饮与团餐服务名录，覆盖本地小吃、清真餐和多种团餐形式。",
  },
};

export const procedures = {
  "booth-layout": {
    source: "booth",
    inputs: {
      en: "Obtain a dimensioned plan, fire exits, rigging points, aisle frontage, crated dimensions and the number of staffed positions. Draw arrivals and freight on separate layers.",
      zh: "收集带尺寸的场地图、出口、吊点、临通道面、运输箱尺寸和值守人数，把客流与货运分层绘制。",
    },
    decision: {
      en: "Tape out both layouts at full scale. Run one group through while a replenishment cart passes. If paths cross, relocate stock or switch to a one-way loop; give up display frontage before narrowing the agreed accessible route.",
      zh: "等比例贴线模拟两套布局，让一组来宾与补货车同时通过；动线交叉则移库或改为单向环线，优先缩减陈列面，保留场地方认可的无障碍通道。",
    },
    handoff: {
      en: "Venue lead signs the measured aisle and powered positions. Builder receives two layout options, a dimensioned selected plan, a load-in sequence and a conflict log.",
      zh: "由场地负责人签认实测通道与供电点，向搭建方交付两个备选图、选定尺寸图、进场顺序及冲突清单。",
    },
  },
  "key-visual": {
    source: "visual",
    inputs: {
      en: "Collect brand master, product reference, local language, supplier dielines, viewing distances, lighting and the one action each guest should take.",
      zh: "收集品牌母版、产品编号、当地语言、供应商刀模、观看距离、照明条件，以及希望访客完成的一项动作。",
    },
    decision: {
      en: "Map entrance, station and takeaway to a hierarchy. Entrance gets a short promise and direction; the counter gets proof and sample ID; the takeaway gets the next step. Proof in the real light and scan the printed code from the intended distance.",
      zh: "按入口、体验台与带走物料安排层级。入口放短主张和方向，柜台放证据与样品编号，带走物料说明下一步。按实际光线打样，在预期距离扫码。",
    },
    handoff: {
      en: "Brand lead signs one large proof and one small proof. Supply editable, print-ready and screen exports with language, dimensions, revision and owner on each filename.",
      zh: "品牌负责人签认一大一小两张样稿；交付可编辑、印刷和屏幕文件，文件名包含语种、尺寸、版本及负责人。",
    },
  },
  "appointment-schedule": {
    source: "buyer",
    inputs: {
      en: "Import confirmed visitor roles, buying questions, language, available hosts, meeting tables and actual inter-hall travel time. Flag who may approve travel support.",
      zh: "导入访客岗位、采购议题、语言、可用接待人、桌位及真实跨馆耗时，并标志谁有权批准差旅支持。",
    },
    decision: {
      en: "A meeting consumes a table and a qualified host. Use the smaller capacity. Reserve an overflow window and leave transit time. If a specialist cancels, offer a reschedule before changing the subject expert.",
      zh: "一次会谈同时占用桌位与合格接待人，以较小容量排程；预留机动场和跨馆时间。专家取消，先提供改期，再考虑更换人员。",
    },
    handoff: {
      en: "Account owner confirms the guest, question and slot in one reply. Release guest invitation, host calendar, desk list and exception queue with the same meeting reference.",
      zh: "客户负责人用同一条回复确认来宾、议题与时段；邀请函、接待日历、前台表和异常队列统一使用会谈编号。",
    },
  },
  "interactive-demo": {
    source: "booth",
    inputs: {
      en: "Select one visitor action, a known starting state, the observable result and the device needed to reset it. Reserve the specialist for questions that the interface cannot answer.",
      zh: "确定一项访客操作、已知起始状态、可见结果及复位设备。专家只处理界面无法回答的问题。",
    },
    decision: {
      en: "Run it with a first-time visitor while the host stays silent. If the visitor stalls, simplify that choice. Test a dropped connection, a skipped step, repeated taps and resetting during changeover.",
      zh: "请首次访客独立操作，卡住时简化该选择；测试断网、跳步、重复点击以及换场复位。",
    },
    handoff: {
      en: "Demo lead accepts one observed successful self-run and the offline equivalent. Deliver the click path, reference result, reset cue and escalation contact.",
      zh: "演示负责人见证一次独立成功操作及对应离线流程后签认，交付操作路径、参考结果、复位口令和升级联系人。",
    },
  },
  "multilingual-brochure": {
    source: "language",
    inputs: {
      en: "Build a text–image register with language owner, approved terms, product code, units, source image and local contact. Prioritise editions by actual registrations.",
      zh: "建立含语种负责人、核准术语、产品编码、单位、图片源及本地联系人的图文表。按实际报名语言排序。",
    },
    decision: {
      en: "Freeze codes and unit conventions before translation. On a folded dummy, compare page order, contact route and longest translated caption. Add an extra panel rather than squeezing mandatory copy.",
      zh: "翻译前锁定编码与单位。用实物折样核对翻阅顺序、联系路径和最长译文；必要时增加一栏来容纳必需信息。",
    },
    handoff: {
      en: "Local reviewer signs meaning; product owner signs identifiers. Print a short first run, keep the editable files and prioritise a digital edition for late changes.",
      zh: "当地审核人签认含义，产品负责人签认编码。首批短印，保留可编辑源文件，临时变动优先更新数字版。",
    },
  },
  "venue-brief": {
    source: "venue",
    inputs: {
      en: "Record venue pack version, drawing number, supplier contact and the quote inclusions. Mark loading doors, noise restrictions, storage, power, food service and the accessible guest route.",
      zh: "记录场馆手册版本、图号、供应商联系人及报价包含项，标明货门、噪声、仓储、电力、餐饮和无障碍路线。",
    },
    decision: {
      en: "Separate measured dimensions, quoted services and open assumptions. If a crate cannot clear the smallest door, split the kit or change the load-in point before buying freight.",
      zh: "区分实测尺寸、已报价服务与待确认假设。运输箱无法通过最窄货门时，在购买运输服务前拆分套件或更换进场点。",
    },
    handoff: {
      en: "Venue coordinator returns each open item with a named responder and date. Mark the service cutoff and the fallback if a late request is refused.",
      zh: "场地协调员为每个待办记录答复人和日期，标出订服务截止点，以及临时申请未获批时的替代方式。",
    },
  },
  "screen-playlist": {
    source: "stage",
    inputs: {
      en: "Collect screen map, playback resolutions, audio zones, show caller, live inputs and signed assets. Assign a source and a backup to every output.",
      zh: "收集屏位图、播放分辨率、声音分区、舞台监督、现场信号与核准素材，每个输出均指定信号源和备份。",
    },
    decision: {
      en: "Rehearse loss of signal, out-of-sequence cue and a delayed speaker. The operator repeats the caller’s command before switching; never reveal embargoed content in the public holding loop.",
      zh: "演练掉信号、口令错序与讲者迟到。切换前由操作员复述口令；公开等待循环不得包含禁发内容。",
    },
    handoff: {
      en: "Technical lead accepts an on-screen rehearsal and an offline playback. Deliver a versioned cue sheet with start, duration, sound state, owner and rejoin point.",
      zh: "技术负责人在实屏彩排及离线播放后签认，签发含开始时间、时长、声音状态、负责人及恢复节点的播单。",
    },
  },
  "registration-page": {
    source: "registration",
    inputs: {
      en: "List guest roles, capacity by session, host policy, language, accessibility and dietary requests. Separate necessary operational data from optional follow-up permission.",
      zh: "列出访客身份、场次容量、接待政策、语种、无障碍及餐饮需求，把必要运营资料与可选后续联系许可分开。",
    },
    decision: {
      en: "Test the last place, a duplicate submission, a cancellation and promotion from waitlist. A booking is confirmed only after capacity is assigned. Gate staff see only what check-in requires.",
      zh: "测试最后一席、重复提交、取消和候补递补。分配到名额后才发确认。签到人员只看到入场所需的信息。",
    },
    handoff: {
      en: "Run a test booking through email, desk lookup and a session change. Desk lead signs the offline list and who reconciles changes when connectivity returns.",
      zh: "贯穿确认邮件、前台查询和改期完成一次测试报名。前台负责人签认离线名单，并明确联网后由谁核对变更。",
    },
  },
  "host-cue-cards": {
    source: "stage",
    inputs: {
      en: "Name the door host, demonstrator, queue lead and exception owner. Identify situations each role can resolve, the transfer point and a phrase the next host recognises.",
      zh: "明确入口接待、讲解、排队和异常处理负责人，列出各岗可解决的问题、交接点及下一岗能识别的交接口令。",
    },
    decision: {
      en: "Simulate a late guest, a visitor who needs a seat and a product question outside the approved script. A good handoff gives the next host the guest’s question before the guest repeats it.",
      zh: "演练迟到、需要座椅和超出核准口径的问题。交接时先把问题告诉下一岗，避免来宾重复叙述。",
    },
    handoff: {
      en: "Floor manager initials each tested card. Print a short shift version, designate the backup person and keep contact details on the crew copy only.",
      zh: "现场经理逐张确认经过演练的手卡。打印短版班次卡，指定替岗人，只在工作人员版保留联系方式。",
    },
  },
  "event-follow-up": {
    source: "lead",
    inputs: {
      en: "Capture contact preference, topic, promised material, consent where relevant, owner and next-action date alongside the meeting reference.",
      zh: "按会谈编号记录联系偏好、议题、承诺资料、适用的授权、负责人及下一步日期。",
    },
    decision: {
      en: "Group by promise: sample, technical review or buying discussion. The owner verifies the attachment matches the product discussed; deduplicate when several staff scanned the same visitor.",
      zh: "按承诺分类：寄样、技术评审或采购洽谈。负责人核对附件与谈及产品相符；多个岗位扫描同一来宾时合并记录。",
    },
    handoff: {
      en: "Send only after the account owner checks the draft and contact preference. Report completed next actions and unresolved promises separately from scan totals.",
      zh: "客户负责人复核草稿和联系偏好后再发。将已完成的后续动作、未兑现承诺与扫描人数分开统计。",
    },
  },
};

export const locations = {
  frankfurt: {
    programme: {
      en: "Compare a walkable fair-district hotel with a station hotel. Have the floor manager time the trip to the assigned hall before the first shift. Schedule a compact morning buyer meeting with a daytime return option.",
      zh: "比较可步行抵馆与车站附近的酒店；请现场经理按首班时间走到指定展厅计时。优先安排上午紧凑洽谈，给当日返程者留出余量。",
    },
    hospitality: {
      en: "Ask the caterer for seasonal finger food, a vegetarian option and water. Put coffee pickup outside the demonstration queue and plan return of reusable cups.",
      zh: "向餐饮方询价时令小食、素食和饮水。取咖啡点避开展示排队口，并安排可重复使用杯具的回收。",
    },
  },
  dubai: {
    programme: {
      en: "Offer an indoor daytime session. Before fixing invitation times ask the local host about the actual dates, guest availability and prayer breaks. If the dates overlap Ramadan, offer an after-sunset hospitality option after verifying the local time.",
      zh: "安排室内日场，定稿邀请前让当地接待方核对具体日期、来宾空闲时段和礼拜休息。若适逢斋月，可在核实当地日落时间后增设晚间接待。",
    },
    hospitality: {
      en: "Ask for documented halal options, non-alcoholic drinks and ingredient labels. For sampling obtain the venue’s instructions for this edition. Separate tasting, water and handwashing from demo equipment.",
      zh: "向供应商索取清真选项的证明、无酒精饮品与配料标签。试吃前核实本届场馆要求；试饮、饮水和清洁点与设备体验区分开。",
    },
  },
  singapore: {
    programme: {
      en: "Offer compact timed appointments and a sheltered route between check-in and the venue. Time the transfer from the suggested hotel at the actual morning briefing hour and publish an indoor wet-weather meeting point.",
      zh: "采用紧凑预约时段，签到到场馆选择有遮蔽路线；按晨会时刻实测酒店至场馆时间，并公布雨天室内集合点。",
    },
    hospitality: {
      en: "Order against actual requests: halal-certified meals from a verified supplier where required, vegetarian choices, and plainly labelled standard meals. Separate serving utensils, queues and collection labels.",
      zh: "按实报需求订餐；有需要时向经核验供应商订清真认证餐，另备素食与标识清楚的常规餐。分开取餐标签、餐具及队列。",
    },
  },
  "las-vegas": {
    programme: {
      en: "Time the hotel-to-hall journey including boarding and the hall walk. Compare an event-shuttle hotel with a walkable alternative; cost an independent transfer for early crew calls outside shuttle hours.",
      zh: "酒店到展厅的测试要包含等候、上车及馆内步行。比较活动班车酒店与可步行方案；早于班车的工作人员单算接驳。",
    },
    hospitality: {
      en: "Build a short service break with water, labelled grab-and-go portions and a preordered dietary alternative. Check hall catering, handling fees and delivery windows before ordering; confirm headcount with the shift lead.",
      zh: "安排短休，配饮水、带配料标识的便携餐和预订特殊餐。下单前核对场馆餐饮、服务费和送达时段，与班组负责人确认份数。",
    },
  },
  shanghai: {
    programme: {
      en: "For cross-city buyers, compare Hongqiao-area rooms with a rail-connected alternative and test the route to the specified entrance. Supply bilingual gate, hall and booth details plus an offline map.",
      zh: "跨城采购团比较虹桥周边与轨交可达酒店，实测至指定入口的路线。邀请中附双语门号、展厅及展位编号，并提供离线地图。",
    },
    hospitality: {
      en: "Offer separately costed boxed lunches for working sessions and a seated meal for invited groups. Ask about vegetarian, halal and other dietary needs. Use a hall-approved caterer and stagger delivery away from the guest queue.",
      zh: "工作场和邀请团分别核价盒餐与桌餐。收集素食、清真及其他需求；由场馆认可的供应商分批送餐，避开来宾排队时段。",
    },
  },
};

export const audiences = {
  industrial: {
    invite: {
      en: "plant engineer plus the buyer who owns the retrofit budget; ask for one labelled sample",
      zh: "产线工程师及掌握改造预算的采购；请带一件已标注样件",
    },
    controls: {
      en: "Keep visitors clear of moving equipment. Use a guarded cell or a recorded inspection; the applications engineer owns the stop decision.",
      zh: "来宾与运动设备分隔。采用带防护的工位或录像，由应用工程师决定停演。",
    },
  },
  software: {
    invite: {
      en: "service owner and IT integrator; request one anonymised routing scenario",
      zh: "服务负责人和 IT 集成人员；请准备一个已匿名化路由场景",
    },
    controls: {
      en: "Use synthetic tickets, reset the sandbox per guest and keep production credentials off the demo station.",
      zh: "用模拟工单，每位访客体验后重置沙盒，现场设备不得载入生产凭据。",
    },
  },
  medical: {
    invite: {
      en: "clinical educator plus the equipment decision-maker; ask which training step is unclear",
      zh: "临床培训师与设备选购负责人；先问清疑惑的培训步骤",
    },
    controls: {
      en: "Use training phantoms or approved teaching images. Keep clinical decisions and patient data outside the demonstration; route technical questions to the trainer.",
      zh: "仅用教学仿体或已核准教学图像；不用患者资料，不现场作临床判断，技术问题交培训师。",
    },
  },
  food: {
    invite: {
      en: "menu buyer and beverage operator; ask about serving format, ingredients and intended volume",
      zh: "菜单采购与饮品运营；确认出杯形式、配料要求及预计用量",
    },
    controls: {
      en: "Match blend, portion size and sample code on every flight. Keep ingredients at the pour point and provide a no-tasting route for guests who decline.",
      zh: "每轮对齐拼配、试饮份量与编码，配料信息放在试饮点；拒绝试饮者可沿旁路直接咨询。",
    },
  },
  electronics: {
    invite: {
      en: "retail buyer and reviewer; identify playback source and intended retail environment",
      zh: "零售采购与评测者；先确认播放源和拟应用的门店环境",
    },
    controls: {
      en: "Use the same reference clip across modes; clean shared contact surfaces, track loan serials and assign one spare unit.",
      zh: "各模式使用同一参考音轨，清洁共用接触面，记录样机序列号，并指定一台备用机。",
    },
  },
  lifestyle: {
    invite: {
      en: "category buyer and artist; collect the intended display size and shade family",
      zh: "品类买手与彩妆师；收集拟陈列尺寸与色系",
    },
    controls: {
      en: "Use single-use applicators and shade-coded references. Keep untouched stock separate from testers and photograph proofs under the agreed light.",
      zh: "使用一次性工具与编码色卡，正品库存与试用装分开，在约定光源下拍摄校样。",
    },
  },
  mobility: {
    invite: {
      en: "dealer and rider or fit mechanic; collect use case and requested frame size",
      zh: "经销商与骑行者或调车技师；收集用途和意向尺码",
    },
    controls: {
      en: "Start with static fitting. An outdoor ride additionally needs a checked route, qualified lead, suitable fleet and local approvals; switch to indoor fitting if any are missing.",
      zh: "先做静态适配。户外试骑另需核验路线、领骑人、可用车辆和属地许可；条件未齐全则改为室内适配。",
    },
  },
  interiors: {
    invite: {
      en: "architect and specification buyer; request a project board with finish and light constraints",
      zh: "建筑师与选型采购；请提供注明饰面和光照要求的项目板",
    },
    controls: {
      en: "Label both finish and batch, log sample loans and move heavy slabs before guest admission. Verify each finish under the intended light.",
      zh: "标明饰面与批次，登记样片借出，重型板材在来宾进场前完成移动，并在目标光线下核对饰面。",
    },
  },
};

export const formats = {
  "trade-show": {
    en: "Reserve meetings for accounts with a live sourcing brief; offer open demos to aisle traffic. Track badge scan, actual demo and agreed next action as three separate events.",
    zh: "为有明确采购项目的客户预留洽谈，通道访客可参加开放演示。将扫码、实际体验和约定下一步分为三个指标。",
  },
  expo: {
    en: "Separate exhibitor, trade visitor and public access. Assign one hall lead per zone; at each handoff mark the next stand on the visitor’s map. Count unique completions at the exit.",
    zh: "区分展商、专业观众与公众通行，每区设馆区负责人；每次交接标出下一站，出口统计完成体验的独立访客。",
  },
  "open-house": {
    en: "Hosts invite existing accounts with a named question. Cap each group at the number the specialist can supervise. Give visitors a seated alternative and recheck staff-only boundaries before every tour.",
    zh: "由接待人按具名问题邀请既有客户。每组人数以专家可照看的容量为准，提供就座替代路线，每轮复核员工专用区边界。",
  },
  launch: {
    en: "Separate press, reviewers and trade buyers on the RSVP. Hold press assets until the agreed reveal cue. Book interview slots and log which reviewer borrowed which unit.",
    zh: "报名区分媒体、评测人与渠道采购；到约定揭晓口令再发媒体资料。预排采访时段，登记评测人及其借用样机。",
  },
  partner: {
    en: "Assign tables by territory and purchasing role. Keep commercial terms in the closed session. End each account meeting with an owner, a pilot store and a date to confirm.",
    zh: "按区域和采购角色排桌，商务条款限闭门讨论；每次洽谈结束登记负责人、试点门店与确认日期。",
  },
  summit: {
    en: "Invite experts by topic and delegates by learning need. Publish track times with transit buffers, reserve seats for access needs and route unanswered questions to a named clinic lead.",
    zh: "按议题邀请专家、按学习需求邀请代表；分论坛间留转场时间，预留便利座位，未答问题交给具名问答负责人。",
  },
  roadshow: {
    en: "Invite locally before the central mailing. Inspect one crate manifest at dispatch and arrival; have the next city confirm its local host and test slot before freight leaves.",
    zh: "先由本地主办方邀约，再发全国邮件。发货和收货使用同一箱单；转运前要求下一站确认接待人及测试时段。",
  },
  retail: {
    en: "Reserve a few guided slots for high-intent guests; leave capacity for walk-ins. Issue return times when the queue reaches the staffed limit and separate sample pickup from the normal store checkout.",
    zh: "为高意向来宾预留少量带领时段，保留散客名额。队列达到人手上限时发回场时间，样品领取与门店日常收银分开。",
  },
};
