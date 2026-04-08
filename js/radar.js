/**
 * 雷达图绘制模块
 * 使用Canvas原生绘制Holland六维度雷达图
 */

const RadarChart = {
    /**
     * 绘制雷达图
     * @param {HTMLCanvasElement} canvas - 画布元素
     * @param {Object} data - 数据对象 { labels: [], values: [], scores: [] }
     * @param {Object} options - 配置选项
     */
    draw: function(canvas, data, options = {}) {
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;
        
        // 配置项
        const config = {
            radius: options.radius || Math.min(width, height) * 0.35,
            levels: options.levels || 5,
            maxValue: options.maxValue || 100,
            clockwise: options.clockwise !== undefined ? options.clockwise : true,
            showLabel: options.showLabel !== undefined ? options.showLabel : true,
            labelOffset: options.labelOffset || 25,
            colors: options.colors || {
                fill: 'rgba(54, 162, 235, 0.3)',
                stroke: 'rgba(54, 162, 235, 1)',
                grid: 'rgba(200, 200, 200, 0.5)',
                label: '#333'
            }
        };
        
        // 清除画布
        ctx.clearRect(0, 0, width, height);
        
        // 中心点
        const centerX = width / 2;
        const centerY = height / 2;
        
        // 计算角度
        const angles = [];
        const sliceAngle = (Math.PI * 2) / data.labels.length;
        const startAngle = -Math.PI / 2; // 从顶部开始
        
        for (let i = 0; i < data.labels.length; i++) {
            const angle = config.clockwise 
                ? startAngle + i * sliceAngle 
                : startAngle - i * sliceAngle;
            angles.push(angle);
        }
        
        // 绘制背景网格
        this.drawGrid(ctx, centerX, centerY, angles, config);
        
        // 绘制数据区域
        this.drawArea(ctx, centerX, centerY, angles, data.values, config);
        
        // 绘制数据点
        this.drawPoints(ctx, centerX, centerY, angles, data.values, config);
        
        // 绘制标签
        if (config.showLabel) {
            this.drawLabels(ctx, centerX, centerY, angles, data.labels, data.scores, config);
        }
        
        // 绘制维度说明
        this.drawLegend(ctx, data.labels, width, height);
    },
    
    /**
     * 绘制背景网格
     */
    drawGrid: function(ctx, cx, cy, angles, config) {
        const { radius, levels, grid } = config;
        
        ctx.strokeStyle = grid;
        ctx.lineWidth = 1;
        
        // 绘制同心多边形
        for (let level = 1; level <= levels; level++) {
            const levelRadius = (radius / levels) * level;
            ctx.beginPath();
            
            for (let i = 0; i < angles.length; i++) {
                const x = cx + Math.cos(angles[i]) * levelRadius;
                const y = cy + Math.sin(angles[i]) * levelRadius;
                
                if (i === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }
            ctx.closePath();
            ctx.stroke();
        }
        
        // 绘制从中心到各顶点的射线
        for (let i = 0; i < angles.length; i++) {
            const x = cx + Math.cos(angles[i]) * radius;
            const y = cy + Math.sin(angles[i]) * radius;
            
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(x, y);
            ctx.stroke();
        }
    },
    
    /**
     * 绘制数据区域
     */
    drawArea: function(ctx, cx, cy, angles, values, config) {
        const { radius, maxValue, fill, stroke } = config;
        
        ctx.fillStyle = fill;
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 2;
        
        ctx.beginPath();
        
        for (let i = 0; i < values.length; i++) {
            const value = Math.min(values[i], maxValue);
            const pointRadius = (value / maxValue) * radius;
            const x = cx + Math.cos(angles[i]) * pointRadius;
            const y = cy + Math.sin(angles[i]) * pointRadius;
            
            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    },
    
    /**
     * 绘制数据点
     */
    drawPoints: function(ctx, cx, cy, angles, values, config) {
        const { radius, maxValue } = config;
        
        // 定义渐变颜色
        const gradients = [
            '#FF6384', // 红色 - I
            '#36A2EB', // 蓝色 - A
            '#4BC0C0', // 青色 - S
            '#FF9F40', // 橙色 - E
            '#9966FF', // 紫色 - C
            '#FFCD56'  // 黄色 - R
        ];
        
        for (let i = 0; i < values.length; i++) {
            const value = Math.min(values[i], maxValue);
            const pointRadius = (value / maxValue) * radius;
            const x = cx + Math.cos(angles[i]) * pointRadius;
            const y = cy + Math.sin(angles[i]) * pointRadius;
            
            ctx.fillStyle = gradients[i % gradients.length];
            ctx.beginPath();
            ctx.arc(x, y, 5, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 2;
            ctx.stroke();
        }
    },
    
    /**
     * 绘制标签
     */
    drawLabels: function(ctx, cx, cy, angles, labels, scores, config) {
        const { radius, labelOffset } = config;
        
        ctx.font = 'bold 14px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        const dimensionColors = {
            'I': '#FF6384',
            'A': '#36A2EB',
            'S': '#4BC0C0',
            'E': '#FF9F40',
            'C': '#9966FF',
            'R': '#FFCD56'
        };
        
        for (let i = 0; i < labels.length; i++) {
            const labelX = cx + Math.cos(angles[i]) * (radius + labelOffset);
            const labelY = cy + Math.sin(angles[i]) * (radius + labelOffset);
            
            // 绘制维度字母
            const type = labels[i].charAt(0);
            ctx.fillStyle = dimensionColors[type] || '#333';
            ctx.font = 'bold 18px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
            ctx.fillText(type, labelX, labelY - 10);
            
            // 绘制维度名称
            ctx.fillStyle = '#666';
            ctx.font = '12px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
            ctx.fillText(labels[i], labelX, labelY + 8);
            
            // 绘制分数
            ctx.fillStyle = '#333';
            ctx.font = 'bold 14px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
            ctx.fillText(scores[i].toFixed(0), labelX, labelY + 24);
        }
    },
    
    /**
     * 绘制图例
     */
    drawLegend: function(ctx, labels, width, height) {
        const dimensionInfo = {
            'I': { name: '研究型', color: '#FF6384' },
            'A': { name: '艺术型', color: '#36A2EB' },
            'S': { name: '社会型', color: '#4BC0C0' },
            'E': { name: '企业型', color: '#FF9F40' },
            'C': { name: '常规型', color: '#9966FF' },
            'R': { name: '实践型', color: '#FFCD56' }
        };
        
        // 图例绘制在雷达图下方
        const startY = height - 30;
        let startX = 20;
        
        ctx.font = '12px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        
        labels.forEach((label, index) => {
            const type = label.charAt(0);
            const info = dimensionInfo[type];
            
            // 颜色方块
            ctx.fillStyle = info.color;
            ctx.fillRect(startX, startY, 12, 12);
            
            // 文字
            ctx.fillStyle = '#666';
            ctx.fillText(`${type} ${info.name}`, startX + 18, startY + 6);
            
            startX += 85;
        });
    },
    
    /**
     * 将Canvas转换为图片URL
     * @param {HTMLCanvasElement} canvas - 画布元素
     * @returns {string} 图片的data URL
     */
    toDataURL: function(canvas) {
        return canvas.toDataURL('image/png');
    }
};

// 导出模块
if (typeof module !== 'undefined' && module.exports) {
    module.exports = RadarChart;
}
