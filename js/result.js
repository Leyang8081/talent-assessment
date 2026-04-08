/**
 * 结果展示模块
 * 计算和展示测评结果
 */

// 维度描述库
const dimensionDescriptions = {
    'I': {
        name: '研究型',
        high: '你是一个好奇心强、喜欢探索的人。你善于分析问题，追求事物的内在逻辑和原理。你享受独立思考和研究的过程，面对复杂的问题能够保持耐心。你喜欢通过阅读、学习和实验来获取新知识，是典型的好奇宝宝！',
        medium: '你有一定的求知欲，对新事物保持兴趣。虽然你可能不像纯研究型那样沉迷于理论，但你也会在需要的时候深入探索感兴趣的话题。',
        low: '你更倾向于通过实践来学习，但偶尔也会对某些领域产生好奇心并深入研究。'
    },
    'A': {
        name: '艺术型',
        high: '你是一个富有创造力和想象力的人！你喜欢用独特的方式表达自己，对美有敏锐的感知。你的思维跳脱、不拘泥于常规，总是能想出有新意的点子。你重视自我表达和生活品质，喜欢自由、开放的工作环境。',
        medium: '你有不错的审美能力和创造力，会在日常生活中追求美感。虽然你不一定从事艺术工作，但艺术会让你的生活更加丰富多彩。',
        low: '你更注重实际和功能，但也会欣赏美好的事物。偶尔的创意活动可以给你带来乐趣。'
    },
    'S': {
        name: '社会型',
        high: '你是一个热心肠、善于交际的人！你喜欢帮助他人，善于倾听和理解别人的感受。你重视人际关系，乐于团队合作，总是想为大家创造一个和谐的环境。你的共情能力很强，是朋友们的知心人！',
        medium: '你具有良好的社交能力，喜欢与人交往。你既能享受独处，也能在团队中找到归属感。人际沟通对你来说不是难题。',
        low: '你可能更享受独立工作，但这不意味着你不善于社交。在必要的场合，你也能展现出自己的社交能力。'
    },
    'E': {
        name: '企业型',
        high: '你是一个有领导力、自信满满的人！你有强烈的成就动机，勇于追求目标，敢于冒险和尝试。你善于影响和说服他人，有不错的主管潜力。你喜欢竞争和挑战，享受在竞争中脱颖而出的感觉！',
        medium: '你有一定的领导才能和进取心，愿意为实现目标而努力。在需要的时候，你能够站出来带领团队前进。',
        low: '你可能更倾向于稳定的工作环境，但你内心也有追求成功的渴望。适当的机会会让你展现出企业家的潜质。'
    },
    'C': {
        name: '常规型',
        high: '你是一个细心、可靠、有条理的人！你注重细节，善于规划和组织，做事情讲究方法。你喜欢稳定和秩序，遵守规则，能够高质量地完成重复性工作。你是值得信赖的合作伙伴！',
        medium: '你有良好的组织能力和细节意识，能够在混乱中保持秩序。你既有原则性，也有灵活性。',
        low: '你可能更喜欢自由和变化，不喜欢被规则束缚。但你也能在需要的时候保持专注和细心。'
    },
    'R': {
        name: '实践型',
        high: '你是一个动手能力强、喜欢实际操作的人！你善于使用工具和设备，喜欢通过动手来解决问题。你享受完成具体任务带来的成就感，擅长实际的技能操作。你喜欢户外活动和运动，与大自然的互动让你感到快乐！',
        medium: '你有不错的动手能力，喜欢实际操作。在学习中，你更倾向于边做边学，通过实践来掌握技能。',
        low: '你可能更偏向于脑力工作，但动手实践对你来说也是有趣的体验。掌握实用技能会让你更加自信。'
    }
};

/**
 * 初始化结果页面
 */
function initResult() {
    // 获取URL参数中的记录ID
    const urlParams = new URLSearchParams(window.location.search);
    const recordId = urlParams.get('id');
    
    if (!recordId) {
        showError('未找到测评结果，请先完成测评');
        return;
    }
    
    // 获取记录数据
    const record = getRecord(recordId);
    if (!record) {
        showError('测评结果已过期或不存在');
        return;
    }
    
    // 渲染结果
    renderResult(record);
    
    // 绑定事件
    bindResultEvents(recordId);
}

/**
 * 渲染结果页面
 */
function renderResult(record) {
    // 设置Holland代码
    const codeElement = document.getElementById('holland-code');
    if (codeElement) {
        codeElement.textContent = record.hollandCode;
    }
    
    // 设置代码解读
    const codeDescElement = document.getElementById('code-description');
    if (codeDescElement) {
        codeDescElement.textContent = getCodeDescription(record.hollandCode);
    }
    
    // 绘制雷达图
    setTimeout(() => {
        drawRadarChart(record.scores);
    }, 100);
    
    // 渲染维度描述
    renderDimensionDescriptions(record.scores);
    
    // 渲染推荐职业
    renderCareers(record.careers);
    
    // 渲染推荐专业
    renderMajors(record.majors);
    
    // 设置日期
    const dateElement = document.getElementById('result-date');
    if (dateElement) {
        dateElement.textContent = record.dateStr;
    }
}

/**
 * 获取Holland代码描述
 */
function getCodeDescription(code) {
    const descriptions = {
        'ISA': '你是富有创造力的问题解决者，擅长用创新的方式探索和理解世界。',
        'IAR': '你是一个好奇的创造者，喜欢动手实验和艺术表达的结合。',
        'IAS': '你富有同理心和求知欲，喜欢研究和帮助他人。',
        'IAE': '你既有创意又有领导力，是一个有远见的创新者。',
        'IAC': '你善于分析美感与逻辑的结合，能够发现规律中的美。',
        'IRE': '你是动手能力强的探索者，喜欢通过实验发现真理。',
        'IRC': '你兼具研究精神和实践能力，善于将理论转化为实际应用。',
        'ASI': '你是一个温暖而有深度的理想主义者，兼具爱心和智慧。',
        'ASE': '你是一个充满热情的社会活动家，擅长组织和激励他人。',
        'ACE': '你追求完美与秩序，善于发现美并将其系统化。',
        'ACR': '你是一个有品味的手艺人，兼具审美和技能。',
        'SIA': '你是一个富有同理心的研究者，关心人类福祉。',
        'SIE': '你是一个有影响力的倡导者，善于推动社会进步。',
        'SIC': '你是一个细心的服务者，兼具专业和爱心。',
        'SIR': '你是一个有情怀的实践者，关心他人的生活质量。',
        'SAE': '你是一个有感染力的创作者，能够启发和激励他人。',
        'SEC': '你是一个可靠的服务者，善于平衡需求和资源。',
        'SER': '你是一个务实的帮助者，擅长解决实际问题。',
        'ESA': '你是一个有洞察力的领导者，擅长启发和引导他人。',
        'ESC': '你是一个有原则的管理者，注重服务和效率。',
        'ESR': '你是一个有行动力的协调者，能够组织和推动项目。',
        'ECR': '你是一个高效的专业人士，善于整合资源。',
        'EAS': '你是一个有感染力的梦想家，能够激励他人追随。',
        'EAR': '你是一个有魄力的实践者，敢于冒险和行动。',
        'EAI': '你是一个有远见的创造者，能够将创意转化为事业。',
        'ECS': '你是一个有策略的服务者，善于满足客户需求。',
        'ECI': '你是一个精明的分析师，能够发现商业机会。',
        'CRS': '你是一个稳健的实践者，注重方法和效率。',
        'CRE': '你是一个专业的技术人员，擅长机械和电子。',
        'CSE': '你是一个细心的协调者，善于处理细节。',
        'CSA': '你是一个有条理的支持者，兼具专业和服务精神。',
        'CIE': '你是一个精确的研究者，擅长数据分析。',
        'CIS': '你是一个细心的观察者，关心细节和准确性。',
        'RSA': '你是一个热情的工匠，兼具技术和审美。',
        'RSE': '你是一个务实的服务者，擅长动手解决问题。',
        'RSI': '你是一个好奇的探索者，喜欢户外和自然研究。',
        'RES': '你是一个活跃的户外爱好者，关心环境保护。',
        'REA': '你是一个有创意的工匠，擅长动手创作。',
        'REC': '你是一个专业的技术人员，注重精确和效率。',
        'RAI': '你是一个有深度的创作者，善于表达独特视角。',
        'RAE': '你是一个有魄力的艺术家，勇于追求梦想。',
        'RAS': '你是一个有感染力的表演者，能够触动人心。',
        'RIE': '你是一个有洞察力的实践者，擅长发现问题。',
        'RIC': '你是一个专业的工程师，注重精确和系统。',
        'RCE': '你是一个高效的专家，擅长协调和技术。',
        'RCA': '你是一个有美感的技术人员，注重设计。',
        'RCI': '你是一个动手的研究者，喜欢实验和探索。',
        'RCS': '你是一个贴心的服务者，擅长照顾他人。'
    };
    
    // 尝试精确匹配
    if (descriptions[code]) {
        return descriptions[code];
    }
    
    // 尝试首两位匹配
    const prefix = code.substring(0, 2);
    for (const key in descriptions) {
        if (key.startsWith(prefix)) {
            return descriptions[key];
        }
    }
    
    // 返回通用描述
    return getGenericDescription(code);
}

/**
 * 获取通用描述
 */
function getGenericDescription(code) {
    const types = {
        'I': '研究',
        'A': '艺术',
        'S': '社会',
        'E': '企业',
        'C': '常规',
        'R': '实践'
    };
    
    const desc = code.split('').map(c => types[c]).join('、');
    return `你的Holland代码为${code}，这是一个兼具${desc}特点的组合，表明你拥有多元化的兴趣和能力。`;
}

/**
 * 绘制雷达图
 */
function drawRadarChart(scores) {
    const canvas = document.getElementById('radar-canvas');
    if (!canvas) return;
    
    // 设置Canvas尺寸
    const container = canvas.parentElement;
    const width = container.clientWidth;
    const height = Math.min(width, 400);
    
    canvas.width = width;
    canvas.height = height;
    
    // 准备数据
    const labels = scores.map(s => s.name);
    const values = scores.map(s => s.score);
    const rawScores = scores.map(s => s.score);
    
    // 绘制雷达图
    RadarChart.draw(canvas, {
        labels: labels,
        values: values,
        scores: rawScores
    }, {
        radius: Math.min(width, height) * 0.3,
        maxValue: 100
    });
}

/**
 * 渲染维度描述
 */
function renderDimensionDescriptions(scores) {
    const container = document.getElementById('dimension-descriptions');
    if (!container) return;
    
    let html = '';
    
    scores.forEach(s => {
        const desc = dimensionDescriptions[s.type];
        let level;
        
        if (s.score >= 70) {
            level = 'high';
        } else if (s.score >= 40) {
            level = 'medium';
        } else {
            level = 'low';
        }
        
        html += `
            <div class="dimension-card">
                <div class="dimension-header">
                    <span class="dimension-badge dimension-${s.type.toLowerCase()}">${s.type}</span>
                    <span class="dimension-name">${desc.name}</span>
                    <span class="dimension-score">${s.score}分</span>
                </div>
                <p class="dimension-text">${desc[level]}</p>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

/**
 * 渲染推荐职业
 */
function renderCareers(careers) {
    const container = document.getElementById('careers-list');
    if (!container) return;
    
    let html = '';
    
    careers.forEach((career, index) => {
        html += `
            <div class="career-item">
                <div class="career-rank">${index + 1}</div>
                <div class="career-info">
                    <div class="career-name">${career.name}</div>
                    <div class="career-desc">${career.description}</div>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

/**
 * 渲染推荐专业
 */
function renderMajors(majors) {
    const container = document.getElementById('majors-list');
    if (!container) return;
    
    let html = '';
    
    // 去重
    const seen = new Set();
    const uniqueMajors = majors.filter(m => {
        if (seen.has(m.name)) return false;
        seen.add(m.name);
        return true;
    });
    
    uniqueMajors.forEach(major => {
        html += `<span class="major-tag">${major.name}</span>`;
    });
    
    container.innerHTML = html;
}

/**
 * 绑定结果页事件
 */
function bindResultEvents(recordId) {
    // 分享按钮
    const shareBtn = document.getElementById('share-btn');
    if (shareBtn) {
        shareBtn.addEventListener('click', () => shareResult(recordId));
    }
    
    // 重新测评按钮
    const retryBtn = document.getElementById('retry-btn');
    if (retryBtn) {
        retryBtn.addEventListener('click', () => {
            if (confirm('确定要重新测评吗？')) {
                clearProgress();
                window.location.href = 'assessment.html';
            }
        });
    }
    
    // 返回首页按钮
    const homeBtn = document.getElementById('home-btn');
    if (homeBtn) {
        homeBtn.addEventListener('click', () => {
            window.location.href = 'index.html';
        });
    }
}

/**
 * 分享结果
 */
function shareResult(recordId) {
    const record = getRecord(recordId);
    if (!record) return;
    
    const shareText = `我刚做了一个青少年天赋测评，结果是${record.hollandCode}型！${getCodeDescription(record.hollandCode)}你也来试试吧~`;
    
    // 尝试使用Web Share API
    if (navigator.share) {
        navigator.share({
            title: '天赋测评结果',
            text: shareText,
            url: window.location.href
        }).catch(err => {
            console.log('分享取消或失败');
        });
    } else {
        // 复制链接
        copyToClipboard(window.location.href);
        showToast('链接已复制，快去分享给朋友们吧！');
    }
}

/**
 * 复制到剪贴板
 */
function copyToClipboard(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
}

/**
 * 显示错误
 */
function showError(message) {
    document.body.innerHTML = `
        <div class="error-container">
            <div class="error-icon">😢</div>
            <p>${message}</p>
            <a href="index.html" class="btn-primary">返回首页</a>
        </div>
    `;
}

/**
 * 显示提示
 */
function showToast(message) {
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

// 导出函数
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initResult,
        getCodeDescription
    };
}
