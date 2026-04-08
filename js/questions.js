/**
 * 天赋测评题库
 * 基于Holland职业兴趣理论，60道题目覆盖6个维度
 * 每维度10道题，I研究型、A艺术型、S社会型、E企业型、C常规型、R实践型
 */

const questions = [
    // ==================== I 研究型 (Investigate) ====================
    {
        id: 1,
        dimension: 'I',
        dimensionName: '研究型',
        text: '我喜欢探索事物的运作原理，比如拆开玩具看看里面是怎么工作的',
        reverse: false
    },
    {
        id: 2,
        dimension: 'I',
        dimensionName: '研究型',
        text: '我喜欢看科普类的视频或书籍，了解未知的领域',
        reverse: false
    },
    {
        id: 3,
        dimension: 'I',
        dimensionName: '研究型',
        text: '遇到问题时，我习惯先分析问题而不是直接行动',
        reverse: false
    },
    {
        id: 4,
        dimension: 'I',
        dimensionName: '研究型',
        text: '我喜欢做实验或科学小制作，享受探索的过程',
        reverse: false
    },
    {
        id: 5,
        dimension: 'I',
        dimensionName: '研究型',
        text: '比起死记硬背，我更喜欢理解事物的逻辑关系',
        reverse: false
    },
    {
        id: 6,
        dimension: 'I',
        dimensionName: '研究型',
        text: '我会主动查找资料来解决生活中的疑问',
        reverse: false
    },
    {
        id: 7,
        dimension: 'I',
        dimensionName: '研究型',
        text: '我喜欢玩需要思考和策略的游戏，比如解谜、棋类',
        reverse: false
    },
    {
        id: 8,
        dimension: 'I',
        dimensionName: '研究型',
        text: '我对新奇的现象充满好奇，想要弄清楚为什么',
        reverse: false
    },
    {
        id: 9,
        dimension: 'I',
        dimensionName: '研究型',
        text: '我愿意花时间研究自己感兴趣的课题',
        reverse: false
    },
    {
        id: 10,
        dimension: 'I',
        dimensionName: '研究型',
        text: '我相信很多事情都有规律可循，愿意去寻找这些规律',
        reverse: false
    },

    // ==================== A 艺术型 (Artistic) ====================
    {
        id: 11,
        dimension: 'A',
        dimensionName: '艺术型',
        text: '我喜欢画画、写作、音乐或舞蹈等创意活动',
        reverse: false
    },
    {
        id: 12,
        dimension: 'A',
        dimensionName: '艺术型',
        text: '我有很多奇思妙想，经常有新的创意冒出来',
        reverse: false
    },
    {
        id: 13,
        dimension: 'A',
        dimensionName: '艺术型',
        text: '我比较注重事物的美感，喜欢有设计感的东西',
        reverse: false
    },
    {
        id: 14,
        dimension: 'A',
        dimensionName: '艺术型',
        text: '比起按部就班，我更喜欢自由发挥和即兴创作',
        reverse: false
    },
    {
        id: 15,
        dimension: 'A',
        dimensionName: '艺术型',
        text: '我善于表达自己的情感和想法',
        reverse: false
    },
    {
        id: 16,
        dimension: 'A',
        dimensionName: '艺术型',
        text: '我容易被美好的事物打动，比如一首好歌或一幅画',
        reverse: false
    },
    {
        id: 17,
        dimension: 'A',
        dimensionName: '艺术型',
        text: '我喜欢与众不同，不喜欢和别人撞衫或用一样的东西',
        reverse: false
    },
    {
        id: 18,
        dimension: 'A',
        dimensionName: '艺术型',
        text: '我有自己的审美标准，不随波逐流',
        reverse: false
    },
    {
        id: 19,
        dimension: 'A',
        dimensionName: '艺术型',
        text: '我觉得生活需要一些浪漫和仪式感',
        reverse: false
    },
    {
        id: 20,
        dimension: 'A',
        dimensionName: '艺术型',
        text: '我擅长用非传统的方式解决问题',
        reverse: false
    },

    // ==================== S 社会型 (Social) ====================
    {
        id: 21,
        dimension: 'S',
        dimensionName: '社会型',
        text: '我喜欢帮助别人，看到别人开心我也会开心',
        reverse: false
    },
    {
        id: 22,
        dimension: 'S',
        dimensionName: '社会型',
        text: '我善于倾听朋友的烦恼，并给予安慰和建议',
        reverse: false
    },
    {
        id: 23,
        dimension: 'S',
        dimensionName: '社会型',
        text: '我喜欢参加社团活动或集体活动',
        reverse: false
    },
    {
        id: 24,
        dimension: 'S',
        dimensionName: '社会型',
        text: '我很容易交到新朋友，人缘比较好',
        reverse: false
    },
    {
        id: 25,
        dimension: 'S',
        dimensionName: '社会型',
        text: '比起一个人工作，我更喜欢团队协作',
        reverse: false
    },
    {
        id: 26,
        dimension: 'S',
        dimensionName: '社会型',
        text: '我关心社会问题，愿意为公益事业出一份力',
        reverse: false
    },
    {
        id: 27,
        dimension: 'S',
        dimensionName: '社会型',
        text: '我善于协调不同人的意见，找到大家都能接受的方案',
        reverse: false
    },
    {
        id: 28,
        dimension: 'S',
        dimensionName: '社会型',
        text: '我享受 teaching（教学）的过程，觉得传授知识很有意义',
        reverse: false
    },
    {
        id: 29,
        dimension: 'S',
        dimensionName: '社会型',
        text: '我很容易理解别人的感受和想法',
        reverse: false
    },
    {
        id: 30,
        dimension: 'S',
        dimensionName: '社会型',
        text: '我觉得工作的意义在于帮助他人和社会',
        reverse: false
    },

    // ==================== E 企业型 (Enterprising) ====================
    {
        id: 31,
        dimension: 'E',
        dimensionName: '企业型',
        text: '我喜欢主导事情的发展，而不是被动等待',
        reverse: false
    },
    {
        id: 32,
        dimension: 'E',
        dimensionName: '企业型',
        text: '我有一定的说服能力，能让自己的想法被他人接受',
        reverse: false
    },
    {
        id: 33,
        dimension: 'E',
        dimensionName: '企业型',
        text: '我喜欢制定计划并努力实现目标',
        reverse: false
    },
    {
        id: 34,
        dimension: 'E',
        dimensionName: '企业型',
        text: '我敢于冒险，愿意尝试新的挑战',
        reverse: false
    },
    {
        id: 35,
        dimension: 'E',
        dimensionName: '企业型',
        text: '我有一定的领导力，能带领团队完成任务',
        reverse: false
    },
    {
        id: 36,
        dimension: 'E',
        dimensionName: '企业型',
        text: '我善于把握机会，行动比较果断',
        reverse: false
    },
    {
        id: 37,
        dimension: 'E',
        dimensionName: '企业型',
        text: '我喜欢竞争，觉得有竞争才有进步',
        reverse: false
    },
    {
        id: 38,
        dimension: 'E',
        dimensionName: '企业型',
        text: '我希望未来能自己创业或成为管理者',
        reverse: false
    },
    {
        id: 39,
        dimension: 'E',
        dimensionName: '企业型',
        text: '我善于影响他人，让大家一起做事',
        reverse: false
    },
    {
        id: 40,
        dimension: 'E',
        dimensionName: '企业型',
        text: '我追求成功和成就，希望自己的努力能得到回报',
        reverse: false
    },

    // ==================== C 常规型 (Conventional) ====================
    {
        id: 41,
        dimension: 'C',
        dimensionName: '常规型',
        text: '我喜欢有秩序、有规则的环境',
        reverse: false
    },
    {
        id: 42,
        dimension: 'C',
        dimensionName: '常规型',
        text: '我做事情比较细心，很少犯低级错误',
        reverse: false
    },
    {
        id: 43,
        dimension: 'C',
        dimensionName: '常规型',
        text: '我善于整理资料、管理文件和记录数据',
        reverse: false
    },
    {
        id: 44,
        dimension: 'C',
        dimensionName: '常规型',
        text: '我习惯按照计划行事，不喜欢临时变化',
        reverse: false
    },
    {
        id: 45,
        dimension: 'C',
        dimensionName: '常规型',
        text: '我尊重权威和规则，认为秩序是效率的保障',
        reverse: false
    },
    {
        id: 46,
        dimension: 'C',
        dimensionName: '常规型',
        text: '我喜欢做重复性的工作，觉得这样更稳定',
        reverse: false
    },
    {
        id: 47,
        dimension: 'C',
        dimensionName: '常规型',
        text: '我擅长使用办公软件，如Excel、Word等',
        reverse: false
    },
    {
        id: 48,
        dimension: 'C',
        dimensionName: '常规型',
        text: '我做事讲究方法，善于总结规律',
        reverse: false
    },
    {
        id: 49,
        dimension: 'C',
        dimensionName: '常规型',
        text: '我注重细节，能够长时间专注于一件事',
        reverse: false
    },
    {
        id: 50,
        dimension: 'C',
        dimensionName: '常规型',
        text: '我比较务实，更看重实际的收益而非虚名',
        reverse: false
    },

    // ==================== R 实践型 (Realistic) ====================
    {
        id: 51,
        dimension: 'R',
        dimensionName: '实践型',
        text: '我喜欢动手做事，比如做手工、组装东西',
        reverse: false
    },
    {
        id: 52,
        dimension: 'R',
        dimensionName: '实践型',
        text: '我擅长使用工具，比如修理自行车、做饭等',
        reverse: false
    },
    {
        id: 53,
        dimension: 'R',
        dimensionName: '实践型',
        text: '我更喜欢户外活动，而不是待在室内',
        reverse: false
    },
    {
        id: 54,
        dimension: 'R',
        dimensionName: '实践型',
        text: '我喜欢运动，擅长体育项目',
        reverse: false
    },
    {
        id: 55,
        dimension: 'R',
        dimensionName: '实践型',
        text: '比起理论，我更相信亲身体验',
        reverse: false
    },
    {
        id: 56,
        dimension: 'R',
        dimensionName: '实践型',
        text: '我善于发现并解决实际问题',
        reverse: false
    },
    {
        id: 57,
        dimension: 'R',
        dimensionName: '实践型',
        text: '我习惯用行动证明自己，而不是用嘴说',
        reverse: false
    },
    {
        id: 58,
        dimension: 'R',
        dimensionName: '实践型',
        text: '我喜欢跟机器、设备打交道，而不是跟人',
        reverse: false
    },
    {
        id: 59,
        dimension: 'R',
        dimensionName: '实践型',
        text: '我做事讲求效率，喜欢一步到位的解决方案',
        reverse: false
    },
    {
        id: 60,
        dimension: 'R',
        dimensionName: '实践型',
        text: '我觉得拥有一技之长比学历更重要',
        reverse: false
    }
];

// 导出题目数据
if (typeof module !== 'undefined' && module.exports) {
    module.exports = questions;
}
