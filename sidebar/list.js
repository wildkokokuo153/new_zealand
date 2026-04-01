/* ── Walk list ── */
function renderList() {
    var fd = document.getElementById('fd').value, ff = document.getElementById('ff').value;
    var dm = { easy:'輕鬆', moderate:'中等', hard:'困難' }, dc = { easy:'tg', moderate:'ta', hard:'tr' };
    var cnt = 0, html = '';
    walks.forEach(function(w) {
        var show = passFilter(w, fd, ff); if (show) cnt++;
        html += '<div class="walk-card' + (show ? '' : ' hidden') + '" onclick="selectWalk(\'' + w.id + '\')">' +
            '<div class="card-ph" style="background:' + w.color + '22">' + w.emoji + '</div>' +
            '<div class="card-body">' +
            '<div class="card-name">' + w.name + '</div>' +
            '<div class="card-tags">' +
            (w.type === 'kayak' ? '<span class="tag tb">🚣 獨木舟</span>' : '<span class="tag tg">🥾 步道</span>') +
            '<span class="tag ' + dc[w.diff] + '">' + dm[w.diff] + '</span>' +
            '<span class="tag tgr">' + w.days + '天 · ' + w.dist + 'km</span>' +
            (w.permit ? '<span class="tag tr">需預約</span>' : '') +
            '</div>' +
            '<div class="card-desc">' + w.desc + '</div></div>' +
            '<div class="card-arrow">查看詳情 →</div></div>';
    });
    document.getElementById('list-panel').innerHTML = html;
    document.getElementById('res-count').textContent = cnt + ' 條路線';
}
