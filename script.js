// 방명록: 이 브라우저의 localStorage에 저장 (새로고침해도 유지)
const KEY = 'portfolio-guestbook';
const form = document.getElementById('gbForm');
const nameEl = document.getElementById('gbName');
const msgEl = document.getElementById('gbMsg');
const list = document.getElementById('gbList');
const count = document.getElementById('gbCount');
const total = document.getElementById('gbTotal');
const pad = (n) => String(n).padStart(2, '0');
const fmtDate = (t) => {
  const d = new Date(t);
  return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
const save = (items) => localStorage.setItem(KEY, JSON.stringify(items));

function render() {
  const items = load();
  list.innerHTML = '';
  if (total) total.textContent = `${items.length}개의 기록`;
  if (!items.length) {
    const li = document.createElement('li');
    li.className = 'gb-empty';
    li.textContent = '아직 방명록이 없어요. 첫 번째 소감을 남겨 주세요! ✍️';
    list.appendChild(li);
    return;
  }
  items.forEach((it) => {
    const li = document.createElement('li');
    li.className = 'gb-item';

    const head = document.createElement('div');
    head.className = 'gb-head';
    const name = document.createElement('span');
    name.className = 'gb-name';
    name.textContent = it.name;
    const date = document.createElement('time');
    date.className = 'gb-date';
    if (!isNaN(new Date(it.time))) {
      date.dateTime = new Date(it.time).toISOString();
      date.textContent = fmtDate(it.time);
    }
    const del = document.createElement('button');
    del.className = 'gb-del';
    del.type = 'button';
    del.textContent = '삭제';
    del.addEventListener('click', () => {
      if (confirm('이 글을 삭제할까요?')) { save(load().filter((x) => x.time !== it.time)); render(); }
    });
    head.append(name, date, del);

    const msg = document.createElement('p');
    msg.className = 'gb-msg';
    msg.textContent = it.msg;

    li.append(head, msg);
    list.appendChild(li);
  });
}

msgEl.addEventListener('input', () => { count.textContent = msgEl.value.length; });

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = nameEl.value.trim();
  const msg = msgEl.value.trim();
  if (!name || !msg) return;
  const items = load();
  items.unshift({ name, msg, time: Date.now() });
  save(items);
  msgEl.value = '';
  count.textContent = '0';
  render();
});

render();
