const statusBox = document.getElementById('status');
let reset, latest = 0;
function selectNumber(node) {
  const range = document.createRange();
  range.selectNodeContents(node);
  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
}
function clearFeedback() {
  document.querySelectorAll('button.done').forEach(button => {
    button.classList.remove('done');
    button.querySelector('span').textContent = 'نسخ';
  });
  statusBox.className = '';
  statusBox.textContent = '';
}
document.querySelectorAll('li button').forEach(button => {
  button.addEventListener('click', async () => {
    const id = ++latest;
    clearTimeout(reset);
    clearFeedback();
    const number = button.closest('li').querySelector('bdi');
    let copied = false;
    try {
      await navigator.clipboard.writeText(number.textContent);
      copied = true;
    } catch {
      if (id !== latest) return;
      selectNumber(number);
      try { copied = document.execCommand('copy'); } catch {}
      if (copied) window.getSelection().removeAllRanges();
    }
    if (id !== latest) return;
    if (copied) {
      button.classList.add('done');
      button.querySelector('span').textContent = 'تم';
      statusBox.textContent = 'تم ' + button.getAttribute('aria-label');
    } else {
      statusBox.className = 'error';
      statusBox.textContent = 'تعذّر النسخ التلقائي. اضغط مطولًا على الرقم واختر «نسخ».';
    }
    reset = setTimeout(clearFeedback, copied ? 1800 : 5000);
  });
});
