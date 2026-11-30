const projectGrid = document.getElementById("project-grid");
const projectTemplate = document.getElementById("project-card-template");
const projectFilters = document.getElementById("project-filters");
const projectCount = document.getElementById("project-count");
const projectDialog = document.getElementById("project-dialog");
const dialogPreview = document.getElementById("dialog-preview");

function fillList(id, values) {
  const items = values.map((value) => {
    const item = document.createElement("li");
    item.textContent = value;
    return item;
  });
  document.getElementById(id).replaceChildren(...items);
}

function showProject(project) {
  document.getElementById("dialog-category").textContent = project.category;
  document.getElementById("dialog-title").textContent = project.title;
  document.getElementById("dialog-description").textContent = project.description;
  fillList("dialog-tools", project.tools);
  fillList("dialog-highlights", project.highlights);

  dialogPreview.hidden = !project.image;
  if (project.image) {
    const image = dialogPreview.querySelector("img");
    image.src = project.image;
    image.alt = `Imagem do projeto ${project.title}`;
    dialogPreview.querySelector("a").href = project.image;
  }

  projectDialog.showModal();
  projectDialog.scrollTop = 0;
}

const cards = portfolioProjects.map((project) => {
  const card = projectTemplate.content.firstElementChild.cloneNode(true);
  card.querySelector(".project-category").textContent = project.category;
  card.querySelector(".project-kind").textContent = project.kind;
  card.querySelector(".project-title").textContent = project.title;
  card.querySelector(".project-description").textContent = project.description;

  const image = card.querySelector("img");
  if (project.image) {
    image.src = project.image;
  } else {
    image.hidden = true;
    card.querySelector(".document-preview").hidden = false;
  }

  const button = card.querySelector("button");
  button.setAttribute("aria-label", `Ver detalhes: ${project.title}`);
  button.addEventListener("click", () => showProject(project));
  projectGrid.append(card);
  return { card, category: project.category };
});

function filterProjects(category) {
  let visibleCount = 0;
  for (const entry of cards) {
    const visible = category === "all" || entry.category === category;
    entry.card.hidden = !visible;
    if (visible) visibleCount++;
  }
  projectCount.textContent = `${visibleCount} de ${cards.length} projetos`;
}

const filterButtons = projectFilters.querySelectorAll("button");
for (const button of filterButtons) {
  button.addEventListener("click", () => {
    for (const filter of filterButtons) {
      filter.setAttribute("aria-pressed", String(filter === button));
    }
    filterProjects(button.dataset.category);
  });
}
filterProjects("all");
projectFilters.hidden = false;

const personalGrid = document.getElementById("personal-grid");
const personalTemplate = document.getElementById("personal-card-template");
for (const project of personalProjects) {
  const card = personalTemplate.content.firstElementChild.cloneNode(true);
  card.querySelector(".project-category").textContent = project.category;
  card.querySelector(".project-title").textContent = project.title;
  card.querySelector(".project-description").textContent = project.description;

  const link = card.querySelector("a");
  link.textContent = project.linkLabel;
  link.href = project.href;
  link.setAttribute("aria-label", `${project.linkLabel}: ${project.title}`);
  personalGrid.append(card);
}
