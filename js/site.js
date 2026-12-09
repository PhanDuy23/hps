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
  var submitBtn = quoteForm.querySelector('button');

  // Không backend: mở chat Zalo + copy nội dung để khách dán gửi
  var ZALO_CHAT_URL = 'https://zalo.me/0332553991';

  var requiredLabels = {
    fullName: 'họ tên',
    phone: 'số điện thoại hợp lệ',
    cargoType: 'loại hàng'
  };

  function buildZaloMessage(formValues) {
    var lines = [
      'Xin chào HPS 666, em cần báo giá vận chuyển TQ – VN:',
      '',
      '• Họ tên: ' + formValues.fullName,
      '• SĐT / Zalo: ' + formValues.phone,
      '• Loại hàng: ' + formValues.cargoType
    ];
    if (formValues.weightKg) lines.push('• Khối lượng: ' + formValues.weightKg + ' kg');
    if (formValues.volumeM3) lines.push('• Số khối: ' + formValues.volumeM3 + ' m³');
    if (formValues.originCn) lines.push('• Điểm đi (TQ): ' + formValues.originCn);
    if (formValues.destVn) lines.push('• Điểm đến (VN): ' + formValues.destVn);
    if (formValues.note) lines.push('• Ghi chú: ' + formValues.note);
    return lines.join('\n');
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.left = '-9999px';
      document.body.appendChild(area);
      area.select();
      try {
        if (!document.execCommand('copy')) throw new Error('copy failed');
        resolve();
      } catch (err) {
        reject(err);
      } finally {
        document.body.removeChild(area);
      }
    });
  }

  quoteForm.addEventListener('submit', function (event) {
    event.preventDefault();
    statusEl.className = 'form-status';
    statusEl.textContent = '';

    var formValues = {};
    new FormData(quoteForm).forEach(function (value, key) {
      formValues[key] = String(value).trim();
    });

    // Honeypot: bỏ qua bot điền field ẩn
    if (formValues.website) return;

    var invalidFields = [];
    quoteForm.querySelectorAll('.is-invalid').forEach(function (el) {
      el.classList.remove('is-invalid');
    });

    if (!formValues.fullName) invalidFields.push('fullName');
    if (!/^(\+?84|0)\d{8,10}$/.test((formValues.phone || '').replace(/[\s.\-]/g, ''))) {
      invalidFields.push('phone');
    }
    if (!formValues.cargoType) invalidFields.push('cargoType');

    if (invalidFields.length) {
      invalidFields.forEach(function (fieldName) {
        quoteForm.elements[fieldName].classList.add('is-invalid');
      });
      quoteForm.elements[invalidFields[0]].focus();
      statusEl.className = 'form-status is-error';
      statusEl.textContent =
        'Vui lòng nhập ' +
        invalidFields.map(function (name) { return requiredLabels[name]; }).join(', ') +
        '.';
      return;
    }

    var message = buildZaloMessage(formValues);
    submitBtn.disabled = true;
    submitBtn.textContent = 'Đang mở Zalo…';

    copyText(message)
      .then(function () {
        window.open(ZALO_CHAT_URL, '_blank', 'noopener,noreferrer');
        quoteForm.reset();
        statusEl.className = 'form-status is-success';
        statusEl.textContent =
          '✓ Đã mở Zalo và copy sẵn nội dung. Anh/chị dán (Ctrl+V) rồi gửi giúp em.';
      })
      .catch(function () {
        window.open(ZALO_CHAT_URL, '_blank', 'noopener,noreferrer');
        statusEl.className = 'form-status is-error';
        statusEl.textContent =
          'Đã mở Zalo. Không copy được tự động — anh/chị gửi lại thông tin trên form giúp em.';
      })
      .then(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Gửi yêu cầu báo giá';
      });
  });
})();