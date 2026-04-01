/* ── User profile overlay ── */
function openProfile(uid) {
    var u = USERS[uid]; if (!u) return;
    var av = document.getElementById('pa-av');
    av.textContent = u.emoji;
    av.style.cssText = 'background:' + u.color + '22;color:' + u.color + ';width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:20px;margin-bottom:7px';
    document.getElementById('pa-name').textContent = u.name;
    document.getElementById('pa-bio').textContent = u.bio;
    document.getElementById('pa-stats').innerHTML =
        '<div class="ps"><div class="ps-val">' + u.walks + '</div><div class="ps-lbl">路線</div></div>' +
        '<div class="ps"><div class="ps-val">' + u.reports + '</div><div class="ps-lbl">回報</div></div>' +
        '<div class="ps"><div class="ps-val">' + u.gpxCount + '</div><div class="ps-lbl">GPX</div></div>';
    var rHtml = '';
    (u.rd || []).forEach(function(r) {
        rHtml += '<div class="pr-item"><div class="pr-ic">' + r.type.split(' ')[0] + '</div><div class="pr-body"><div class="pr-walk">' + r.walk + '</div><div>' + r.type + ' · ' + r.poi + '</div><div class="pr-date">' + r.date + '</div></div><div class="pr-st" style="background:' + r.sBg + ';color:' + r.sC + '">' + r.status + '</div></div>';
    });
    document.getElementById('pa-reports').innerHTML = rHtml || '<div style="font-size:12px;color:var(--gray)">無公開回報</div>';
    var gHtml = '';
    for (var i = 0; i < u.gpxCount; i++) {
        gHtml += '<div class="pr-item"><div class="pr-ic">🗺</div><div class="pr-body"><div style="font-size:12px;font-weight:600">GPX #' + (i+1) + '</div><div style="font-size:11px;color:var(--gray)">2024-0' + (i+2) + '-' + (10+i*3) + '</div></div><button class="btn" style="font-size:10px;padding:2px 6px">查看</button></div>';
    }
    document.getElementById('pa-gpx').innerHTML = gHtml;
    document.getElementById('profile-overlay').classList.add('open');
}

function closeProfile(e) {
    if (e.target === document.getElementById('profile-overlay')) closeProfileDirect();
}

function closeProfileDirect() {
    document.getElementById('profile-overlay').classList.remove('open');
}
