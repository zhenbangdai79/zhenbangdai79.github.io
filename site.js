(() => {
  const data = window.siteData;
  const byId = (id) => document.getElementById(id);
  const text = (value) => document.createTextNode(value);
  const make = (tag, className, content) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content) element.append(content);
    return element;
  };

  const setText = (id, value) => { const element = byId(id); if (element) element.textContent = value; };
  setText("group-name", data.groupName);
  setText("footer-group-name", data.groupName);
  setText("footer-short-name", data.shortName);
  ["department-name", "footer-department"].forEach((id) => setText(id, data.department));
  const heroKicker = byId("hero-kicker");
  if (heroKicker) {
    heroKicker.textContent = data.hero.kicker;
    heroKicker.hidden = !data.hero.kicker;
  }
  setText("hero-title", data.hero.title);
  setText("hero-description", data.hero.description);
  setText("year", new Date().getFullYear());

  const navigation = [["Home", "index.html", "home"], ["News", "news.html", "news"], ["Research", "research.html", "research"], ["People", "people.html", "people"], ["Publications", "publications.html", "publications"], ["Resources", "resources.html", "resources"], ["Openings", "openings.html", "openings"]];
  navigation.forEach(([label, href, page]) => {
    const link = make("a", "", text(label));
    link.href = href;
    if (document.body.dataset.page === page) link.setAttribute("aria-current", "page");
    byId("site-nav").append(link);
  });

  const newsList = byId("news-list");
  data.news.forEach((item) => {
    const article = make("article", "news-item");
    article.append(make("time", "", text(item.date)));
    const content = make("div");
    content.append(make("h3", "", text(item.title)), make("p", "", text(item.text)));
    if (item.link) {
      const link = make("a", "text-link news-link", text(item.link.label));
      link.href = item.link.href;
      content.append(link);
    }
    article.append(content);
    if (newsList) newsList.append(article);
  });

  const researchGrid = byId("research-grid");
  data.research.forEach((item) => {
    const card = make("article", "research-card");
    if (item.figure) {
      const figure = make("figure", "research-figure");
      const image = document.createElement("img");
      image.src = item.figure.src;
      image.alt = item.figure.alt;
      image.loading = "lazy";
      figure.append(image, make("figcaption", "", text(item.figure.caption)));
      card.append(figure);
    }
    card.append(make("h3", "", text(item.title)), make("p", "", text(item.text)));
    if (researchGrid) researchGrid.append(card);
  });

  const piProfile = byId("pi-profile");
  const groupMembers = byId("group-members");
  const memberGroups = [
    ["postdocs", "Postdoctoral researchers"],
    ["graduates", "Graduate students"],
    ["undergraduates", "Undergraduate students"]
  ];
  const memberGrids = new Map();
  if (groupMembers) {
    memberGroups.forEach(([key, label]) => {
      const hasMembers = data.people.some((person) => person.role !== "Principal Investigator" && person.memberGroup === key);
      if (!hasMembers) return;
      const section = make("section", "member-group");
      section.append(make("h3", "member-group-heading", text(label)));
      const grid = make("div", "group-members-grid");
      section.append(grid);
      groupMembers.append(section);
      memberGrids.set(key, grid);
    });
  }
  data.people.forEach((person) => {
    const isPi = person.role === "Principal Investigator";
    const article = make("article", isPi ? "pi-card" : "person-card");
    if (person.image) {
      const image = document.createElement("img");
      image.className = "person-photo";
      image.src = person.image;
      image.alt = person.imageAlt || `Profile portrait for ${person.name}`;
      image.loading = "lazy";
      article.append(image);
    } else {
      article.append(make("div", "avatar", text(person.initials)));
    }
    const details = make("div");
    details.append(make("h3", "", text(person.name)), make("p", "person-role", text(person.role)), make("p", "", text(person.bio)));
    if (person.emails?.length) {
      const contact = make("p", "person-contact");
      person.emails.forEach((email, index) => {
        if (index) contact.append(document.createElement("br"));
        const link = make("a", "inline-email", text(email));
        link.href = `mailto:${email}`;
        contact.append(link);
      });
      details.append(contact);
    }
    if (person.cv) {
      const cv = make("p", "person-cv");
      const link = make("a", "inline-email", text(person.cv.label));
      link.href = person.cv.file;
      link.target = "_blank";
      link.rel = "noreferrer";
      cv.append(link);
      details.append(cv);
    }
    article.append(details);
    if (isPi && piProfile) piProfile.append(article);
    if (!isPi && memberGrids.has(person.memberGroup)) memberGrids.get(person.memberGroup).append(article);
  });

  const publicationList = byId("publication-list");
  data.publications.forEach((item) => {
    const row = make("li", "publication");
    row.append(make("time", "", text(item.year)));
    const details = make("div");
    const link = make("a", "publication-title", text(item.title));
    link.href = item.link;
    if (item.link !== "#") { link.target = "_blank"; link.rel = "noreferrer"; }
    details.append(link, make("p", "", text(item.authors)), make("em", "", text(item.venue)));
    const pdf = make(item.pdf ? "a" : "span", "publication-pdf", text(item.pdf ? "[PDF]" : "[PDF forthcoming]"));
    if (item.pdf) { pdf.href = item.pdf; pdf.setAttribute("download", ""); }
    details.append(pdf);
    row.append(details);
    if (publicationList) publicationList.append(row);
  });

  const resourceGroups = byId("resource-groups");
  if (resourceGroups) {
    const resourceCategories = ["Notes", "Books", "Software"];
    resourceCategories.forEach((category) => {
      const section = make("section", "resource-group");
      section.append(make("h2", "resource-group-heading", text(category)));
      const list = make("div", "resources-list");
      const entries = data.resources.filter((item) => item.category === category);
      if (!entries.length) list.append(make("p", "resource-empty", text(`No ${category.toLowerCase()} have been published yet.`)));
      entries.forEach((item) => {
      const article = make("article", "resource-item");
      article.append(make("span", "resource-type", text(item.type)));
      const details = make("div");
      const file = make("a", "resource-title", text(item.title));
      const href = item.file || item.url;
      const isLocalFile = Boolean(item.file);
      file.href = href;
      if (isLocalFile) file.setAttribute("download", "");
      else { file.target = "_blank"; file.rel = "noreferrer"; }
      details.append(file, make("p", "", text(item.description)));
      article.append(details, make("a", "resource-download", text(isLocalFile ? "Download ↓" : "Visit ↗")));
      article.lastChild.href = href;
      if (isLocalFile) article.lastChild.setAttribute("download", "");
      else { article.lastChild.target = "_blank"; article.lastChild.rel = "noreferrer"; }
        list.append(article);
      });
      section.append(list);
      resourceGroups.append(section);
    });
  }

  const scholar = byId("scholar-link");
  if (scholar) scholar.href = data.scholarUrl;
  const openingsCopy = byId("openings-copy");
  if (openingsCopy) {
    const emailPattern = /[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g;
    let cursor = 0;
    for (const match of data.openings.copy.matchAll(emailPattern)) {
      openingsCopy.append(text(data.openings.copy.slice(cursor, match.index)));
      const email = make("a", "inline-email", text(match[0]));
      email.href = `mailto:${match[0]}`;
      openingsCopy.append(email);
      cursor = match.index + match[0].length;
    }
    openingsCopy.append(text(data.openings.copy.slice(cursor)));
  }
  const openingsLink = byId("openings-link");
  if (openingsLink) openingsLink.href = `mailto:${data.openings.email}`;
  const menuButton = document.querySelector(".menu-button");
  const nav = byId("site-nav");
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
  nav.addEventListener("click", () => { nav.classList.remove("open"); menuButton.setAttribute("aria-expanded", "false"); });
})();
