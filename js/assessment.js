/**
 * 测评逻辑模块
 * 处理测评流程、进度管理和答案计算
 */

// 测评状态管理
const AssessmentState = {
    currentPage: 1,
    totalPages: 12,
    questionsPerPage: 5,
    answers: {},
    startTime: null,
    savedProgress: null
};

/**
 * 初始化测评
 */
function initAssessment() {
    // 检查是否有保存的进度
    const savedProgress = getProgress();
    if (savedProgress) {
        AssessmentState.currentPage = savedProgress.currentPage || 1;
        AssessmentState.answers = savedProgress.answers || {};
        AssessmentState.savedProgress = savedProgress;
    } else {
        AssessmentState.currentPage = 1;
        AssessmentState.answers = {};
        AssessmentState.startTime = Date.now();
    }
    
    renderQuestions();
    updateProgressBar();
    bindEventHandlers();
}

/**
 * 渲染当前页的题目
 */
function renderQuestions() {
    const container = document.getElementById('questions-container');
    if (!container) return;
    
    const startIndex = (AssessmentState.currentPage - 1) * AssessmentState.questionsPerPage;
    const endIndex = startIndex + AssessmentState.questionsPerPage;
    const pageQuestions = questions.slice(startIndex, endIndex);
    
    let html = '';
    
    pageQuestions.forEach((q, idx) => {
        const globalIndex = startIndex + idx;
        const savedAnswer = AssessmentState.answers[q.id];
        
        html += `
            <div class="question-card" data-question-id="${q.id}">
                <div class="question-number">${globalIndex + 1}</div>
                <div class="question-text">${q.text}</div>
                <div class="options-container">
                    ${renderOptions(q.id, savedAnswer)}
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
    
    // 更新页码显示
    updatePageIndicator();
    
    // 绑定选项事件
    bindOptionEvents();
}

/**
 * 渲染选项
 */
function renderOptions(questionId, savedAnswer) {
    const options = [
        { value: 1, label: '非常不符合' },
        { value: 2, label: '比较不符合' },
        { value: 3, label: '一般' },
        { value: 4, label: '比较符合' },
        { value: 5, label: '非常符合' }
    ];
    
    return options.map(opt => `
        <label class="option-label ${savedAnswer === opt.value ? 'selected' : ''}">
            <input type="radio" 
                   name="q${questionId}" 
                   value="${opt.value}"
                   ${savedAnswer === opt.value ? 'checked' : ''}>
            <span class="option-text">${opt.label}</span>
        </label>
    `).join('');
}

/**
 * 绑定选项事件
 */
function bindOptionEvents() {
    document.querySelectorAll('.option-label').forEach(label => {
        label.addEventListener('click', function(e) {
            const input = this.querySelector('input');
            const questionId = this.closest('.question-card').dataset.questionId;
            
            // 移除同组其他选中状态
            const siblings = this.parentElement.querySelectorAll('.option-label');
            siblings.forEach(sib => sib.classList.remove('selected'));
            
            // 设置当前选中
            this.classList.add('selected');
            input.checked = true;
            
            // 保存答案
            AssessmentState.answers[parseInt(questionId)] = parseInt(input.value);
            
            // 自动保存进度
            saveCurrentProgress();
        });
    });
}

/**
 * 绑定通用事件
 */
function bindEventHandlers() {
    // 上一页按钮
    const prevBtn = document.getElementById('prev-btn');
    if (prevBtn) {
        prevBtn.addEventListener('click', goToPrevPage);
    }
    
    // 下一页按钮
    const nextBtn = document.getElementById('next-btn');
    if (nextBtn) {
        nextBtn.addEventListener('click', goToNextPage);
    }
    
    // 提交按钮
    const submitBtn = document.getElementById('submit-btn');
    if (submitBtn) {
        submitBtn.addEventListener('click', submitAssessment);
    }
    
    // 保存进度按钮
    const saveBtn = document.getElementById('save-btn');
    if (saveBtn) {
        saveBtn.addEventListener('click', saveAndExit);
    }
}

/**
 * 上一页
 */
function goToPrevPage() {
    if (AssessmentState.currentPage > 1) {
        AssessmentState.currentPage--;
        renderQuestions();
        updateProgressBar();
        scrollToTop();
    }
}

/**
 * 下一页
 */
function goToNextPage() {
    // 检查当前页是否全部作答
    const startIndex = (AssessmentState.currentPage - 1) * AssessmentState.questionsPerPage;
    const endIndex = startIndex + AssessmentState.questionsPerPage;
    const pageQuestions = questions.slice(startIndex, endIndex);
    
    const unanswered = pageQuestions.filter(q => 
        AssessmentState.answers[q.id] === undefined
    );
    
    if (unanswered.length > 0) {
        showToast(`请完成当前页所有题目（还有${unanswered.length}题未作答）`);
        return;
    }
    
    if (AssessmentState.currentPage < AssessmentState.totalPages) {
        AssessmentState.currentPage++;
        renderQuestions();
        updateProgressBar();
        scrollToTop();
    }
}

/**
 * 提交测评
 */
function submitAssessment() {
    // 检查是否全部作答
    if (Object.keys(AssessmentState.answers).length < questions.length) {
        const unanswered = questions.filter(q => 
            AssessmentState.answers[q.id] === undefined
        );
        showToast(`还有${unanswered.length}题未作答，请完成全部题目`);
        return;
    }
    
    // 显示确认对话框
    if (confirm('确认提交测评吗？提交后将无法修改答案。')) {
        // 计算结果
        const result = calculateResults(AssessmentState.answers);
        
        // 保存结果
        const recordId = saveResult(result);
        if (recordId) {
            // 清除进度
            clearProgress();
            // 跳转到结果页
            window.location.href = `result.html?id=${recordId}`;
        } else {
            showToast('保存结果失败，请重试');
        }
    }
}

/**
 * 保存进度并退出
 */
function saveAndExit() {
    saveCurrentProgress();
    showToast('进度已保存，下次可以继续');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

/**
 * 保存当前进度
 */
function saveCurrentProgress() {
    saveProgress({
        currentPage: AssessmentState.currentPage,
        answers: AssessmentState.answers,
        savedAt: Date.now()
    });
}

/**
 * 更新进度条
 */
function updateProgressBar() {
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');
    
    if (progressBar) {
        const answeredCount = Object.keys(AssessmentState.answers).length;
        const percent = (answeredCount / questions.length) * 100;
        progressBar.style.width = `${percent}%`;
    }
    
    if (progressText) {
        const answeredCount = Object.keys(AssessmentState.answers).length;
        progressText.textContent = `${answeredCount}/${questions.length}`;
    }
}

/**
 * 更新页码指示器
 */
function updatePageIndicator() {
    const indicator = document.getElementById('page-indicator');
    if (indicator) {
        indicator.textContent = `${AssessmentState.currentPage}/${AssessmentState.totalPages}`;
    }
}

/**
 * 计算测评结果
 */
function calculateResults(answers) {
    // 初始化各维度分数
    const dimensions = {
        'I': { name: '研究型', score: 0, count: 0 },
        'A': { name: '艺术型', score: 0, count: 0 },
        'S': { name: '社会型', score: 0, count: 0 },
        'E': { name: '企业型', score: 0, count: 0 },
        'C': { name: '常规型', score: 0, count: 0 },
        'R': { name: '实践型', score: 0, count: 0 }
    };
    
    // 累加分数
    questions.forEach(q => {
        const answer = answers[q.id];
        if (answer !== undefined) {
            const dim = dimensions[q.dimension];
            dim.score += answer;
            dim.count++;
        }
    });
    
    // 计算平均分（标准化到0-100）
    const scores = [];
    const dimensionOrder = ['I', 'A', 'S', 'E', 'C', 'R'];
    
    dimensionOrder.forEach(key => {
        const dim = dimensions[key];
        const avgScore = dim.count > 0 ? (dim.score / dim.count) : 0;
        // 转换为标准分（1-5分制转为0-100分制）
        const standardScore = ((avgScore - 1) / 4) * 100;
        scores.push({
            type: key,
            name: dim.name,
            score: Math.round(standardScore),
            rawScore: avgScore.toFixed(2)
        });
    });
    
    // 计算Holland兴趣代码（取最高三维）
    const sortedScores = [...scores].sort((a, b) => b.score - a.score);
    const topThree = sortedScores.slice(0, 3).map(s => s.type);
    const hollandCode = topThree.join('');
    
    // 获取职业推荐
    const careers = recommendCareers(topThree, 10);
    const majors = recommendMajors(topThree, 10);
    
    return {
        scores: scores,
        dimensions: dimensions,
        types: topThree,
        hollandCode: hollandCode,
        careers: careers,
        majors: majors,
        completedAt: new Date().toISOString()
    };
}

/**
 * 滚动到顶部
 */
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * 显示提示信息
 */
function showToast(message) {
    // 移除已存在的toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

// 导出函数
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initAssessment,
        calculateResults,
        AssessmentState
    };
}
