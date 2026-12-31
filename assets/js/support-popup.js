// Shown when a reader follows a link to a patch post. Coffee is optional:
// the blog link stays one click away, and without this script links work as usual.
(function () {
  var SUPPORT = 'https://litt.ly/hanmaru';
  var POST = /^https:\/\/hanmarus\.tistory\.com\/\d+/;
  var HIDE = 'hanmaru-support-popup-hidden';
  if (typeof HTMLDialogElement !== 'function') return;

  function hiddenToday() {
    try { return localStorage.getItem(HIDE) === new Date().toDateString(); } catch (e) { return false; }
  }

  var dialog, go, skip;
  function build() {
    var style = document.createElement('style');
    style.textContent =
      '.support-popup{box-sizing:border-box;width:min(440px,calc(100vw - 32px));padding:28px 24px 20px;border:1px solid #4a5470;border-radius:16px;background:#1b2233;color:#eef1f7;text-align:center;word-break:keep-all;line-height:1.7}' +
      '.support-popup::backdrop{background:rgba(5,8,15,.72)}' +
      '.support-popup h2{margin:0 0 12px;padding:0;border:0;font-size:20px;line-height:1.4;color:#fff}' +
      '.support-popup p{margin:0 0 12px;font-size:14.5px;color:#cfd6e6}' +
      '.support-popup a{display:block;margin-top:10px;padding:13px 16px;border-radius:10px;font-weight:800;font-size:15px;text-decoration:none}' +
      '.support-popup .sp-coffee{background:#ffdd00;color:#1b1b1b}' +
      '.support-popup .sp-go{border:1px solid #6b769a;color:#eef1f7}' +
      '.support-popup label{display:inline-flex;gap:6px;align-items:center;margin-top:14px;font-size:12.5px;color:#9aa4bd;cursor:pointer}' +
      '.support-popup .sp-close{position:absolute;top:8px;right:10px;border:0;background:none;color:#9aa4bd;font-size:22px;line-height:1;cursor:pointer}';
    document.head.appendChild(style);

    dialog = document.createElement('dialog');
    dialog.className = 'support-popup';
    dialog.setAttribute('aria-labelledby', 'support-popup-title');
    dialog.innerHTML =
      '<button type="button" class="sp-close" aria-label="닫기">×</button>' +
      '<h2 id="support-popup-title">한글 패치를 찾아 주셔서 감사합니다</h2>' +
      '<p>패치는 누구나 무료로 받으실 수 있습니다.</p>' +
      '<p>괜찮으시다면 커피 한 잔으로 응원해 주세요. 후원해 주신 커피값은 다음 한글 패치를 만드는 데 쓰겠습니다. 후원하지 않으셔도 괜찮습니다.</p>' +
      '<a class="sp-coffee" target="_blank" rel="noopener noreferrer">☕ 커피 한 잔 후원하기</a>' +
      '<a class="sp-go" target="_blank" rel="noopener noreferrer">티스토리로 바로 가기 ↗</a>' +
      '<label><input type="checkbox"> 오늘은 그만 보기</label>';
    document.body.appendChild(dialog);

    go = dialog.querySelector('.sp-go');
    skip = dialog.querySelector('input');
    var coffee = dialog.querySelector('.sp-coffee');
    coffee.href = SUPPORT;
    dialog.querySelector('.sp-close').addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (e) { if (e.target === dialog) {
      var r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
    } });
    // the popup stays open after the coffee link, so the reader can still go on to the post
    go.addEventListener('click', function () { setTimeout(function () { dialog.close(); }, 0); });
    skip.addEventListener('change', function () {
      try {
        if (skip.checked) localStorage.setItem(HIDE, new Date().toDateString());
        else localStorage.removeItem(HIDE);
      } catch (e) {}
    });
  }

  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('a[href]');
    if (!link || !POST.test(link.href) || (dialog && dialog.contains(link))) return;
    if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || hiddenToday()) return;
    e.preventDefault();
    if (!dialog) build();
    go.href = link.href;
    skip.checked = false;
    dialog.showModal();
  });
})();
