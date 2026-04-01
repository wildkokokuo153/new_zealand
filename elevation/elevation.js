/* ── Elevation chart ── */
var PAD = { t: 12, b: 26, l: 44, r: 12 };

function drawElev(w) {
    var wrap = document.getElementById('elev-wrap');
    wrap.classList.add('open');
    document.getElementById('poi-legend').classList.add('show');
    setTimeout(function() {
        var canvas = document.getElementById('elev-canvas');
        var dpr = window.devicePixelRatio || 1, W = wrap.clientWidth, H = wrap.clientHeight;
        canvas.width = W * dpr; canvas.height = H * dpr;
        canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
        var ctx = canvas.getContext('2d'); ctx.scale(dpr, dpr);
        var pts = w.elev, mx = Math.max.apply(null, pts), mn = Math.min.apply(null, pts), rng = mx - mn || 1;
        var sx = function(i) { return PAD.l + i / (pts.length-1) * (W - PAD.l - PAD.r); };
        var sy = function(v) { return PAD.t + (1 - (v-mn)/rng) * (H - PAD.t - PAD.b); };
        ctx.clearRect(0, 0, W, H);
        ctx.strokeStyle = '#e5e7eb'; ctx.lineWidth = .8; ctx.setLineDash([2,4]);
        [.25,.5,.75].forEach(function(f) { var y = PAD.t + f*(H-PAD.t-PAD.b); ctx.beginPath(); ctx.moveTo(PAD.l,y); ctx.lineTo(W-PAD.r,y); ctx.stroke(); });
        ctx.setLineDash([]);
        var g = ctx.createLinearGradient(0, PAD.t, 0, H-PAD.b);
        g.addColorStop(0, 'rgba(10,124,92,.26)'); g.addColorStop(1, 'rgba(10,124,92,.03)');
        ctx.beginPath(); ctx.moveTo(sx(0), sy(pts[0]));
        pts.forEach(function(v, i) { if (i) ctx.lineTo(sx(i), sy(v)); });
        ctx.lineTo(sx(pts.length-1), H-PAD.b); ctx.lineTo(sx(0), H-PAD.b); ctx.closePath();
        ctx.fillStyle = g; ctx.fill();
        ctx.beginPath(); ctx.moveTo(sx(0), sy(pts[0]));
        pts.forEach(function(v, i) { if (i) ctx.lineTo(sx(i), sy(v)); });
        ctx.strokeStyle = '#0a7c5c'; ctx.lineWidth = 2; ctx.stroke();
        var mxKm = parseFloat(w.dist);
        (w.pois || []).forEach(function(p) {
            var d = PT[p.type] || PT.view;
            var xi = sx((p.km/mxKm) * (pts.length-1));
            var yi = H - PAD.b - ((p.elev-mn)/rng) * (H-PAD.t-PAD.b);
            ctx.strokeStyle = d.color+'66'; ctx.lineWidth = 1; ctx.setLineDash([2,3]);
            ctx.beginPath(); ctx.moveTo(xi, yi+5); ctx.lineTo(xi, H-PAD.b); ctx.stroke(); ctx.setLineDash([]);
            ctx.beginPath(); ctx.arc(xi, yi, 4.5, 0, Math.PI*2);
            ctx.fillStyle = d.color; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke();
        });
        ctx.fillStyle = '#9ca3af'; ctx.font = '10px system-ui';
        ctx.textAlign = 'right'; ctx.fillText(mx+'m', PAD.l-4, PAD.t+5); ctx.fillText(mn+'m', PAD.l-4, H-PAD.b+4);
        ctx.textAlign = 'left'; ctx.fillText('0km', PAD.l, H-8);
        ctx.textAlign = 'right'; ctx.fillText(w.dist+'km', W-PAD.r, H-8);
        attachScrubber(w);
    }, 320);
}

function attachScrubber(w) {
    var wr = document.getElementById('elev-wrap');
    var fresh = wr.cloneNode(true); wr.parentNode.replaceChild(fresh, wr);
    var nwr = document.getElementById('elev-wrap');
    var ln = document.getElementById('scrub-line'), hd = document.getElementById('scrub-head'), tp = document.getElementById('scrub-tip');
    function getFrac(e) { var r = nwr.getBoundingClientRect(), cx = (e.touches ? e.touches[0].clientX : e.clientX) - r.left; return Math.max(0, Math.min(1, (cx-PAD.l)/(r.width-PAD.l-PAD.r))); }
    function update(e) {
        var frac = getFrac(e), W = nwr.clientWidth, H = nwr.clientHeight;
        var px = PAD.l + frac * (W-PAD.l-PAD.r);
        ln.style.cssText = 'position:absolute;top:0;bottom:0;left:' + px + 'px;width:1px;background:var(--a);pointer-events:none;display:block';
        var pts = w.elev, mn2 = Math.min.apply(null,pts), rng2 = Math.max.apply(null,pts) - mn2 || 1;
        var elev = pts[Math.min(Math.round(frac*(pts.length-1)), pts.length-1)];
        var hy = PAD.t + (1-(elev-mn2)/rng2) * (H-PAD.t-PAD.b);
        hd.style.cssText = 'position:absolute;width:12px;height:12px;border-radius:50%;background:var(--a);border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.3);left:' + px + 'px;top:' + hy + 'px;transform:translate(-50%,-50%);pointer-events:none;display:block';
        var km = (frac * parseFloat(w.dist)).toFixed(1);
        tp.style.cssText = 'position:absolute;bottom:28px;left:' + px + 'px;background:rgba(15,15,15,.82);color:#fff;font-size:11px;padding:3px 8px;border-radius:5px;pointer-events:none;white-space:nowrap;transform:translateX(-50%);display:block';
        tp.textContent = km + ' km · ' + elev + ' m';
        placeWalker(frac, w);
    }
    function hide() { ln.style.display='none'; hd.style.display='none'; tp.style.display='none'; if (walkerMarker) { map.removeLayer(walkerMarker); walkerMarker=null; } }
    nwr.addEventListener('mousemove', update);
    nwr.addEventListener('mouseleave', hide);
    nwr.addEventListener('touchstart', function(e) { update(e); }, { passive: true });
    nwr.addEventListener('touchmove', function(e) { update(e); }, { passive: true });
    nwr.addEventListener('touchend', hide);
}

function hideElev() {
    document.getElementById('elev-wrap').classList.remove('open');
    document.getElementById('poi-legend').classList.remove('show');
}
