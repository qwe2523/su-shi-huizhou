let map;
let markers = [];
let selectedMarker = null;

// 初始化惠州地图
function initMap() {
   map = L.map('map').setView([23.0706, 114.4125], 13);
    
    // 换成国内稳定可访问的高德地图瓦片
    L.tileLayer('https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}', {
        attribution: '苏轼寓惠时空可视化系统',
        subdomains: ['1', '2', '3', '4']
    }).addTo(map);
}

// 加载诗词点位（主节点蓝色，辅助节点灰色）
function loadMapMarkers(poems) {
    clearMarkers();
    poems.forEach(poem => {
        const { name, lng, lat, type } = poem.location;
        const color = type === 'main' ? '#2563eb' : '#6b7280';
        const marker = L.circleMarker([lat, lng], {
            radius: 8,
            fillColor: color,
            color: '#fff',
            weight: 2,
            fillOpacity: 0.9
        }).addTo(map);

        // 绑定点击事件 → 联动信息面板 + 高亮情感曲线
        marker.on('click', () => {
            showPoemInfo(poem);
            highlightChartPoint(poem.createTime);
        });
        markers.push({ marker, poem });
    });
}

// 清空地图标记
function clearMarkers() {
    markers.forEach(item => map.removeLayer(item.marker));
    markers = [];
}