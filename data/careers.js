/**
 * 职业匹配数据库
 * 基于Holland职业兴趣理论，60+职业匹配6种类型
 */

const careers = [
    // ========== I 研究型 ==========
    {
        name: '科学家/研究员',
        types: ['I', 'I A', 'I R'],
        description: '探索未知领域，发现自然规律',
        majors: ['物理学', '化学', '生物学', '数学', '天文学', '地质学']
    },
    {
        name: '软件工程师',
        types: ['I', 'I C', 'I R'],
        description: '编写程序，开发软件系统',
        majors: ['计算机科学与技术', '软件工程', '信息安全', '人工智能']
    },
    {
        name: '数据分析师',
        types: ['I', 'I C', 'I E'],
        description: '挖掘数据价值，提供决策支持',
        majors: ['统计学', '数学', '计算机科学与技术', '数据科学与大数据技术']
    },
    {
        name: '医学研究员',
        types: ['I', 'I S', 'I R'],
        description: '研究疾病机理，开发新药物',
        majors: ['基础医学', '药学', '生物医学工程', '临床医学']
    },
    {
        name: '大学教授',
        types: ['I', 'I S', 'I A'],
        description: '从事科研与教学工作',
        majors: ['各类学科专业', '教育学']
    },
    {
        name: '考古学家',
        types: ['I', 'I A', 'I R'],
        description: '发掘研究古代文明',
        majors: ['考古学', '历史学', '人类学']
    },
    {
        name: '心理学家',
        types: ['I', 'I S', 'I A'],
        description: '研究人类心理与行为',
        majors: ['心理学', '应用心理学', '临床心理学']
    },
    {
        name: '生物工程师',
        types: ['I', 'I R', 'I C'],
        description: '研发生物技术产品',
        majors: ['生物工程', '生物技术', '生物科学']
    },
    {
        name: '环境科学家',
        types: ['I', 'I R', 'I S'],
        description: '研究环境保护与治理',
        majors: ['环境科学', '环境工程', '生态学']
    },
    {
        name: '航空航天工程师',
        types: ['I', 'I R', 'I C'],
        description: '设计研发航空航天器',
        majors: ['航空航天工程', '飞行器设计与工程', '飞行器动力工程']
    },

    // ========== A 艺术型 ==========
    {
        name: '设计师',
        types: ['A', 'A I', 'A E'],
        description: '创造美的视觉作品',
        majors: ['视觉传达设计', '环境设计', '产品设计', '数字媒体艺术']
    },
    {
        name: '插画师/原画师',
        types: ['A', 'A I', 'A R'],
        description: '创作插画和原画作品',
        majors: ['动画', '插画', '数字媒体艺术', '美术学']
    },
    {
        name: '音乐制作人',
        types: ['A', 'A R', 'A I'],
        description: '创作和制作音乐作品',
        majors: ['音乐制作', '作曲与作曲技术理论', '音乐表演']
    },
    {
        name: '作家/编剧',
        types: ['A', 'A S', 'A I'],
        description: '创作文字作品',
        majors: ['汉语言文学', '戏剧影视文学', '创意写作']
    },
    {
        name: '摄影师',
        types: ['A', 'A R', 'A I'],
        description: '用镜头记录美好瞬间',
        majors: ['摄影', '影视摄影与制作', '广播电视编导']
    },
    {
        name: '舞蹈演员/编导',
        types: ['A', 'A S', 'A R'],
        description: '表演和创作舞蹈作品',
        majors: ['舞蹈表演', '舞蹈编导', '舞蹈学']
    },
    {
        name: '游戏设计师',
        types: ['A', 'A I', 'A E'],
        description: '设计游戏玩法和内容',
        majors: ['游戏设计', '数字媒体艺术', '计算机科学与技术']
    },
    {
        name: '建筑设计师',
        types: ['A', 'A I', 'A C'],
        description: '设计建筑作品',
        majors: ['建筑学', '城乡规划', '风景园林']
    },
    {
        name: '时尚博主/造型师',
        types: ['A', 'A S', 'A E'],
        description: '引领时尚潮流',
        majors: ['服装与服饰设计', '时尚管理', '传播学']
    },
    {
        name: '策展人',
        types: ['A', 'A S', 'A I'],
        description: '策划和组织展览活动',
        majors: ['艺术管理', '博物馆学', '文物与博物馆学']
    },

    // ========== S 社会型 ==========
    {
        name: '教师',
        types: ['S', 'S I', 'S A'],
        description: '教书育人，传承知识',
        majors: ['教育学', '学科教学', '学前教育', '特殊教育']
    },
    {
        name: '心理咨询师',
        types: ['S', 'S I', 'S A'],
        description: '帮助人们解决心理问题',
        majors: ['心理学', '应用心理学', '临床心理学']
    },
    {
        name: '社会工作者',
        types: ['S', 'S E', 'S A'],
        description: '帮助弱势群体，改善社会',
        majors: ['社会工作', '社会学', '公共事业管理']
    },
    {
        name: '护士',
        types: ['S', 'S R', 'S C'],
        description: '照顾病人，提供医疗护理',
        majors: ['护理学']
    },
    {
        name: '人力资源专员',
        types: ['S', 'S E', 'S C'],
        description: '管理企业人才资源',
        majors: ['人力资源管理', '工商管理', '劳动与社会保障']
    },
    {
        name: '导游',
        types: ['S', 'S E', 'S A'],
        description: '带领游客体验文化风景',
        majors: ['旅游管理', '旅游英语', '酒店管理']
    },
    {
        name: '记者/主持人',
        types: ['S', 'S E', 'S A'],
        description: '传播新闻信息',
        majors: ['新闻学', '广播电视学', '播音与主持艺术']
    },
    {
        name: '空乘人员',
        types: ['S', 'S C', 'S E'],
        description: '为旅客提供航空服务',
        majors: ['空中乘务', '旅游管理']
    },
    {
        name: '康复治疗师',
        types: ['S', 'S R', 'S I'],
        description: '帮助患者恢复身体功能',
        majors: ['康复治疗学', '运动康复', '针灸推拿学']
    },
    {
        name: '志愿者组织者',
        types: ['S', 'S E', 'S C'],
        description: '组织和协调公益活动',
        majors: ['社会工作', '公共事业管理', '非营利组织管理']
    },

    // ========== E 企业型 ==========
    {
        name: '企业家/创业者',
        types: ['E', 'E I', 'E S'],
        description: '创办和经营企业',
        majors: ['工商管理', '创业学', '金融学', '市场营销']
    },
    {
        name: '销售经理',
        types: ['E', 'E S', 'E C'],
        description: '带领销售团队达成业绩',
        majors: ['市场营销', '工商管理', '国际商务']
    },
    {
        name: '律师',
        types: ['E', 'E I', 'E S'],
        description: '提供法律服务',
        majors: ['法学']
    },
    {
        name: '企业培训师',
        types: ['E', 'E S', 'E A'],
        description: '为企业员工提供培训',
        majors: ['人力资源管理', '教育学', '工商管理']
    },
    {
        name: '项目经理',
        types: ['E', 'E C', 'E I'],
        description: '统筹协调项目执行',
        majors: ['工程管理', '项目管理', '工商管理']
    },
    {
        name: '投资顾问',
        types: ['E', 'E I', 'E C'],
        description: '为客户制定投资方案',
        majors: ['金融学', '投资学', '经济学']
    },
    {
        name: '营销策划',
        types: ['E', 'E A', 'E I'],
        description: '策划营销活动',
        majors: ['市场营销', '广告学', '传播学']
    },
    {
        name: '房地产经纪人',
        types: ['E', 'E S', 'E C'],
        description: '促成房产交易',
        majors: ['房地产经营管理', '市场营销', '工商管理']
    },
    {
        name: '品牌经理',
        types: ['E', 'E A', 'E S'],
        description: '管理和推广品牌',
        majors: ['市场营销', '广告学', '品牌管理']
    },
    {
        name: '保险代理人',
        types: ['E', 'E S', 'E C'],
        description: '为客户规划保险方案',
        majors: ['保险学', '金融学', '市场营销']
    },

    // ========== C 常规型 ==========
    {
        name: '会计',
        types: ['C', 'C E', 'C I'],
        description: '处理财务核算工作',
        majors: ['会计学', '财务管理', '审计学']
    },
    {
        name: '银行柜员',
        types: ['C', 'C S', 'C E'],
        description: '办理银行业务',
        majors: ['金融学', '经济学', '财务管理']
    },
    {
        name: '行政专员',
        types: ['C', 'C S', 'C E'],
        description: '处理日常行政事务',
        majors: ['行政管理', '工商管理', '公共事业管理']
    },
    {
        name: '档案管理员',
        types: ['C', 'C I', 'C S'],
        description: '管理文件和档案资料',
        majors: ['档案学', '信息资源管理', '图书馆学']
    },
    {
        name: '税务专员',
        types: ['C', 'C I', 'E'],
        description: '处理税务申报工作',
        majors: ['税收学', '财政学', '会计学']
    },
    {
        name: '质检员',
        types: ['C', 'C R', 'C I'],
        description: '检查产品质量',
        majors: ['质量管理工程', '工业工程', '机械类']
    },
    {
        name: '物流专员',
        types: ['C', 'C E', 'C R'],
        description: '协调物流运输工作',
        majors: ['物流管理', '物流工程', '供应链管理']
    },
    {
        name: '图书馆员',
        types: ['C', 'C I', 'C S'],
        description: '管理图书馆资源',
        majors: ['图书馆学', '信息资源管理', '汉语言文学']
    },
    {
        name: '统计员',
        types: ['C', 'C I', 'C E'],
        description: '收集整理统计数据',
        majors: ['统计学', '应用统计学', '数学与应用数学']
    },
    {
        name: '法务专员',
        types: ['C', 'C I', 'E'],
        description: '处理企业法务工作',
        majors: ['法学', '知识产权', '经济法']
    },

    // ========== R 实践型 ==========
    {
        name: '医生',
        types: ['R', 'R I', 'R S'],
        description: '诊治疾病，救死扶伤',
        majors: ['临床医学', '口腔医学', '中医学', '儿科学']
    },
    {
        name: '工程师',
        types: ['R', 'R I', 'R C'],
        description: '设计和技术研发',
        majors: ['机械工程', '电气工程', '土木工程', '电子信息工程']
    },
    {
        name: '厨师',
        types: ['R', 'R A', 'R E'],
        description: '烹饪美食',
        majors: ['烹饪与营养教育', '旅游管理(酒店方向)']
    },
    {
        name: '运动员/教练',
        types: ['R', 'R S', 'R E'],
        description: '从事体育竞技',
        majors: ['体育教育', '运动训练', '社会体育指导与管理']
    },
    {
        name: '警察/消防员',
        types: ['R', 'R E', 'R S'],
        description: '维护社会安全',
        majors: ['公安学类', '消防工程', '侦查学']
    },
    {
        name: '电工/技工',
        types: ['R', 'R C', 'I'],
        description: '进行电气设备安装维修',
        majors: ['电气工程及其自动化', '机电一体化技术']
    },
    {
        name: '机械维修师',
        types: ['R', 'R I', 'C'],
        description: '维修保养机械设备',
        majors: ['机械设计制造及其自动化', '车辆工程']
    },
    {
        name: '飞行员',
        types: ['R', 'R I', 'E'],
        description: '驾驶飞机',
        majors: ['飞行技术', '交通运输(空中交通管制)']
    },
    {
        name: '园艺师/农艺师',
        types: ['R', 'R I', 'A'],
        description: '从事农业园艺工作',
        majors: ['园艺学', '农学', '植物保护', '园林技术']
    },
    {
        name: '宠物医生',
        types: ['R', 'R S', 'I'],
        description: '诊治动物疾病',
        majors: ['动物医学', '动物科学']
    }
];

// 根据兴趣代码推荐职业
function recommendCareers(types, limit = 10) {
    const primaryType = types[0];
    const secondaryType = types[1];
    const tertiaryType = types[2];
    
    // 计算每个职业的匹配度
    const scoredCareers = careers.map(career => {
        let score = 0;
        career.types.forEach(type => {
            if (type === primaryType) score += 10;
            else if (type.includes(primaryType)) score += 7;
            else if (type[0] === primaryType) score += 5;
            
            if (type === secondaryType) score += 6;
            else if (type.includes(secondaryType)) score += 4;
            
            if (type === tertiaryType) score += 3;
            else if (type.includes(tertiaryType)) score += 2;
        });
        return { ...career, matchScore: score };
    });
    
    // 排序并返回前N个
    return scoredCareers
        .sort((a, b) => b.matchScore - a.matchScore)
        .slice(0, limit);
}

// 推荐专业方向
function recommendMajors(types, limit = 10) {
    const recommended = recommendCareers(types, 10);
    let allMajors = [];
    
    recommended.forEach(career => {
        career.majors.forEach(major => {
            if (!allMajors.includes(major)) {
                allMajors.push({
                    name: major,
                    fromCareer: career.name
                });
            }
        });
    });
    
    return allMajors.slice(0, limit);
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { careers, recommendCareers, recommendMajors };
}
