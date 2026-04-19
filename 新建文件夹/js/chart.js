let emotionChart;

// 初始化情感曲线
function initEmotionChart() {
    emotionChart = echarts.init(document.getElementById('emotionChart'));
    emotionChart.on('click', (params) => {
        // 曲线点击 → 地图自动定位
        if (params.componentType === 'series') {
            const time = params.name;
            mapToLocationByTime(time);
        }
    });
}

// 渲染情感曲线
function renderEmotionChart(poems) {
    // 按时间排序
    const sorted = [...poems].sort((a, b) => a.createTime.localeCompare(b.createTime));
    const xData = sorted.map(p => p.createTime);
    const yData = sorted.map(p => p.emotionValence);
    const events = sorted.map(p => p.event || '');

    const option = {
        title: { text: '苏轼寓惠期间情感变化曲线', left: 'center' },
        tooltip: { trigger: 'axis' },
        xAxis: { data: xData, name: '创作时间' },
        yAxis: { name: '情感效价（-1消极~1积极）', min: -1, max: 1 },
        series: [{
            name: '情感值',
            type: 'line',
            data: yData,
            markPoint: {
                data: sorted.filter(p => p.event).map(p => ({
                    name: p.event,
                    coord: [p.createTime, p.emotionValence]
                }))
            }
        }]
    };
    emotionChart.setOption(option);
}

// 高亮曲线对应时间点
function highlightChartPoint(time) {
    emotionChart.dispatchAction({
        type: 'highlight',
        seriesIndex: 0,
        dataIndex: emotionChart.getOption().xAxis[0].data.indexOf(time)
    });
}