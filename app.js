for (const project of window.portfolioProjects || []) {
  const card = document.createElement('article');
  card.className = project.highlight ? 'work-card' : 'project-row';
  if (project.tag) {
    const tag = document.createElement('p'); tag.className = 'work-tag'; tag.textContent = project.tag; card.append(tag);
  }
  const title = document.createElement('h4');
  if (project.title === 'm33') {
    const logo = document.createElement('img');
    logo.src = 'images/m33-instagram-logo.jpg'; logo.alt = 'm33';
    logo.className = 'm33-logo m33-logo-card'; logo.width = 88; logo.height = 88;
    title.append(logo);
  } else {
    title.textContent = project.title;
  }
  const description = document.createElement('p');
  description.className = 'work-description'; description.textContent = project.description;
  card.append(title, description);
  if (project.proof) {
    const proof = document.createElement('p');
    proof.className = 'work-status'; proof.textContent = project.proof; card.append(proof);
  }
  if (project.links?.length) {
    const links = document.createElement('div'); links.className = 'work-links';
    for (const [label, url] of project.links) {
      const link = document.createElement('a'); link.href = url; link.textContent = label;
      if (!url.startsWith('#')) { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
      links.append(link);
    }
    card.append(links);
  }
  document.getElementById(project.highlight ? 'project-highlights' : 'project-more').append(card);
}
