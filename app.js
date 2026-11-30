const list = document.getElementById('project-list');
for (const project of window.portfolioProjects || []) {
  const card = document.createElement('article');
  card.className = 'work-card';
  const tag = document.createElement('p');
  tag.className = 'work-tag'; tag.textContent = project.tag;
  const title = document.createElement('h3'); title.textContent = project.title;
  const description = document.createElement('p');
  description.className = 'work-description'; description.textContent = project.description;
  card.append(tag, title, description);
  if (project.status) {
    const status = document.createElement('p');
    status.className = 'work-status'; status.textContent = project.status; card.append(status);
  }
  if (project.tech.length) {
    const tech = document.createElement('ul'); tech.className = 'tech-list'; tech.setAttribute('aria-label', 'Technologies');
    for (const name of project.tech) { const chip = document.createElement('li'); chip.textContent = name; tech.append(chip); }
    card.append(tech);
  }
  if (project.links?.length) {
    const links = document.createElement('div'); links.className = 'work-links';
    for (const [label, url] of project.links) {
      const link = document.createElement('a'); link.href = url; link.textContent = label;
      link.target = '_blank'; link.rel = 'noopener noreferrer'; links.append(link);
    }
    card.append(links);
  }
  list.append(card);
}
