/* EduTech Roadmaps Filter JS */
let currentCategory = 'all';

function filterCategory(category, element) {
  currentCategory = category;
  document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
  element.classList.add('active');
  filterRoadmaps();
}

function filterRoadmaps() {
  const searchInput = document.getElementById('roadmapSearch');
  if (!searchInput) return;
  
  const query = searchInput.value.toLowerCase().trim();
  const cards = document.querySelectorAll('.roadmap-card');
  let visibleCount = 0;

  cards.forEach(card => {
    const category = card.getAttribute('data-category');
    const keywords = card.getAttribute('data-keywords').toLowerCase();
    const title = card.querySelector('h2').innerText.toLowerCase();

    const matchesCategory = (currentCategory === 'all' || category === currentCategory);
    const matchesSearch = query === '' || keywords.includes(query) || title.includes(query);

    if (matchesCategory && matchesSearch) {
      card.style.display = 'flex';
      visibleCount++;
    } else {
      card.style.display = 'none';
    }
  });

  const noResults = document.getElementById('noResults');
  if (noResults) {
    noResults.style.display = (visibleCount === 0) ? 'block' : 'none';
  }
}
