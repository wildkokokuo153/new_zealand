/* ── Nav filter handlers ── */
function setType(el, v) {
    typeF = v;
    document.querySelectorAll('.chip').forEach(function(c) { c.classList.remove('on'); });
    el.classList.add('on');
    applyFilters();
}

function applyFilters() {
    renderList();
    renderWalkMarkers();
}
