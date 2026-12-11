const form = document.getElementById('topic-search');
const query = document.getElementById('topic-query');
const status = document.getElementById('search-status');
const topics = [...document.querySelectorAll('#topic-list li')];

function filterTopics() {
  const terms = query.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  let visible = 0;

  for (const topic of topics) {
    const text = `${topic.textContent} ${topic.dataset.keywords || ''}`.toLowerCase();
    const matches = terms.every(term => text.includes(term));
    topic.hidden = !matches;
    if (matches) visible += 1;
  }

  status.textContent = visible === 1 ? '1 topic found.' : `${visible} topics found.`;
}

form.addEventListener('submit', event => event.preventDefault());
query.addEventListener('input', filterTopics);
filterTopics();
form.hidden = false;
