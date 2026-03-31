import { ScenarioTheme, SceneData } from '@/types';

// 山体滑坡场景 - 敬畏生命与价值抉择
const landslideScenes: SceneData[] = [
  {
    id: 'landslide-1',
    bgColor: 'from-amber-900 to-stone-800',
    icon: '🏔️',
    title: '山区徒步',
    text: '你和同学们正在山区进行野外考察，突然天空乌云密布，远处传来隆隆声响。老师大喊："大家快撤离！"但此时你发现，通往安全区域的小路旁，有一名年迈的村民摔倒在泥泞中，动弹不得。',
    choices: [
      {
        text: '立即冲过去搀扶老人',
        next: 'landslide-2a',
        daofa: {
          content: '你展现了对他人的关爱和责任担当，这是敬畏生命的重要体现。',
          exam: '在危急时刻，帮助他人体现了社会主义核心价值观中的友善品质。',
          type: 'success',
        },
      },
      {
        text: '大声呼救，让老师来处理',
        next: 'landslide-2b',
        daofa: {
          content: '及时寻求成年人帮助是明智的选择，但也要保持对他人的关注。',
          exam: '未成年人在遇到紧急情况时，应该首先确保自身安全，再寻求帮助。',
          type: 'warning',
        },
      },
      {
        text: '跟随大队伍快速撤离',
        next: 'landslide-2c',
        daofa: {
          content: '自我保护是基础，但忽视他人困境值得反思。',
          exam: '生命至上，但如何在确保自身安全的同时伸出援手，需要我们思考。',
          type: 'warning',
        },
      },
    ],
  },
  {
    id: 'landslide-2a',
    bgColor: 'from-amber-800 to-stone-700',
    icon: '🤝',
    title: '生命的选择',
    text: '你冲向老人，用力搀扶起他。就在你们刚刚站稳时，几块碎石从山坡滚落。老人指着一条隐蔽的小路说："孩子，走这边！"这条路虽然陡峭，但可以绕过危险区域。你发现还有两个同学落在了后面。',
    choices: [
      {
        text: '让老人先走，我去接应同学',
        next: 'landslide-3a',
        daofa: {
          content: '你的选择体现了责任与担当，对生命的尊重不分对象。',
          exam: '在灾难面前，团结互助是中华民族的传统美德。',
          type: 'success',
        },
      },
      {
        text: '护送老人，同时大声提醒同学跟上来',
        next: 'landslide-3b',
        daofa: {
          content: '兼顾多方安全，展现了理性思考能力。',
          exam: '在紧急情况下，做出合理判断需要冷静的头脑。',
          type: 'success',
        },
      },
    ],
  },
  {
    id: 'landslide-2b',
    bgColor: 'from-stone-700 to-gray-800',
    icon: '📢',
    title: '寻求帮助',
    text: '老师听到呼救后立即安排两名同学去帮助老人，同时带领其他人快速向安全地带转移。你注意到老人的家就在附近的山脚下，可能还有其他村民不知道危险即将来临。',
    choices: [
      {
        text: '主动提出去通知村民撤离',
        next: 'landslide-3c',
        daofa: {
          content: '主动承担社会责任，展现了公民意识。',
          exam: '积极参与社会公共事务是公民的基本素养。',
          type: 'success',
        },
      },
      {
        text: '跟随老师，相信大人会处理好',
        next: 'landslide-3d',
        daofa: {
          content: '信任成年人是合理的，但也要培养主动担当的意识。',
          exam: '在确保安全的前提下，我们可以为他人做更多。',
          type: 'warning',
        },
      },
    ],
  },
  {
    id: 'landslide-2c',
    bgColor: 'from-gray-700 to-slate-800',
    icon: '🏃',
    title: '安全第一',
    text: '你跟随大队伍快速撤离到了安全地带。回头望去，山坡开始出现裂缝。老师正在清点人数，发现有两名同学和那名老人都不见了踪影。',
    choices: [
      {
        text: '告诉老师你看到的情况',
        next: 'landslide-3e',
        daofa: {
          content: '提供关键信息是对他人负责的表现。',
          exam: '即使之前选择离开，现在提供信息仍然可以挽救生命。',
          type: 'success',
        },
      },
      {
        text: '保持沉默，庆幸自己安全了',
        next: 'landslide-ending-bad',
        daofa: {
          content: '沉默可能导致他人陷入危险，值得深思。',
          exam: '生命是宝贵的，漠视他人生命是不负责任的行为。',
          type: 'danger',
        },
      },
    ],
  },
  {
    id: 'landslide-3a',
    bgColor: 'from-emerald-800 to-teal-900',
    icon: '💪',
    title: '英雄归来',
    text: '你成功找到了落后的同学，带领他们从小路安全撤离。所有人安全到达集合点后，你们得知滑坡造成了部分道路损毁，但因为撤离及时，没有人受伤。',
    choices: [],
    ending: {
      type: 'success',
      title: '生命守护者',
      content: '你在危机时刻做出了正确的选择，用实际行动诠释了"敬畏生命"的真谛。你的勇气和担当，不仅保护了自己，也帮助了他人。这就是生命教育想要传达的核心价值——每一个生命都值得被尊重和保护。',
    },
  },
  {
    id: 'landslide-3b',
    bgColor: 'from-emerald-700 to-teal-800',
    icon: '🌟',
    title: '智慧的抉择',
    text: '你成功带领老人和同学安全撤离。老人紧紧握着你的手说："孩子，谢谢你给了我第二次生命。"这一刻，你深深感受到生命的重量和珍贵。',
    choices: [],
    ending: {
      type: 'success',
      title: '生命的重量',
      content: '你的冷静和担当，让多条生命得到了保全。这次经历让你明白，生命不仅是自己的，也是与他人相互联系的。珍惜生命、尊重生命，从身边的小事做起。',
    },
  },
  {
    id: 'landslide-3c',
    bgColor: 'from-emerald-700 to-green-800',
    icon: '🏘️',
    title: '社区英雄',
    text: '你在老师陪同下成功通知了村民们撤离。滑坡发生时，所有人都已安全转移。村民们感激地看着你们，这一刻，你感受到了作为社会一分子的责任和骄傲。',
    choices: [],
    ending: {
      type: 'success',
      title: '责任与担当',
      content: '你用实际行动诠释了什么是社会责任。在危机面前挺身而出，是每个公民应有的品质。这次经历让你更加理解"生命共同体"的意义。',
    },
  },
  {
    id: 'landslide-3d',
    bgColor: 'from-yellow-700 to-amber-800',
    icon: '🤔',
    title: '安全到达',
    text: '你们安全到达了集合点，老师组织救援队回去搜寻，最终成功救出了所有人。虽然没有直接参与救援，但这次经历让你开始思考：在面对类似情况时，我能做得更多吗？',
    choices: [],
    ending: {
      type: 'warning',
      title: '反思与成长',
      content: '安全是第一位的，但这次经历给你留下了深深的思考。生命的价值在于相互关爱，在确保自身安全的前提下，我们能为他人做些什么？这是一个值得终身思考的问题。',
    },
  },
  {
    id: 'landslide-3e',
    bgColor: 'from-yellow-600 to-amber-700',
    icon: '💬',
    title: '关键信息',
    text: '老师根据你提供的信息，立即组织救援队进行搜救。最终，两名同学和老人都被成功救出。虽然之前的决定让你感到不安，但你的信息挽救了生命。',
    choices: [],
    ending: {
      type: 'warning',
      title: '亡羊补牢',
      content: '虽然最初选择了离开，但最终你用行动弥补了遗憾。生命的价值在于每一个当下的选择，永远不会太晚去做正确的事。这次经历将成为你成长的重要一课。',
    },
  },
  {
    id: 'landslide-ending-bad',
    bgColor: 'from-red-900 to-gray-900',
    icon: '😔',
    title: '遗憾的结局',
    text: '由于没有及时提供信息，救援队错过了最佳救援时间。虽然最终找到了所有人，但其中一名同学受了重伤。面对这个结果，你的内心充满了懊悔...',
    choices: [],
    ending: {
      type: 'danger',
      title: '深刻的教训',
      content: '这个结局让你深刻认识到：漠视他人生命会带来无法弥补的遗憾。生命教育不仅是学习如何保护自己，更是学习如何在力所能及的范围内帮助他人。希望这次教训能成为你未来做出正确选择的动力。',
    },
  },
];

// 校园地震场景 - 生命韧性与互助精神
const earthquakeScenes: SceneData[] = [
  {
    id: 'earthquake-1',
    bgColor: 'from-orange-800 to-stone-700',
    icon: '🏫',
    title: '课堂上的震动',
    text: '正在上物理课时，突然教室开始剧烈摇晃。书本从桌上滑落，天花板发出嘎吱声。老师大喊："地震了！快躲到桌子下面！"你的座位在教室后排靠窗位置。',
    choices: [
      {
        text: '立即钻到课桌下，保护头部',
        next: 'earthquake-2a',
        daofa: {
          content: '正确执行地震避险要领，展现了良好的安全意识。',
          exam: '地震发生时，应首先就近躲避，保护好头部，等待主震过后再撤离。',
          type: 'success',
        },
      },
      {
        text: '冲向门口逃离教室',
        next: 'earthquake-2b',
        daofa: {
          content: '地震时立即逃跑是危险的行为，容易受伤。',
          exam: '地震发生时应该"先躲后跑"，盲目逃跑可能导致被坠物砸伤。',
          type: 'danger',
        },
      },
      {
        text: '帮助附近同学一起躲到桌子下',
        next: 'earthquake-2c',
        daofa: {
          content: '在确保自身安全的前提下帮助他人，体现了互助精神。',
          exam: '在集体中，我们要学会相互关照，共同应对危机。',
          type: 'success',
        },
      },
    ],
  },
  {
    id: 'earthquake-2a',
    bgColor: 'from-orange-700 to-stone-600',
    icon: '🛡️',
    title: '坚守与等待',
    text: '你紧抓桌腿，蜷缩在桌子下面。主震持续了约30秒，教室里一片混乱。震动稍停后，你听到老师喊："有序撤离！不要推挤！"你发现前门被倒塌的书柜堵住了。',
    choices: [
      {
        text: '尝试和同学们一起移开书柜',
        next: 'earthquake-3a',
        daofa: {
          content: '团结协作解决问题，体现了集体主义精神。',
          exam: '在面对困难时，集体的力量往往大于个人。',
          type: 'success',
        },
      },
      {
        text: '寻找其他出口，从窗户逃生',
        next: 'earthquake-3b',
        daofa: {
          content: '寻找替代出口是正确的思路，但要注意安全。',
          exam: '在紧急情况下要保持冷静，评估各种逃生方案的安全性。',
          type: 'warning',
        },
      },
    ],
  },
  {
    id: 'earthquake-2b',
    bgColor: 'from-red-800 to-gray-800',
    icon: '⚠️',
    title: '仓促的代价',
    text: '你冲向门口时，一块天花板碎片砸中了你的肩膀。你踉跄了一下，但强忍疼痛继续跑。到达走廊时，你发现楼道里挤满了惊慌的人群，场面一片混乱。',
    choices: [
      {
        text: '忍痛加入疏散队伍，有序撤离',
        next: 'earthquake-3c',
        daofa: {
          content: '即使受伤也要保持冷静，有序撤离是正确的选择。',
          exam: '在群体疏散中，遵守秩序才能确保所有人的安全。',
          type: 'success',
        },
      },
      {
        text: '大声喊叫试图突围',
        next: 'earthquake-3d',
        daofa: {
          content: '制造混乱可能危及他人和自己。',
          exam: '恐慌是灾难中最危险的敌人，冷静才能自救救人。',
          type: 'danger',
        },
      },
    ],
  },
  {
    id: 'earthquake-2c',
    bgColor: 'from-teal-700 to-emerald-800',
    icon: '🤝',
    title: '患难见真情',
    text: '你和同桌一起躲在桌子下，互相抓紧对方的手。主震结束后，老师组织大家有序撤离。在楼梯间，你发现一位同学因为腿伤无法快速移动。',
    choices: [
      {
        text: '主动留下搀扶受伤同学',
        next: 'earthquake-3e',
        daofa: {
          content: '在他人需要时伸出援手，体现了中华民族的互助美德。',
          exam: '帮助他人不仅是道德要求，也是社会和谐的基础。',
          type: 'success',
        },
      },
      {
        text: '告诉老师有人受伤，自己跟随队伍撤离',
        next: 'earthquake-3f',
        daofa: {
          content: '及时报告是负责任的表现，但要相信自己的能力。',
          exam: '在确保安全的前提下，我们可以在力所能及的范围内帮助他人。',
          type: 'warning',
        },
      },
    ],
  },
  {
    id: 'earthquake-3a',
    bgColor: 'from-emerald-700 to-green-800',
    icon: '💪',
    title: '众志成城',
    text: '在老师指挥下，几名同学合力移开了书柜。大家有序从前门撤离，安全到达操场。你发现自己的手臂有些擦伤，但看到同学们都安全，内心充满温暖。',
    choices: [],
    ending: {
      type: 'success',
      title: '生命的韧性',
      content: '这次地震让你深刻体会到了团结的力量。面对灾难，个人的力量是有限的，但当大家齐心协力时，就能克服重重困难。生命的韧性不仅体现在个人身上，更体现在集体的互助中。',
    },
  },
  {
    id: 'earthquake-3b',
    bgColor: 'from-yellow-700 to-orange-800',
    icon: '🪟',
    title: '险中求存',
    text: '你从窗户跳到安全区域，虽然有些擦伤，但成功逃离。然而，你一直担心教室里的同学们...',
    choices: [],
    ending: {
      type: 'warning',
      title: '独立的代价',
      content: '你成功自救了，但单独行动也带来了风险。在集体中，我们需要平衡个人判断与听从指挥。这次经历提醒我们：团队协作往往比单打独斗更有效。',
    },
  },
  {
    id: 'earthquake-3c',
    bgColor: 'from-emerald-600 to-teal-700',
    icon: '🏃‍♂️',
    title: '坚韧前行',
    text: '你忍着疼痛有序撤离，成功到达操场。医护人员检查了你的伤势，只是轻微擦伤。老师的表扬让你感到，遵守秩序的行为是正确的。',
    choices: [],
    ending: {
      type: 'success',
      title: '规矩与安全',
      content: '虽然之前的冲动带来了伤害，但你在关键时刻保持了理智。这次经历让你明白：遵守规则不仅是对自己负责，也是对他人负责。生命的价值在于从错误中学习。',
    },
  },
  {
    id: 'earthquake-3d',
    bgColor: 'from-red-800 to-gray-900',
    icon: '😱',
    title: '混乱的代价',
    text: '你的大喊大叫引发了更大的恐慌，有人被推倒踩踏。消防员最终控制了局面，但有人因此受伤更重...',
    choices: [],
    ending: {
      type: 'danger',
      title: '深刻的反思',
      content: '这次经历给你上了沉重的一课。在灾难面前，恐慌是最可怕的敌人。控制情绪、保持冷静，不仅是自我保护的需要，也是对他人的责任。希望这个教训能让你在未来变得更加成熟。',
    },
  },
  {
    id: 'earthquake-3e',
    bgColor: 'from-emerald-600 to-green-700',
    icon: '❤️',
    title: '生命同行',
    text: '你搀扶着受伤同学缓慢下楼，在路上又帮助了另一名同学。当你们最后走出教学楼时，操场上响起了掌声。被帮助的同学紧紧握着你的手说："谢谢你救了我。"',
    choices: [],
    ending: {
      type: 'success',
      title: '互助的光芒',
      content: '你的选择诠释了"生命共同体"的深刻含义。在危难时刻，伸出援手不仅是道德的呼唤，更是人性的光辉。每一个善良的举动，都能照亮他人生命的道路。这就是生命教育想要传递的核心价值。',
    },
  },
  {
    id: 'earthquake-3f',
    bgColor: 'from-yellow-600 to-amber-700',
    icon: '📢',
    title: '尽职与反思',
    text: '老师立即派人救助受伤同学，你安全到达操场。看着受伤同学被背出来，你心中有一丝遗憾：也许我也可以做到的...',
    choices: [],
    ending: {
      type: 'warning',
      title: '信任与成长',
      content: '你做出了合规的选择，也成功帮助了同学。但这个经历也让你思考：在未来的日子里，我能如何变得更勇敢、更有担当？生命教育是一个持续的过程，每一次经历都是成长的机会。',
    },
  },
];

// 城市暴雨场景 - 珍爱生命与社会贡献
const rainstormScenes: SceneData[] = [
  {
    id: 'rainstorm-1',
    bgColor: 'from-slate-800 to-blue-900',
    icon: '🌧️',
    title: '暴雨来袭',
    text: '放学后，你和同学们在公交站台等车。突然天空电闪雷鸣，倾盆大雨倾泻而下。街道很快积水成河，一辆公交车在积水中熄火，车门打不开，车内乘客开始恐慌。',
    choices: [
      {
        text: '立即拨打119和110报警',
        next: 'rainstorm-2a',
        daofa: {
          content: '及时寻求专业救援是最明智的选择。',
          exam: '在遇到超出个人能力的情况时，及时寻求帮助是负责任的表现。',
          type: 'success',
        },
      },
      {
        text: '尝试帮助车内乘客打开车门',
        next: 'rainstorm-2b',
        daofa: {
          content: '愿意帮助他人的精神值得肯定，但要注意自身安全。',
          exam: '在施救前要评估风险，不要让自己也陷入危险。',
          type: 'warning',
        },
      },
      {
        text: '先确保自己安全，远离危险区域',
        next: 'rainstorm-2c',
        daofa: {
          content: '自我保护是基础，但也要关注他人。',
          exam: '生命安全是第一位的，但我们也要思考如何在确保安全的前提下帮助他人。',
          type: 'warning',
        },
      },
    ],
  },
  {
    id: 'rainstorm-2a',
    bgColor: 'from-blue-700 to-indigo-800',
    icon: '📞',
    title: '专业救援',
    text: '救援人员很快到达现场，开始疏散被困乘客。你注意到附近还有几个低洼地段可能有车辆被困。消防员询问是否有人熟悉周边地形。',
    choices: [
      {
        text: '主动提供周边低洼地段信息',
        next: 'rainstorm-3a',
        daofa: {
          content: '主动为社会做贡献，体现了公民责任感。',
          exam: '积极参与社会事务是现代公民的基本素养。',
          type: 'success',
        },
      },
      {
        text: '安静等待，让专业人员处理',
        next: 'rainstorm-3b',
        daofa: {
          content: '不添乱也是一种负责任的态度。',
          exam: '有时候，最好的帮助是不给救援人员增加负担。',
          type: 'warning',
        },
      },
    ],
  },
  {
    id: 'rainstorm-2b',
    bgColor: 'from-cyan-700 to-blue-800',
    icon: '🚐',
    title: '伸出援手',
    text: '你蹚水来到公交车旁，发现水位已经接近车窗。车内一名老人呼吸困难，显然需要紧急救助。你用力拉车门，但门纹丝不动。',
    choices: [
      {
        text: '大声呼救，组织周围人一起帮忙',
        next: 'rainstorm-3c',
        daofa: {
          content: '团结协作能创造更大的力量。',
          exam: '在个人力量不足时，寻求集体帮助是智慧的选择。',
          type: 'success',
        },
      },
      {
        text: '尝试打破车窗救人',
        next: 'rainstorm-3d',
        daofa: {
          content: '勇气可嘉，但方法需要谨慎。',
          exam: '在紧急救援中，要注意方法，避免造成二次伤害。',
          type: 'warning',
        },
      },
    ],
  },
  {
    id: 'rainstorm-2c',
    bgColor: 'from-slate-600 to-gray-700',
    icon: '🏠',
    title: '安全第一',
    text: '你跑到了附近的高处避险，看到救援队已经开始工作。手机收到暴雨红色预警，提醒所有人不要外出。',
    choices: [
      {
        text: '用社交媒体转发预警信息，提醒朋友注意安全',
        next: 'rainstorm-3e',
        daofa: {
          content: '利用自己的方式为社会做贡献，值得肯定。',
          exam: '在信息时代，传播正确信息也是社会责任。',
          type: 'success',
        },
      },
      {
        text: '关掉手机，专心等雨停',
        next: 'rainstorm-3f',
        daofa: {
          content: '保持安全是正确的，但也可以思考更多可能性。',
          exam: '保护自己的同时，我们也可以用更多方式帮助社会。',
          type: 'warning',
        },
      },
    ],
  },
  {
    id: 'rainstorm-3a',
    bgColor: 'from-emerald-700 to-teal-800',
    icon: '🗺️',
    title: '信息的力量',
    text: '你的信息帮助救援队发现了另外两处被困车辆，成功救出了十几名被困群众。救援队长握着你的手说："你的信息挽救了生命。"',
    choices: [],
    ending: {
      type: 'success',
      title: '公民的力量',
      content: '你用看似微小的举动，为救援工作提供了重要帮助。这就是公民社会责任的体现——每一个普通人都可以用自己的方式为社会做出贡献。珍爱生命不仅是保护自己，也是在保护他人的生命。',
    },
  },
  {
    id: 'rainstorm-3b',
    bgColor: 'from-yellow-600 to-amber-700',
    icon: '🙏',
    title: '安全撤离',
    text: '救援工作顺利完成，所有被困人员安全获救。你在远处默默注视着这一切，心中泛起复杂的情绪。',
    choices: [],
    ending: {
      type: 'warning',
      title: '旁观者的反思',
      content: '保持安全是正确的，但这次经历也许让你思考：在未来的日子里，我能为这个社会做些什么？每一份力量都很重要，每一个善举都值得被铭记。',
    },
  },
  {
    id: 'rainstorm-3c',
    bgColor: 'from-emerald-600 to-green-700',
    icon: '👥',
    title: '众人的力量',
    text: '你的呼救引来了十几名路人，大家合力成功打开了车门，帮助乘客安全撤离。老人握着你的手说："谢谢你，孩子。"',
    choices: [],
    ending: {
      type: 'success',
      title: '团结就是力量',
      content: '你的号召力挽救了多条生命。这次经历让你深刻体会到：一个人的力量是有限的，但当大家齐心协力时，就能创造奇迹。这就是社会贡献的意义——用自己的行动影响和带动他人。',
    },
  },
  {
    id: 'rainstorm-3d',
    bgColor: 'from-amber-600 to-orange-700',
    icon: '🔨',
    title: '勇敢尝试',
    text: '你找到一根铁棍试图破窗，但没有成功。这时救援队到达，用专业工具成功救出了所有乘客。虽然你没能直接救人，但你的努力没有白费。',
    choices: [],
    ending: {
      type: 'warning',
      title: '勇气的价值',
      content: '你的勇气值得肯定。虽然最终是专业人员完成了救援，但你的努力展现了对他人的关爱。学会正确的救援方法，在未来你将能做得更好。这就是成长的过程。',
    },
  },
  {
    id: 'rainstorm-3e',
    bgColor: 'from-emerald-600 to-cyan-700',
    icon: '📱',
    title: '信息的传递者',
    text: '你的转发让更多人及时了解了危险，避免了更多意外发生。雨停后，你收到了多条感谢消息，朋友们说你的提醒让他们躲过了危险。',
    choices: [],
    ending: {
      type: 'success',
      title: '信息的守护者',
      content: '在信息时代，传播正确的信息也是一种社会责任。你的转发可能挽救了很多人的生命。这就是公民素养的体现——用自己的方式为社会做贡献，无论大小。',
    },
  },
  {
    id: 'rainstorm-3f',
    bgColor: 'from-gray-600 to-slate-700',
    icon: '⏰',
    title: '等待雨停',
    text: '雨渐渐小了，你安全回到了家。新闻里播放着救援的报道，看到那些获救的人们，你心中若有所思...',
    choices: [],
    ending: {
      type: 'warning',
      title: '安全与责任',
      content: '保护自己是正确的选择。但这个经历也许让你思考：除了保护自己，我还能为这个社会做些什么？每一份付出都有价值，每一份关爱都能温暖他人。期待你在未来做出更多有意义的选择。',
    },
  },
];

// 教学楼火灾场景 - 逆境自强与科学避险
const fireScenes: SceneData[] = [
  {
    id: 'fire-1',
    bgColor: 'from-red-800 to-orange-900',
    icon: '🔥',
    title: '实验室的火光',
    text: '化学实验课上，隔壁实验台突然冒出火苗。有人大喊："着火了！"老师立即组织疏散，但火势蔓延很快，浓烟开始弥漫。你注意到走廊方向烟雾更浓。',
    choices: [
      {
        text: '用湿毛巾捂住口鼻，低姿态撤离',
        next: 'fire-2a',
        daofa: {
          content: '正确运用火灾逃生知识，体现了科学避险意识。',
          exam: '火灾中，浓烟是最大杀手。低姿态、湿毛巾捂口鼻是关键。',
          type: 'success',
        },
      },
      {
        text: '快速冲向最近的出口',
        next: 'fire-2b',
        daofa: {
          content: '慌乱逃跑可能导致吸入更多烟雾。',
          exam: '在火灾中要保持冷静，用正确的方法逃生。',
          type: 'danger',
        },
      },
      {
        text: '帮忙使用灭火器灭火',
        next: 'fire-2c',
        daofa: {
          content: '在可控范围内尝试灭火需要勇气，但要评估风险。',
          exam: '小火可扑灭，大火要撤离。判断火势是关键。',
          type: 'warning',
        },
      },
    ],
  },
  {
    id: 'fire-2a',
    bgColor: 'from-orange-700 to-amber-800',
    icon: '🏃',
    title: '科学逃生',
    text: '你低姿态撤离，避开了大部分浓烟。在楼梯口，你发现安全出口指示灯闪烁，前方似乎有人被困在烟雾中。',
    choices: [
      {
        text: '大声呼喊指引方向，帮助他人一起撤离',
        next: 'fire-3a',
        daofa: {
          content: '在保证自身安全的情况下帮助他人，是勇敢的选择。',
          exam: '用自己的知识和能力帮助他人，是社会责任感的体现。',
          type: 'success',
        },
      },
      {
        text: '继续快速撤离，寻求专业人员帮助',
        next: 'fire-3b',
        daofa: {
          content: '寻求专业帮助也是负责任的选择。',
          exam: '在不确定自己能否帮助时，寻求帮助是明智的。',
          type: 'warning',
        },
      },
    ],
  },
  {
    id: 'fire-2b',
    bgColor: 'from-gray-700 to-slate-800',
    icon: '💨',
    title: '烟雾中的挣扎',
    text: '你吸入大量浓烟，开始剧烈咳嗽，视线模糊。就在你感到头晕时，一只手抓住了你...',
    choices: [
      {
        text: '抓住那只手，跟随对方撤离',
        next: 'fire-3c',
        daofa: {
          content: '接受他人的帮助也是自救的一部分。',
          exam: '在困难时接受帮助，也是智慧的表现。',
          type: 'success',
        },
      },
      {
        text: '推开对方，继续自己摸索前进',
        next: 'fire-3d',
        daofa: {
          content: '拒绝帮助可能让自己陷入更大危险。',
          exam: '在危难时刻，团结互助是最重要的。',
          type: 'danger',
        },
      },
    ],
  },
  {
    id: 'fire-2c',
    bgColor: 'from-amber-700 to-yellow-800',
    icon: '🧯',
    title: '勇敢的尝试',
    text: '你拿起灭火器，成功压制了部分火势。但火势已经蔓延到窗帘，你意识到仅靠一己之力难以控制。',
    choices: [
      {
        text: '大声呼喊，组织周围同学一起灭火',
        next: 'fire-3e',
        daofa: {
          content: '团结协作能创造更大的力量。',
          exam: '在面对困难时，集体的力量往往大于个人。',
          type: 'success',
        },
      },
      {
        text: '放弃灭火，立即撤离',
        next: 'fire-3f',
        daofa: {
          content: '认识到自己的局限性并及时撤离是明智的。',
          exam: '保护生命是第一位的，财产可以重来。',
          type: 'warning',
        },
      },
    ],
  },
  {
    id: 'fire-3a',
    bgColor: 'from-emerald-700 to-green-800',
    icon: '🗣️',
    title: '指挥若定',
    text: '你的呼喊帮助多名同学找到了正确的方向。大家安全到达操场后，老师表扬了你的冷静和担当。',
    choices: [],
    ending: {
      type: 'success',
      title: '逆境中的光芒',
      content: '你在火灾中展现了科学避险的知识和帮助他人的勇气。逆境是最好的老师，面对困难时的冷静和担当，是人生最宝贵的财富。这就是逆境自强的真谛——在困难面前不退缩，用自己的力量照亮他人。',
    },
  },
  {
    id: 'fire-3b',
    bgColor: 'from-yellow-600 to-amber-700',
    icon: '🚒',
    title: '专业救援',
    text: '消防员很快到达，你告诉他们被困同学的位置。所有人最终安全获救，你的信息起到了关键作用。',
    choices: [],
    ending: {
      type: 'warning',
      title: '智慧的抉择',
      content: '你做出了正确选择——在不确定自己能力的情况下寻求专业帮助。这次经历让你明白，科学的判断和正确的选择，往往比盲目的勇敢更有价值。',
    },
  },
  {
    id: 'fire-3c',
    bgColor: 'from-emerald-600 to-teal-700',
    icon: '🤝',
    title: '患难真情',
    text: '是一个陌生同学拉住了你。他扶着你，一起安全撤离到操场。你深深吸到新鲜空气的那一刻，感到了生命的珍贵。',
    choices: [],
    ending: {
      type: 'success',
      title: '被救与自救',
      content: '这次经历让你深刻体会到：生命是相互联系的。今天你接受了帮助，明天你可能就是那个伸出援手的人。这就是生命教育的意义——让我们在相互关爱中成长。',
    },
  },
  {
    id: 'fire-3d',
    bgColor: 'from-red-700 to-gray-800',
    icon: '😰',
    title: '危险的坚持',
    text: '你拒绝了帮助，继续在烟雾中摸索。幸运的是，消防员及时赶到救了你，但你因吸入过多烟雾需要住院观察...',
    choices: [],
    ending: {
      type: 'danger',
      title: '傲慢的代价',
      content: '这次经历给你上了重要一课：接受帮助不是软弱，而是智慧。在困难面前，我们要学会放下傲慢，接纳他人的援手。生命的价值在于相互依存，而非孤军奋战。',
    },
  },
  {
    id: 'fire-3e',
    bgColor: 'from-emerald-600 to-green-700',
    icon: '💪',
    title: '齐心协力',
    text: '在你的号召下，几名同学一起使用灭火器，成功控制住了火势，直到消防员到达。这次经历让你们成为了好朋友。',
    choices: [],
    ending: {
      type: 'success',
      title: '团结的力量',
      content: '你用行动证明了团结的力量。在面对困难时，一个人的勇气可以感染和带动更多人。这就是逆境自强的真谛——不畏困难，用自己的力量影响他人，共同创造奇迹。',
    },
  },
  {
    id: 'fire-3f',
    bgColor: 'from-yellow-600 to-orange-700',
    icon: '🚪',
    title: '及时撤离',
    text: '你及时撤离，安全到达操场。虽然火势最终被消防员控制，但你开始思考：如果当时我有更多知识，是否能做得更好？',
    choices: [],
    ending: {
      type: 'warning',
      title: '学习与成长',
      content: '保护生命是最重要的选择。这次经历也提醒你：学习更多的安全知识，才能在未来做出更好的判断。逆境自强的精神，就是在每一次经历中学习成长。',
    },
  },
];

// 极端高温场景 - 关爱生命与幸福人生
const heatwaveScenes: SceneData[] = [
  {
    id: 'heatwave-1',
    bgColor: 'from-yellow-600 to-orange-700',
    icon: '☀️',
    title: '酷暑难耐',
    text: '暑假期间，连续多天40℃以上的高温天气。你在空调房里享受凉爽，突然收到奶奶的电话，说她家空调坏了，现在家里很热。',
    choices: [
      {
        text: '立即去奶奶家帮忙',
        next: 'heatwave-2a',
        daofa: {
          content: '关爱老人是中华民族的传统美德，值得赞扬。',
          exam: '孝敬长辈是传统美德，也是法律规定的义务。',
          type: 'success',
        },
      },
      {
        text: '打电话给父母，让他们处理',
        next: 'heatwave-2b',
        daofa: {
          content: '寻求成年人帮助是合理的，但也可以主动承担。',
          exam: '在力所能及的范围内，我们也可以为家人做更多。',
          type: 'warning',
        },
      },
      {
        text: '让奶奶来你家避暑',
        next: 'heatwave-2c',
        daofa: {
          content: '积极解决问题，体现了对家人的关爱。',
          exam: '用行动表达关爱，是最直接的方式。',
          type: 'success',
        },
      },
    ],
  },
  {
    id: 'heatwave-2a',
    bgColor: 'from-orange-500 to-red-600',
    icon: '🚶',
    title: '烈日下的行走',
    text: '你顶着烈日步行去奶奶家，途中发现社区公园里有一位老人坐在长椅上，面色潮红，看起来很不舒服。四周没有其他人。',
    choices: [
      {
        text: '上前询问老人的情况，并提供帮助',
        next: 'heatwave-3a',
        daofa: {
          content: '关爱陌生人体现了大爱精神。',
          exam: '尊老爱幼是传统美德，关爱每一位老人是社会文明的体现。',
          type: 'success',
        },
      },
      {
        text: '继续赶路，奶奶还在等你',
        next: 'heatwave-3b',
        daofa: {
          content: '有明确目标，但也要关注周围需要帮助的人。',
          exam: '在追求目标的同时，不要忽视身边需要帮助的人。',
          type: 'warning',
        },
      },
    ],
  },
  {
    id: 'heatwave-2b',
    bgColor: 'from-amber-600 to-yellow-700',
    icon: '📞',
    title: '寻求帮助',
    text: '父母说会尽快联系维修人员，但可能需要几个小时。奶奶在电话里说："没关系，我开窗通风就行。"但你知道这样的天气，开窗也没有用。',
    choices: [
      {
        text: '坚持要去奶奶家陪她',
        next: 'heatwave-3c',
        daofa: {
          content: '主动承担关爱责任，值得肯定。',
          exam: '关心长辈不仅是义务，更是情感的表达。',
          type: 'success',
        },
      },
      {
        text: '相信父母会处理好，自己继续待在家',
        next: 'heatwave-3d',
        daofa: {
          content: '信任父母是合理的，但可以更主动。',
          exam: '在家人需要时，主动付出会让亲情更加深厚。',
          type: 'warning',
        },
      },
    ],
  },
  {
    id: 'heatwave-2c',
    bgColor: 'from-emerald-600 to-teal-700',
    icon: '🏠',
    title: '温暖的邀请',
    text: '你打车去接奶奶。上车后，奶奶说不想麻烦你们，她在家忍一忍就好。你注意到奶奶的嘴唇有些干裂，显然已经有些脱水。',
    choices: [
      {
        text: '温柔但坚定地坚持，带奶奶回家',
        next: 'heatwave-3e',
        daofa: {
          content: '关爱需要行动和坚持，你的做法值得肯定。',
          exam: '真正的关爱是行动，不是口头说说。',
          type: 'success',
        },
      },
      {
        text: '尊重奶奶的选择，送她回家',
        next: 'heatwave-3f',
        daofa: {
          content: '尊重长辈是好的，但也要关注他们的真实需要。',
          exam: '有时候，长辈说不麻烦是怕给我们添负担。',
          type: 'warning',
        },
      },
    ],
  },
  {
    id: 'heatwave-3a',
    bgColor: 'from-emerald-600 to-green-700',
    icon: '❤️',
    title: '挽救生命',
    text: '你发现老人是中暑症状，立即拨打120并为他降温、补水。救护车及时赶到，医生说如果再晚一点，后果不堪设想。',
    choices: [],
    ending: {
      type: 'success',
      title: '大爱无疆',
      content: '你的善举挽救了一条生命。关爱生命不分亲疏，每一个生命都值得被尊重和保护。这就是幸福人生的真谛——在关爱他人中找到自己的价值，在付出中收获内心的满足。',
    },
  },
  {
    id: 'heatwave-3b',
    bgColor: 'from-amber-600 to-orange-700',
    icon: '😔',
    title: '遗憾的选择',
    text: '你赶到奶奶家，帮忙修好了空调。傍晚回家时，你路过公园，看到救护车停在长椅旁...',
    choices: [],
    ending: {
      type: 'warning',
      title: '生命的提醒',
      content: '这次经历让你意识到：在赶路的同时，也要关注身边的世界。每一个需要帮助的人，都可能是我们的亲人。关爱生命，从关注身边的每一个人开始。',
    },
  },
  {
    id: 'heatwave-3c',
    bgColor: 'from-emerald-600 to-teal-700',
    icon: '👵',
    title: '亲情的力量',
    text: '你带着风扇和冰块来到奶奶家，陪她聊天降温。维修人员终于来了，修好空调后，奶奶紧紧握着你的手说："有你这样的孙子/孙女，我真是幸福。"',
    choices: [],
    ending: {
      type: 'success',
      title: '幸福的温度',
      content: '你的陪伴给了奶奶最珍贵的礼物——关爱和陪伴。幸福不在于物质的丰富，而在于人与人之间的真挚情感。这就是幸福人生的密码——用爱温暖他人，也温暖自己。',
    },
  },
  {
    id: 'heatwave-3d',
    bgColor: 'from-yellow-600 to-amber-700',
    icon: '🤔',
    title: '等待中的思考',
    text: '傍晚，你收到消息说奶奶家空调修好了。但当你去看望奶奶时，发现她脸色有些苍白，显然是中暑了...',
    choices: [],
    ending: {
      type: 'warning',
      title: '关爱需要及时',
      content: '这次经历让你明白：关爱不能等待。在家人需要时及时出现，是亲情的最好诠释。幸福的人生，就是在他人的需要中看到自己的责任。',
    },
  },
  {
    id: 'heatwave-3e',
    bgColor: 'from-emerald-500 to-green-600',
    icon: '🌟',
    title: '最暖的陪伴',
    text: '奶奶最终被你的真诚打动，来到你家避暑。整个暑假，你们一起做饭、聊天、看电视。这段时光成为了你们最珍贵的回忆。',
    choices: [],
    ending: {
      type: 'success',
      title: '幸福的密码',
      content: '这个暑假，你给了奶奶最珍贵的礼物——陪伴。幸福的人生不在于拥有多少，而在于付出多少。关爱生命，从关爱身边的人开始。这就是幸福人生的真谛。',
    },
  },
  {
    id: 'heatwave-3f',
    bgColor: 'from-orange-500 to-red-600',
    icon: '😰',
    title: '虚惊一场',
    text: '奶奶回家后，你还是放心不下，每隔一小时就打电话询问情况。傍晚，你坚持去看望奶奶，发现她轻微中暑，赶紧采取措施...',
    choices: [],
    ending: {
      type: 'warning',
      title: '学会坚持',
      content: '幸好你坚持去看望，否则后果不堪设想。这次经历让你明白：关爱需要坚持，有时候我们需要为了对方的健康，温柔而坚定地表达自己的关心。这就是成长的过程。',
    },
  },
];

// 导出所有场景主题
export const scenarios: ScenarioTheme[] = [
  {
    id: 'landslide',
    name: '山体滑坡',
    icon: '🏔️',
    description: '敬畏生命与价值抉择',
    color: 'amber',
    gradient: 'from-amber-600 to-stone-700',
    scenes: landslideScenes,
  },
  {
    id: 'earthquake',
    name: '校园地震',
    icon: '🏫',
    description: '生命韧性与互助精神',
    color: 'orange',
    gradient: 'from-orange-600 to-stone-700',
    scenes: earthquakeScenes,
  },
  {
    id: 'rainstorm',
    name: '城市暴雨',
    icon: '🌧️',
    description: '珍爱生命与社会贡献',
    color: 'blue',
    gradient: 'from-slate-700 to-blue-800',
    scenes: rainstormScenes,
  },
  {
    id: 'fire',
    name: '教学楼火灾',
    icon: '🔥',
    description: '逆境自强与科学避险',
    color: 'red',
    gradient: 'from-red-600 to-orange-700',
    scenes: fireScenes,
  },
  {
    id: 'heatwave',
    name: '极端高温',
    icon: '☀️',
    description: '关爱生命与幸福人生',
    color: 'yellow',
    gradient: 'from-yellow-500 to-orange-600',
    scenes: heatwaveScenes,
  },
];

// 获取场景数据
export function getSceneById(scenarioId: string, sceneId: string): SceneData | undefined {
  const scenario = scenarios.find(s => s.id === scenarioId);
  return scenario?.scenes.find(scene => scene.id === sceneId);
}

// 获取场景主题
export function getScenarioById(scenarioId: string): ScenarioTheme | undefined {
  return scenarios.find(s => s.id === scenarioId);
}

// 获取第一个场景
export function getFirstScene(scenarioId: string): SceneData | undefined {
  const scenario = scenarios.find(s => s.id === scenarioId);
  return scenario?.scenes[0];
}
