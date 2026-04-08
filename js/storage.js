/**
 * 本地存储管理模块
 * 使用localStorage存储测评历史记录
 */

const STORAGE_KEY = 'talent_assessment_history';

/**
 * 获取所有历史记录
 * @returns {Array} 历史记录数组
 */
function getHistory() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    } catch (e) {
        console.error('读取历史记录失败:', e);
        return [];
    }
}

/**
 * 保存测评结果到历史记录
 * @param {Object} result - 测评结果对象
 * @returns {boolean} 是否保存成功
 */
function saveResult(result) {
    try {
        const history = getHistory();
        const record = {
            id: Date.now().toString(),
            date: new Date().toISOString(),
            dateStr: formatDate(new Date()),
            scores: result.scores,
            types: result.types,
            hollandCode: result.hollandCode,
            dimensions: result.dimensions,
            careers: result.careers,
            majors: result.majors
        };
        history.unshift(record);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
        return record.id;
    } catch (e) {
        console.error('保存结果失败:', e);
        return null;
    }
}

/**
 * 获取单条历史记录
 * @param {string} id - 记录ID
 * @returns {Object|null} 历史记录对象
 */
function getRecord(id) {
    const history = getHistory();
    return history.find(record => record.id === id) || null;
}

/**
 * 删除历史记录
 * @param {string} id - 记录ID
 * @returns {boolean} 是否删除成功
 */
function deleteRecord(id) {
    try {
        const history = getHistory();
        const newHistory = history.filter(record => record.id !== id);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
        return true;
    } catch (e) {
        console.error('删除记录失败:', e);
        return false;
    }
}

/**
 * 清空所有历史记录
 * @returns {boolean} 是否清空成功
 */
function clearHistory() {
    try {
        localStorage.removeItem(STORAGE_KEY);
        return true;
    } catch (e) {
        console.error('清空历史记录失败:', e);
        return false;
    }
}

/**
 * 保存测评进度
 * @param {Object} progress - 测评进度数据
 * @returns {boolean} 是否保存成功
 */
function saveProgress(progress) {
    try {
        localStorage.setItem('assessment_progress', JSON.stringify(progress));
        return true;
    } catch (e) {
        console.error('保存进度失败:', e);
        return false;
    }
}

/**
 * 获取测评进度
 * @returns {Object|null} 测评进度数据
 */
function getProgress() {
    try {
        const data = localStorage.getItem('assessment_progress');
        return data ? JSON.parse(data) : null;
    } catch (e) {
        console.error('读取进度失败:', e);
        return null;
    }
}

/**
 * 清除测评进度
 * @returns {boolean} 是否清除成功
 */
function clearProgress() {
    try {
        localStorage.removeItem('assessment_progress');
        return true;
    } catch (e) {
        console.error('清除进度失败:', e);
        return false;
    }
}

/**
 * 格式化日期
 * @param {Date} date - 日期对象
 * @returns {string} 格式化后的日期字符串
 */
function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}`;
}

/**
 * 获取历史记录数量
 * @returns {number} 历史记录数量
 */
function getHistoryCount() {
    return getHistory().length;
}

// 导出函数
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        getHistory,
        saveResult,
        getRecord,
        deleteRecord,
        clearHistory,
        saveProgress,
        getProgress,
        clearProgress,
        getHistoryCount
    };
}
