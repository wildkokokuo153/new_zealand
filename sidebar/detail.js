/* ── Walk detail panel ── */
function selectWalk(id) {
    var w = walks.filter(function(x) { return x.id === id; })[0]; if (!w) return;
    activeW = w;
    if (gpxLayer) { map.removeLayer(gpxLayer); gpxLayer = null; }
    poiMarkers.forEach(function(m) { map.removeLayer(m); }); poiMarkers = [];
    if (walkerMarker) { map.removeLayer(walkerMarker); walkerMarker = null; }
    gpxLayer = L.polyline(w.gpxLine, { color: w.color, weight: 4.5, opacity: .9 }).addTo(map);
    map.flyTo(w.center, w.zoom, { duration: 1.1 });
    addPoiMarkers(w); drawElev(w);
    var dM = { easy:'輕鬆', moderate:'中等', hard:'困難' }, dC = { easy:'tg', moderate:'ta', hard:'tr' };
    document.getElementById('dv-name').textContent = w.name;
    document.getElementById('dv-tags').innerHTML =
        (w.type === 'kayak' ? '<span class="tag tb">🚣 獨木舟</span>' : '<span class="tag tg">🥾 步道</span>') +
        '<span class="tag ' + dC[w.diff] + '">' + dM[w.diff] + '</span>' +
        '<span class="tag tgr">' + (w.region === 'north' ? '北島' : '南島') + '</span>' +
        (w.permit ? '<span class="tag tr">需預約山屋</span>' : '<span class="tag tg">免申請</span>');
    document.getElementById('ds-dist').textContent = w.dist + 'km';
    document.getElementById('ds-gain').textContent = w.gain + 'm';
    document.getElementById('ds-days').textContent = w.days + '天';
    document.getElementById('dv-actions').innerHTML =
        '<button class="btn btn-g" onclick="downloadGPX()">⬇ GPX</button>' +
        (w.permit ? '<a class="btn btn-a" href="' + BOOKING_URL + '" target="_blank" rel="noopener">🏠 申請山屋</a>' : '');
    buildInfoTab(w); buildReportTab(w); buildGpxTab(w);
    setTab('info');
    document.getElementById('panel-stack').classList.add('pushed');
}

function backToList() {
    document.getElementById('panel-stack').classList.remove('pushed');
    if (gpxLayer) { map.removeLayer(gpxLayer); gpxLayer = null; }
    poiMarkers.forEach(function(m) { map.removeLayer(m); }); poiMarkers = [];
    if (walkerMarker) { map.removeLayer(walkerMarker); walkerMarker = null; }
    hideElev(); map.setView([-41.5, 172.8], 6); activeW = null;
}

function setTab(t) {
    ['info','report','gpx'].forEach(function(id) { var el = document.getElementById('tp-'+id); if (el) el.classList.toggle('on', id===t); });
    document.querySelectorAll('.dv-tab').forEach(function(el, i) { el.classList.toggle('on', ['info','report','gpx'][i]===t); });
}

/* ── Info tab ── */
function buildInfoTab(w) {
    var hutHtml = '';
    if (w.huts && w.huts.length) {
        var notice = w.permit ? ' <span style="color:var(--r);font-size:10px">⚠️ 需提前預訂</span>' : '';
        hutHtml = '<div class="sec-title">山屋' + notice + '</div>';
        w.huts.forEach(function(h) {
            var p = w.pois.filter(function(x) { return x.name === h; })[0];
            var info = p ? (p.km + 'km · ' + p.beds + '床 · NZ$' + p.fee) : '–';
            var bookBtn = w.permit ? ('<a class="hut-book" href="' + BOOKING_URL + '" target="_blank" rel="noopener">申請</a>') : '';
            hutHtml += '<div class="hut-row"><span>🏠 ' + h + '</span><span style="color:var(--gray);flex:1;text-align:right;margin-right:6px">' + info + '</span>' + bookBtn + '</div>';
        });
    }
    var campHtml = '';
    if (w.camps && w.camps.length) {
        campHtml = '<div class="sec-title">營地</div>';
        w.camps.forEach(function(c) { campHtml += '<div style="padding:4px 0;border-bottom:1px solid var(--bd);font-size:12px">⛺ ' + c + '</div>'; });
    }
    var poisHtml = '';
    w.pois.forEach(function(p) {
        var d = PT[p.type] || PT.view;
        poisHtml += '<div style="display:flex;justify-content:space-between;font-size:12px;padding:4px 0;border-bottom:1px solid var(--bd)"><span>' + d.icon + ' ' + p.name + '</span><span style="color:var(--gray)">' + p.km + 'km · ' + p.elev + 'm</span></div>';
    });
    document.getElementById('tp-info').innerHTML =
        '<div class="route-img" style="background:' + w.color + '22">' + w.emoji + '</div>' +
        '<div class="route-desc">' + w.desc + '</div>' +
        '<div class="sec-title">POI 清單</div>' + poisHtml + hutHtml + campHtml;
}

/* ── Report tab ── */
function buildReportTab(w) {
    var items = '';
    (w.reports || []).forEach(function(r) {
        var u = USERS[r.user] || { name: r.user, color: '#888', emoji: '👤' };
        items += '<div class="report-item">' +
            '<div class="ri-av" style="background:' + u.color + '22;color:' + u.color + '" onclick="openProfile(\'' + r.user + '\')">' + u.emoji + '</div>' +
            '<div class="ri-ic" style="background:' + (r.sBg||'#f3f4f6') + '">' + r.type.split(' ')[0] + '</div>' +
            '<div class="ri-body"><div class="ri-top"><span class="ri-user" onclick="openProfile(\'' + r.user + '\')">' + u.name + '</span><span class="ri-type">' + r.type + '</span></div>' +
            '<div class="ri-poi">' + r.poi + '</div><div class="ri-date">' + r.date + '</div></div>' +
            '<div class="ri-status" style="background:' + r.sBg + ';color:' + r.sC + '">' + r.status + '</div></div>';
    });
    if (!items) items = '<div style="font-size:13px;color:var(--tx2)">目前無回報。</div>';
    var poiOpts = '';
    (w.pois || []).forEach(function(p) { poiOpts += '<option>' + p.name + '</option>'; });
    document.getElementById('tp-report').innerHTML =
        '<div class="sec-title">近期路況</div>' + items +
        '<div class="rf-toggle" onclick="document.getElementById(\'rf\')&&document.getElementById(\'rf\').classList.toggle(\'open\')">＋ 新增回報</div>' +
        '<div class="rf" id="rf">' +
        '<div class="fg"><label>類型</label><select><option>💧 水源</option><option>🏠 山屋</option><option>⚠️ 崩塌</option><option>🌉 橋樑</option><option>🐾 野生動物</option><option>📶 訊號</option></select></div>' +
        '<div class="fg"><label>POI</label><select>' + poiOpts + '</select></div>' +
        '<div class="fg"><label>狀況</label><select><option>✅ 正常</option><option>⚠️ 留意</option><option>❌ 危險</option><option>ℹ️ 資訊</option></select></div>' +
        '<div class="fg"><label>說明</label><textarea placeholder="詳述…"></textarea></div>' +
        '<button class="btn btn-g" style="width:100%;justify-content:center" onclick="submitReport()">提交</button></div>';
}

/* ── GPX tab ── */
function buildGpxTab(w) {
    var related = COMMUNITY_GPXS.filter(function(g) { return g.walkId === w.id; });
    var html = '<div style="background:var(--al);border:1px solid #fcd34d;border-radius:8px;padding:9px 11px;font-size:12px;color:#92400e;margin-bottom:12px;display:flex;gap:7px;align-items:flex-start">' +
        '<span style="font-size:15px;flex-shrink:0">⚠️</span>' +
        '<span>以下為<strong>社群使用者上傳</strong>之 GPX，僅供參考。下載前請詳閱免責聲明。</span></div>';
    if (!related.length) {
        html += '<div style="font-size:13px;color:var(--tx2)">此路線尚無社群 GPX 上傳。</div>';
    } else {
        related.forEach(function(g) {
            var u = USERS[g.user] || { name: g.user, color: '#888', emoji: '👤' };
            html += '<div class="gpx-card">' +
                '<div class="gpx-card-hdr">' +
                '<div class="gpx-av" style="background:' + u.color + '22;color:' + u.color + '">' + u.emoji + '</div>' +
                '<div style="flex:1;min-width:0">' +
                '<div style="display:flex;align-items:center;gap:5px"><span class="gpx-user" onclick="openProfile(\'' + g.user + '\')">' + u.name + '</span><span style="font-size:11px;color:var(--gray)">' + g.date + '</span></div>' +
                '<div style="font-size:11px;color:var(--tx2);margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + g.note + '</div></div></div>' +
                '<div class="gpx-map-wrap" id="gmw-' + g.id + '"><canvas id="gc-' + g.id + '" style="position:absolute;inset:0;width:100%;height:100%"></canvas></div>' +
                '<div class="gpx-footer">' +
                '<span style="font-size:11px;color:var(--gray)">📏 ' + g.dist + 'km</span>' +
                '<span style="font-size:11px;color:var(--gray)">⬆ ' + g.gain + 'm</span>' +
                '<div style="display:flex;align-items:center;gap:5px;font-size:11px;margin-left:4px">' +
                '<span style="display:inline-block;width:18px;height:3px;background:' + w.color + '88;border-radius:2px"></span><span style="color:var(--gray)">官方</span>' +
                '<span style="display:inline-block;width:18px;height:2px;border-top:2px dashed ' + g.color + '"></span><span style="color:var(--gray)">社群</span></div>' +
                '<button class="btn" style="margin-left:auto" onclick="downloadCommunityGPX(\'' + g.id + '\')">⬇ 下載</button></div></div>';
        });
    }
    document.getElementById('tp-gpx').innerHTML = html;
    setTimeout(function() {
        related.forEach(function(g) {
            var wrap = document.getElementById('gmw-' + g.id);
            var canvas = document.getElementById('gc-' + g.id);
            if (!wrap || !canvas) return;
            canvas.style.width = wrap.offsetWidth + 'px'; canvas.style.height = wrap.offsetHeight + 'px';
            drawGpxPreview('gc-' + g.id, g.line, w.gpxLine, g.color, w.color);
        });
    }, 60);
}

function drawGpxPreview(canvasId, gpxLine, walkLine, gpxColor, walkColor) {
    var canvas = document.getElementById(canvasId); if (!canvas) return;
    var W = canvas.offsetWidth, H = canvas.offsetHeight, dpr = window.devicePixelRatio || 1;
    canvas.width = W * dpr; canvas.height = H * dpr;
    var ctx = canvas.getContext('2d'); ctx.scale(dpr, dpr);
    var all = gpxLine.concat(walkLine);
    var lats = all.map(function(p) { return p[0]; }), lngs = all.map(function(p) { return p[1]; });
    var minLat = Math.min.apply(null,lats), maxLat = Math.max.apply(null,lats);
    var minLng = Math.min.apply(null,lngs), maxLng = Math.max.apply(null,lngs);
    var pad = 14;
    var sx = function(lng) { return pad + (lng-minLng)/(maxLng-minLng+1e-9)*(W-pad*2); };
    var sy = function(lat) { return pad + (maxLat-lat)/(maxLat-minLat+1e-9)*(H-pad*2); };
    ctx.fillStyle = '#f0faf6'; ctx.fillRect(0, 0, W, H);
    ctx.beginPath(); ctx.moveTo(sx(walkLine[0][1]), sy(walkLine[0][0]));
    walkLine.forEach(function(p) { ctx.lineTo(sx(p[1]), sy(p[0])); });
    ctx.strokeStyle = walkColor+'88'; ctx.lineWidth = 3; ctx.setLineDash([]); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(sx(gpxLine[0][1]), sy(gpxLine[0][0]));
    gpxLine.forEach(function(p) { ctx.lineTo(sx(p[1]), sy(p[0])); });
    ctx.strokeStyle = gpxColor; ctx.lineWidth = 2; ctx.setLineDash([5,4]); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); ctx.arc(sx(gpxLine[0][1]), sy(gpxLine[0][0]), 4.5, 0, Math.PI*2);
    ctx.fillStyle = gpxColor; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke();
}
