// 拓展思考题目类型
export interface ExtendedQuestion {
  id: string;
  title: string;
  scenario: {
    location: string;      // 地点
    weather: string;       // 天气
    disaster: string;      // 灾害类型
    description: string;   // 场景描述
  };
  questions: {
    id: string;
    question: string;
    placeholder: string;
    minLength: number;
    referenceAnswer?: string; // 参考答案
  }[];
  hints: string[];         // 提示
  relatedScenario?: string; // 关联的教学场景ID
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// 默认拓展思考题目
export const defaultExtendedQuestions: ExtendedQuestion[] = [
  {
    id: 'eq-1',
    title: '山区暴雨灾害应对',
    scenario: {
      location: '四川省某山区小镇',
      weather: '连续3天暴雨，降雨量达200毫米',
      disaster: '山体滑坡',
      description: '小明和家人正在山区小镇旅游，突然接到暴雨红色预警。小镇位于山脚下，周围山坡植被较少，土质松散。小明发现远处山坡开始出现裂缝，有碎石滚落。',
    },
    questions: [
      {
        id: 'eq-1-1',
        question: '根据场景描述，分析此次山体滑坡可能的成因有哪些？',
        placeholder: '请从自然因素和人为因素两个角度分析...',
        minLength: 15,
        referenceAnswer: '自然因素：①连续3天暴雨（降雨量达200毫米）导致土壤含水量饱和；②山坡植被较少，无法有效固土保水；③土质松散，稳定性差。人为因素：①可能存在过度开发、砍伐森林等破坏植被的行为；②山区旅游开发可能导致地形改变。',
      },
      {
        id: 'eq-1-2',
        question: '如果你是小明，应该如何正确避难？请写出具体的避难步骤。',
        placeholder: '请按照紧急程度和先后顺序描述避难步骤...',
        minLength: 15,
        referenceAnswer: '①立即通知家人和周围人员，快速收集必要的身份证件、手机、钱包等；②迅速向远离山体的高处撤离，避开滑坡可能经过的沟谷地带；③如果来不及撤离，应寻找坚固的障碍物后躲避，保护头部；④撤离后及时拨打110或119求助，告知具体位置和情况；⑤到达安全地点后，等待救援人员指示，不要擅自返回。',
      },
      {
        id: 'eq-1-3',
        question: '在避难过程中，有哪些重要的注意事项？',
        placeholder: '请从安全、生存、求助等方面说明注意事项...',
        minLength: 15,
        referenceAnswer: '安全方面：①不要顺坡逃跑，应向两侧撤离；②避开滚石和山体裂缝区域；③注意观察周围环境变化，警惕次生灾害。生存方面：①保持冷静，不要恐慌；②节约体力，不要携带过多物品；③注意保暖，避免淋雨导致失温。求助方面：①保持通讯畅通，及时联系救援；②在安全处设置明显标志，便于救援人员发现；③听从现场指挥，有序转移。',
      },
    ],
    hints: [
      '思考降雨与山体稳定性的关系',
      '考虑地形地貌对灾害的影响',
      '回顾教学场景中学习的避险知识',
    ],
    relatedScenario: 'landslide',
    isActive: true,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'eq-2',
    title: '城市内涝应急响应',
    scenario: {
      location: '沿海城市市中心',
      weather: '台风登陆，伴随特大暴雨',
      disaster: '城市内涝',
      description: '小华住在沿海城市的低洼地带，台风"海燕"正在逼近，气象部门发布了台风红色预警和暴雨红色预警。街道积水已经没过脚踝，且水位在持续上涨。小华家住在一楼，家中还有年迈的奶奶。',
    },
    questions: [
      {
        id: 'eq-2-1',
        question: '分析此次城市内涝形成的主要原因是什么？',
        placeholder: '请结合台风、地理位置、城市排水等因素分析...',
        minLength: 15,
        referenceAnswer: '自然因素：①台风"海燕"带来特大暴雨，降雨强度大；②沿海城市地势低洼，排水困难；③风暴潮可能导致海水倒灌。人为因素：①城市排水系统设计标准可能不足；②地面硬化率高，雨水下渗困难；③低洼地区居民点规划不够科学。',
      },
      {
        id: 'eq-2-2',
        question: '小华应该如何保护自己和奶奶的安全？请设计一个完整的应急方案。',
        placeholder: '包括撤离路线、物资准备、安全措施等...',
        minLength: 15,
        referenceAnswer: '应急方案：①立即关注官方预警信息，了解避险指示；②准备应急物资：饮用水、食物、手电筒、充电宝、急救药品、奶奶的日常药物等；③帮助奶奶穿上防滑鞋，准备防水衣物；④如水位持续上涨，应尽快转移至高层建筑或指定的应急避难场所；⑤如无法撤离，应转移至家中最高处，关闭电源燃气，保持通讯畅通等待救援；⑥提前与邻居或社区工作人员联系，告知家中情况，必要时请求协助转移奶奶。',
      },
      {
        id: 'eq-2-3',
        question: '如果被困在家中无法撤离，应该如何自救？',
        placeholder: '请详细描述被困情况下的自救措施...',
        minLength: 15,
        referenceAnswer: '被困自救措施：①立即关闭电源、燃气，防止触电和燃气泄漏；②收集可用的漂浮物（如塑料盆、木板）作为备用救生工具；③将重要物品和食物转移到高处；④用湿毛巾堵住门缝，防止水进入过快；⑤通过窗户或阳台发出求救信号（如挥舞衣物、使用手电筒）；⑥保持通讯畅通，定期向救援人员报告位置和情况；⑦节约食物和饮用水，保持体力；⑧安抚奶奶情绪，避免恐慌；⑨密切关注水位变化，必要时转移到屋顶等待救援。',
      },
    ],
    hints: [
      '台风会带来强风和暴雨双重威胁',
      '低洼地带更容易积水',
      '老人和儿童是重点关注对象',
    ],
    relatedScenario: 'rainstorm',
    isActive: true,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'eq-3',
    title: '校园地震应急避险',
    scenario: {
      location: '某中学教学楼三楼教室',
      weather: '正常上课时间，天气晴朗',
      disaster: '地震',
      description: '正在上课时，教室突然剧烈晃动，书本从课桌上掉落，天花板发出异响。老师大喊："地震了！"同学们开始慌乱，有人冲向门口，有人不知所措。',
    },
    questions: [
      {
        id: 'eq-3-1',
        question: '在地震发生的瞬间，你应该采取什么行动？为什么？',
        placeholder: '请描述正确的应急反应及理由...',
        minLength: 15,
        referenceAnswer: '正确做法：①立即执行"伏地、遮挡、手抓牢"原则；②迅速躲到课桌下方，蜷缩身体；③用手或书包保护头部；④一手抓住桌腿固定位置。原因：①地震时盲目跑动容易被坠物砸伤；②主震通常持续10-30秒，就近躲避比逃跑更安全；③课桌可以提供一定的保护空间；④抓住桌腿可以防止桌子在震动中移位。',
      },
      {
        id: 'eq-3-2',
        question: '主震结束后，应该如何安全撤离？',
        placeholder: '请描述撤离的具体步骤和注意事项...',
        minLength: 15,
        referenceAnswer: '撤离步骤：①主震停止后，在老师指挥下有序撤离；②用书包或双手护住头部；③沿安全通道快速但有序地走下楼梯，不要推挤；④不要乘坐电梯，不要跳楼；⑤避开玻璃窗、广告牌等危险物。注意事项：①保持冷静，不要恐慌喊叫；②帮助行动不便的同学；③如遇余震，就近在走廊、楼梯间躲避；④撤离到操场等开阔地带后，远离建筑物；⑤清点人数，报告老师和救援人员。',
      },
    ],
    hints: [
      '记住"伏地、遮挡、手抓牢"原则',
      '主震后撤离比地震时逃跑更安全',
      '保持秩序是安全撤离的关键',
    ],
    relatedScenario: 'earthquake',
    isActive: true,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
];

// 获取拓展思考题目
export function getExtendedQuestions(): ExtendedQuestion[] {
  if (typeof window === 'undefined') return defaultExtendedQuestions;
  
  const stored = localStorage.getItem('natural-chronicles-extended-questions');
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      // 检查数据版本，如果数据结构过旧则使用默认数据
      if (parsed && parsed.length > 0 && parsed[0].questions && parsed[0].questions[0].referenceAnswer) {
        return parsed;
      }
      // 旧数据结构，清除并使用默认数据
      localStorage.removeItem('natural-chronicles-extended-questions');
    } catch {
      localStorage.removeItem('natural-chronicles-extended-questions');
    }
  }
  return defaultExtendedQuestions;
}

// 保存拓展思考题目
export function saveExtendedQuestions(questions: ExtendedQuestion[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('natural-chronicles-extended-questions', JSON.stringify(questions));
}

// 获取激活的拓展思考题目
export function getActiveExtendedQuestions(): ExtendedQuestion[] {
  return getExtendedQuestions().filter(q => q.isActive);
}
