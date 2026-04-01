/* ── Disclaimer modal ── */
var _disclaimerCb = null;

function showDisclaimer(mode, cb) {
    _disclaimerCb = cb;
    var isDl = mode === 'download';
    document.getElementById('disc-title').textContent = isDl ? '下載官方 GPX 免責聲明' : '社群 GPX 免責聲明';
    document.getElementById('disc-body').innerHTML = isDl
        ? '<p>本 GPX 檔案由 <strong>NZ Great Walks</strong> 原型示意資料產生，<strong>僅供參考</strong>，不保證路線精確性。</p><ul><li>實際地形與標示以 <strong>DOC（紐西蘭保育部）</strong> 官方資料為準。</li><li>山區天氣多變，請於出發前查閱最新天氣及路況公告。</li><li>本平台對因使用本 GPX 資料所導致的任何損失、傷亡或財產損害<strong>概不負責</strong>。</li><li>請確保個人具備充足體能、裝備及緊急應變能力。</li></ul><p style="margin-top:8px;font-weight:600;color:var(--r)">繼續下載即表示您已閱讀並同意上述聲明。</p>'
        : '<p>以下 GPX 路線由<strong>社群使用者自行上傳</strong>，本平台<strong>不對其準確性或安全性作任何保證</strong>。</p><ul><li>社群 GPX 可能含有記錄錯誤、設備漂移或非官方繞行路線。</li><li>請勿單獨依賴社群 GPX 進行導航，應搭配官方地圖使用。</li><li>本平台對因使用社群 GPX 所導致的任何損失<strong>概不負責</strong>。</li><li>下載後請自行評估路線風險，並告知緊急聯絡人行程計劃。</li></ul><p style="margin-top:8px;font-weight:600;color:var(--r)">繼續即表示您已閱讀並同意上述聲明。</p>';
    document.getElementById('disc-overlay').classList.add('open');
}

function confirmDisclaimer() {
    document.getElementById('disc-overlay').classList.remove('open');
    if (_disclaimerCb) { _disclaimerCb(); _disclaimerCb = null; }
}

function cancelDisclaimer() {
    document.getElementById('disc-overlay').classList.remove('open');
    _disclaimerCb = null;
}
