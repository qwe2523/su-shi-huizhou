let allPoems = [];

// 页面加载
window.onload = async () => {
    // 1. 加载诗词数据
    const res = await fetch('./data/poems.json');
    allPoems = await res.json();

    // 2. 初始化地图 + 曲线
    initMap();
    initEmotionChart();

    // 3. 渲染地图点位 + 情感曲线
    loadMapMarkers(allPoems);
    renderEmotionChart(allPoems);

    // 4. 初始化检索器
    initSearch();
};

// 展示诗词详细信息
function showPoemInfo(poem) {
    document.getElementById('poemContent').innerHTML = `
        <h4>${poem.title}</h4>
        <p>${poem.content}</p>
    `;
    document.getElementById('poemInfo').innerHTML = `
        <p>创作时间：${poem.createTime}</p>
        <p>地点：${poem.location.name}</p>
        <p>情感标签：${poem.emotionTag}</p>
        <p>思想主题：${poem.theme}</p>
        <p>代表性意象：${poem.image}</p>
    `;
}

// 曲线点击 → 地图定位
function mapToLocationByTime(time) {
    const poem = allPoems.find(p => p.createTime === time);
    if (poem) {
        map.setView([poem.location.lat, poem.location.lng], 15);
        showPoemInfo(poem);
    }
}

// 多维检索
function initSearch() {
    document.getElementById('searchBtn').onclick = () => {
        const time = document.getElementById('timeSearch').value;
        const loc = document.getElementById('locationSearch').value;
        const emo = document.getElementById('emotionSearch').value;
        
        let result = [...allPoems];
        if (time) result = result.filter(p => p.createTime.includes(time));
        if (loc) result = result.filter(p => p.location.name.includes(loc));
        if (emo) result = result.filter(p => p.emotionTag.includes(emo));
        
        loadMapMarkers(result);
        renderEmotionChart(result);
    };
}