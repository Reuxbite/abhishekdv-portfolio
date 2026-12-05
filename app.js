for (const project of window.portfolioProjects || []) {
  const card = document.createElement('article');
  card.className = project.highlight ? 'work-card' : 'project-row';
  const title = document.createElement('h4');
  const primary = project.links?.find(([, url]) => url.startsWith('#')) || project.links?.[0];
  const titleContent = primary ? document.createElement('a') : document.createElement('span');
  if (primary) {
    titleContent.href = primary[1];
    if (/^https?:\/\//i.test(primary[1])) { titleContent.target = '_blank'; titleContent.rel = 'noopener noreferrer'; }
  }
  if (project.title === 'm33') {
    const logo = document.createElement('img');
    logo.src = 'images/m33-instagram-logo.jpg'; logo.alt = '';
    logo.className = 'm33-logo project-inline-logo'; logo.width = 28; logo.height = 28;
    titleContent.append(logo);
  }
  titleContent.append(document.createTextNode(project.title));
  title.append(titleContent);
  const description = document.createElement('p');
  description.className = 'work-description'; description.textContent = project.description;
  card.append(title, description);
  if (project.proof) {
    description.append(document.createTextNode(' ' + project.proof));
  }
  if (project.links?.length) {
    description.append(document.createTextNode(' — '));
    project.links.forEach(([label, url], index) => {
      if (index) description.append(document.createTextNode(' · '));
      const link = document.createElement('a'); link.href = url; link.textContent = label;
      if (/^https?:\/\//i.test(url)) { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
      description.append(link);
    });
  }
  if (project.image) {
    const figure = document.createElement('figure'); figure.className = 'rover-photo';
    const image = document.createElement('img'); image.src = project.image.src; image.alt = project.image.alt;
    image.width = project.image.width; image.height = project.image.height; image.loading = 'lazy';
    const caption = document.createElement('figcaption'); caption.textContent = project.image.caption;
    figure.append(image, caption); card.append(figure);
  }
  document.getElementById(project.highlight ? 'project-highlights' : 'project-more').append(card);
}
