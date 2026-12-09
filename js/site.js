(function () {
  'use strict';

  var headerEl = document.querySelector('.site-header');
  var menuToggleEl = document.querySelector('.menu-toggle');
  menuToggleEl.addEventListener('click', function () {
    var isOpen = headerEl.classList.toggle('is-open');
    menuToggleEl.setAttribute('aria-expanded', isOpen);
  });
  document.querySelectorAll('.menu a').forEach(function (link) {
    link.addEventListener('click', function () {
      headerEl.classList.remove('is-open');
      menuToggleEl.setAttribute('aria-expanded', false);
    });
  });

  var quoteForm = document.getElementById('quote-form');
  if (!quoteForm) return;

  var statusEl = quoteForm.querySelector('.form-status');
  var previewEl = document.getElementById('quote-message-preview');
  var previewTextEl = document.getElementById('quote-message-text');
  var copyAgainBtn = document.getElementById('quote-copy-again');
  var toastEl = document.getElementById('toast');
  var toastTimer;

  var ZALO_CHAT_URL = 'https://zalo.me/0332553991';

  var fieldLines = [
    ['phone', 'SĐT / Zalo'],
    ['cargoType', 'Loại hàng'],
    ['weightKg', 'Khối lượng', ' kg'],
    ['volumeM3', 'Số khối', ' m³'],
    ['originCn', 'Điểm đi (TQ)'],
    ['destVn', 'Điểm đến (VN)'],
    ['note', 'Ghi chú']
  ];

  function buildZaloMessage(formValues) {
    var lines = ['Xin chào HPS 666, tôi cần báo giá vận chuyển TQ – VN.'];
    var details = [];
    fieldLines.forEach(function (field) {
      var value = formValues[field[0]];
      if (!value) return;
      details.push('• ' + field[1] + ': ' + value + (field[2] || ''));
    });
    if (details.length) {
      lines.push('');
      lines = lines.concat(details);
    }
    return lines.join('\n');
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, 3200);
  }

  function copyTextSync(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;padding:0;border:0;opacity:0;';
    document.body.appendChild(area);
    area.focus();
    area.select();
    area.setSelectionRange(0, text.length);
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  function showMessagePreview(message) {
    if (!previewEl || !previewTextEl) return;
    previewTextEl.value = message;
    previewEl.hidden = false;
  }

  if (copyAgainBtn && previewTextEl) {
    copyAgainBtn.addEventListener('click', function () {
      var text = previewTextEl.value;
      if (copyTextSync(text)) {
        showToast('Đã copy lại — dán vào Zalo');
        previewTextEl.focus();
        previewTextEl.select();
      } else {
        previewTextEl.focus();
        previewTextEl.select();
        showToast('Chọn text rồi Ctrl+C');
      }
    });
  }

  quoteForm.addEventListener('submit', function (event) {
    event.preventDefault();
    statusEl.className = 'form-status';
    statusEl.textContent = '';
    if (previewEl) previewEl.hidden = true;

    var formValues = {};
    new FormData(quoteForm).forEach(function (value, key) {
      formValues[key] = String(value).trim();
    });

    // Honeypot
    if (formValues.website) return;

    var message = buildZaloMessage(formValues);
    var copied = copyTextSync(message);
    showMessagePreview(message);
    window.open(ZALO_CHAT_URL, '_blank', 'noopener,noreferrer');

    if (copied) {
      statusEl.className = 'form-status is-success';
      statusEl.textContent =
        '✓ Đã mở Zalo và copy sẵn nội dung. Dán (Ctrl+V / giữ để dán) rồi gửi.';
      showToast('Đã copy — dán vào Zalo');
    } else {
      statusEl.className = 'form-status is-error';
      statusEl.textContent =
        'Đã mở Zalo. Dùng ô bên dưới → Copy lại hoặc Ctrl+C rồi dán.';
      showToast('Copy tay từ ô bên dưới');
    }
  });
})();
