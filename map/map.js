/* ── Map globals ── */
var map, walkMarkers = [], gpxLayer = null, poiMarkers = [], walkerMarker = null;

function poiDivIcon(type) {
    var d = PT[type] || PT.view, s = d.sz;
    return L.divIcon({
        html: '<div style="background:#fff;border:2.5px solid ' + d.color + ';border-radius:50%;width:' + (s+4) + 'px;height:' + (s+4) + 'px;display:flex;align-items:center;justify-content:center;font-size:' + (s-4) + 'px;box-shadow:0 1px 6px rgba(0,0,0,.22);cursor:pointer">' + d.icon + '</div>',
        className: '', iconSize: [s+4, s+4], iconAnchor: [(s+4)/2, (s+4)/2]
    });
}

function initMap() {
    map = L.map('leaflet-map', { zoomControl: true }).setView([-41.5, 172.8], 6);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 18
    }).addTo(map);
    renderWalkMarkers();
}

function walkDivIcon(w) {
    var bg = w.type === 'kayak' ? '#1d6fa4' : '#0a7c5c';
    return L.divIcon({
        html: '<div style="background:' + bg + ';color:#fff;border:3px solid #fff;border-radius:50%;width:34px;height:34px;display:flex;align-items:center;justify-content:center;font-size:14px;box-shadow:0 2px 8px rgba(0,0,0,.3);cursor:pointer">' + w.emoji + '</div>',
        className: '', iconSize: [34, 34], iconAnchor: [17, 17]
    });
}

function renderWalkMarkers() {
    walkMarkers.forEach(function(m) { map.removeLayer(m); }); walkMarkers = [];
    var fd = document.getElementById('fd').value, ff = document.getElementById('ff').value;
    walks.forEach(function(w) {
        if (!passFilter(w, fd, ff)) return;
        var m = L.marker(w.center, { icon: walkDivIcon(w) }).addTo(map);
        m.bindTooltip(w.name, { permanent: false, direction: 'top', offset: [0, -18] });
        m.on('click', function() { selectWalk(w.id); });
        walkMarkers.push(m);
    });
}

function passFilter(w, fd, ff) {
    if (typeF !== 'all' && w.type !== typeF) return false;
    if (ff && w.diff !== ff) return false;
    if (fd === '1' && w.days > 2) return false;
    if (fd === '3' && (w.days < 3 || w.days > 4)) return false;
    if (fd === '5' && w.days < 5) return false;
    return true;
}

function addPoiMarkers(w) {
    poiMarkers.forEach(function(m) { map.removeLayer(m); }); poiMarkers = [];
    (w.pois || []).forEach(function(p) {
        var d = PT[p.type] || PT.view;
        var m = L.marker([p.lat, p.lng], { icon: poiDivIcon(p.type), zIndexOffset: 200 }).addTo(map);
        var stH = p.status ? ('<div class="pp-status" style="background:' + (p.sBg||'#f3f4f6') + ';color:' + (p.sC||'#374151') + '">' + p.status + '</div>') : '';
        var beH = p.beds ? ('<div style="font-size:11px;color:#6b7280;margin-bottom:4px">🛏 ' + p.beds + ' 床 · NZ$' + p.fee + '/晚</div>') : '';
        m.bindPopup('<div class="pp"><div class="pp-title">' + d.icon + ' ' + p.name + '</div><div class="pp-meta">' + p.km + 'km · ' + p.elev + 'm 海拔</div>' + stH + beH + '<button class="pp-btn" onclick="setTab(\'report\')">📍 查看回報</button></div>', { maxWidth: 220, closeButton: true });
        poiMarkers.push(m);
    });
}

function walkerIcon() {
    return L.divIcon({ html: '<div style="font-size:22px;line-height:1;filter:drop-shadow(0 1px 3px rgba(0,0,0,.45))">🧍</div>', className: '', iconSize: [22, 26], iconAnchor: [11, 26] });
}

function placeWalker(frac, w) {
    var line = w.gpxLine, li = frac * (line.length - 1), i0 = Math.floor(li), i1 = Math.min(i0+1, line.length-1), t = li - i0;
    var lat = line[i0][0] + (line[i1][0] - line[i0][0]) * t, lng = line[i0][1] + (line[i1][1] - line[i0][1]) * t;
    if (!walkerMarker) { walkerMarker = L.marker([lat, lng], { icon: walkerIcon(), zIndexOffset: 500, interactive: false }).addTo(map); }
    else { walkerMarker.setLatLng([lat, lng]); }
    map.panTo([lat, lng], { animate: true, duration: 0.12, easeLinearity: 0.5 });
}
