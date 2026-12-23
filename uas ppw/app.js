const STORAGE_KEY = 'labkom_tipe_e_submissions';
let activeCategory = 'Semua';

const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('searchInput');
const cards = document.querySelectorAll('.card');
const topikSelect = document.getElementById('topik');
const form = document.getElementById('minatForm');
const alertBox = document.getElementById('alertBox');
const historyList = document.getElementById('historyList');

function applyFilters() {
  const keyword = searchInput.value.trim().toLowerCase();

  cards.forEach((card) => {
    const catMatch = activeCategory === 'Semua' || card.dataset.category === activeCategory;
    const textMatch = card.textContent.toLowerCase().includes(keyword);
    card.classList.toggle('hidden', !(catMatch && textMatch));
  });
}

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    activeCategory = btn.dataset.filter;
    filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
    applyFilters();
  });
});

searchInput.addEventListener('input', applyFilters);

document.querySelectorAll('[data-select-topic]').forEach((btn) => {
  btn.addEventListener('click', () => {
    topikSelect.value = btn.dataset.selectTopic;
    document.getElementById('form-section').scrollIntoView({ behavior: 'smooth' });
  });
});

function renderHistory() {
  const items = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  if (!items.length) {
    historyList.innerHTML = '<li>Belum ada pengajuan tersimpan.</li>';
    return;
  }

  historyList.innerHTML = items
    .map(
      (item) =>
        `<li><strong>${item.nama}</strong> (${item.email}) — <em>${item.topik}</em>: ${item.pesan}</li>`
    )
    .join('');
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const nama = document.getElementById('nama').value.trim();
  const email = document.getElementById('email').value.trim();
  const topik = topikSelect.value;
  const pesan = document.getElementById('pesan').value.trim();

  if (!nama || !email.includes('@') || !pesan) {
    alertBox.className = 'alert err';
    alertBox.textContent = 'Mohon lengkapi nama, email valid, dan pesan sebelum mengirim.';
    return;
  }

  const items = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  items.unshift({ nama, email, topik, pesan });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, 5)));

  alertBox.className = 'alert ok';
  alertBox.textContent = `Terkirim: permintaan ${topik} atas nama ${nama} sudah dicatat.`;
  form.reset();
  renderHistory();
});

renderHistory();