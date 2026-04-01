/* ── GPX download ── */
function downloadGPX() {
    if (!activeW) return;
    showDisclaimer('download', function() {
        var pts = activeW.gpxLine.map(function(ll) { return '<trkpt lat="' + ll[0].toFixed(5) + '" lon="' + ll[1].toFixed(5) + '"></trkpt>'; }).join('');
        var a = document.createElement('a');
        a.href = 'data:application/gpx+xml;charset=utf-8,' + encodeURIComponent('<?xml version="1.0"?>\n<gpx version="1.1" creator="NZ Great Walks"><trk><n>' + activeW.name + '</n><trkseg>' + pts + '</trkseg></trk></gpx>');
        a.download = activeW.name.replace(/\s+/g, '_') + '.gpx'; a.click();
    });
}

function downloadCommunityGPX(gid) {
    var g = COMMUNITY_GPXS.filter(function(x) { return x.id === gid; })[0]; if (!g) return;
    showDisclaimer('community', function() {
        var u = USERS[g.user] || { name: g.user };
        var pts = g.line.map(function(ll) { return '<trkpt lat="' + ll[0].toFixed(5) + '" lon="' + ll[1].toFixed(5) + '"></trkpt>'; }).join('');
        var a = document.createElement('a');
        a.href = 'data:application/gpx+xml;charset=utf-8,' + encodeURIComponent('<?xml version="1.0"?>\n<gpx version="1.1" creator="NZ Great Walks Community"><trk><n>' + (activeW ? activeW.name : '') + ' - by ' + u.name + '</n><trkseg>' + pts + '</trkseg></trk></gpx>');
        a.download = 'community_' + gid + '.gpx'; a.click();
    });
}

function submitReport() {
    alert('✅ 回報已提交！');
    var rf = document.getElementById('rf'); if (rf) rf.classList.remove('open');
}

/* ── Bootstrap ── */
function loadScript(src, cb) {
    var s = document.createElement('script'); s.src = src; s.onload = cb; document.head.appendChild(s);
}

window.onload = function() {
    renderList();
    loadScript('https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js', initMap);
};
