(function () {
  "use strict";
  const data = window.SITE_CONTENT;
  const profile = data.profile;
  const navigation = [
    ["papers", "Papers & Talks"],
    ["projects", "Projects"],
    ["notes", "Notes"],
    ["beyond-numbers", "Beyond Numbers", true],
    ["cv", "CV", true]
  ];
  const make = (tag, attrs = {}, children = []) => {
    const el = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (value !== undefined && value !== null && value !== "") el.setAttribute(key, value);
    }
    for (const child of [].concat(children)) {
      if (child !== undefined && child !== null) el.append(child);
    }
    return el;
  };
  const link = (title, href, klass = "") => make("a", {href, class: klass}, title);
  const para = (text, klass = "") => make("p", {class: klass}, text);
  const cvLink = (klass = "") => make("a", {href: profile.cv, target: "_blank", rel: "noopener", class: klass}, "CV");
  const download = (title, href) => make("a", {href, download: href.split("/").pop(), class: "button-link"}, title);
  const container = document.querySelector("main");
  document.title = profile.name;

  const nav = make("nav", {class: "nav", "aria-label": "Main navigation"});
  navigation.forEach(([key, title, secondary]) => {
    const a = key === "cv" ? cvLink("secondary") : link(title, "#" + key, secondary ? "secondary" : "");
    nav.append(a);
  });
  const themeButton = make("button", {type: "button", class: "theme-toggle"});
  const prefersDark = typeof matchMedia === "function" && matchMedia("(prefers-color-scheme: dark)").matches;
  const syncTheme = () => {
    const dark = document.documentElement.dataset.theme === "dark";
    themeButton.textContent = dark ? "Light mode" : "Dark mode";
    themeButton.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    themeButton.setAttribute("aria-pressed", String(dark));
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
  };
  themeButton.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("sz-theme", next); } catch (_) {}
    syncTheme();
  });
  if (!["light", "dark"].includes(document.documentElement.dataset.theme)) {
    document.documentElement.dataset.theme = prefersDark ? "dark" : "light";
  }
  syncTheme();
  nav.append(themeButton);
  document.querySelector("header").append(make("div", {class: "wrap header-inner"}, [
    link(profile.name, "#top", "brand"), nav
  ]));
  const profileLinks = () => {
    const result = [];
    if (profile.email) result.push(link("Email", "mailto:" + profile.email));
    if (profile.github) result.push(link("GitHub", profile.github));
    if (profile.cv) result.push(cvLink());
    return result;
  };
  document.querySelector("footer").append(make("div", {class: "wrap footer-inner"}, [
    make("span", {}, "© " + new Date().getFullYear() + " " + profile.name),
    make("div", {class: "footer-links"}, profileLinks())
  ]));

  function portrait() {
    if (!profile.photo) {
      return make("div", {class: "portrait portrait-placeholder", role: "img", "aria-label": "Portrait placeholder"}, "Portrait");
    }
    const img = make("img", {class: "portrait", src: profile.photo, alt: "Portrait of " + profile.name, width: 190, height: 238});
    img.addEventListener("error", () => {
      img.replaceWith(make("div", {class: "portrait portrait-placeholder"}, "Photo unavailable"));
    });
    return img;
  }
  function home() {
    container.append(make("section", {class: "hero", id: "top"}, [
      portrait(),
      make("div", {}, [
        make("h1", {}, profile.name),
        profile.affiliation ? para(profile.affiliation, "affiliation") : null,
        ...profile.introduction.split(/\n\s*\n/).map(text => para(text, "intro")),
        make("div", {class: "profile-links"}, profileLinks())
      ])
    ]));
    const researchWork = data.papersAndTalks.filter(item => !/^expository\b/i.test(item.type || ""));
    const expositoryWork = data.papersAndTalks.filter(item => /^expository\b/i.test(item.type || ""));
    container.append(indexSection("papers", "Papers & Talks", [
      researchWork.length ? documentGroup("Research", researchWork) : null,
      expositoryWork.length ? documentGroup("Expository", expositoryWork) : null,
      !data.papersAndTalks.length ? para("Papers and talks will be added here.", "empty") : null
    ]));
    container.append(indexSection("projects", "Projects", [
      data.projects.length ? group("Academic projects", data.projects) : null
    ]));
    const notes = [...data.notes].sort((a, b) => a.title.localeCompare(b.title, "en"));
    container.append(indexSection("notes", "Notes", notes.length ? notes.map(noteRow) : [para("Notes coming soon.", "empty")], "notes-list"));
    container.append(indexSection("beyond-numbers", "Beyond Numbers",
      data.beyond.map(item => documentRow(item))
    ));
  }
  function indexSection(id, title, children, extraClass = "") {
    return make("section", {id, class: "index-section", "aria-labelledby": id + "-heading"}, [
      make("h2", {id: id + "-heading", class: "index-heading"}, title),
      make("div", {class: ["entries", "index-entries", extraClass].filter(Boolean).join(" ")}, children)
    ]);
  }
  function documentGroup(heading, items) {
    return make("section", {class: "group paper-group"}, [
      make("h3", {class: "group-heading"}, heading),
      ...items.map(item => documentRow(item, "h4"))
    ]);
  }
  function documentRow(item, headingLevel = "h3") {
    const external = /^https?:\/\//i.test(item.href);
    const actions = [
      make("a", {href: item.href, target: "_blank", rel: "noopener", class: "note-option", "aria-label": "Preview " + item.title}, external ? "[Read paper]" : "[Preview]"),
      !external ? make("a", {href: item.href, download: item.href.split("/").pop(), class: "note-option", "aria-label": "Download " + item.title}, "[Download]") : null,
      item.editable ? make("a", {href: item.editable, download: item.editable.split("/").pop(), class: "note-option", "aria-label": "Download editable Word document for " + item.title}, "[Word]") : null,
      item.doi ? make("a", {href: item.doi, target: "_blank", rel: "noopener", class: "note-option", "aria-label": "DOI for " + item.title}, "[DOI]") : null
    ].filter(Boolean);
    return make("article", {class: "document-row", id: "work-" + item.id}, [
      make("div", {class: "document-main"}, [
        make(headingLevel, {class: "entry-title"}, [
          make("a", {href: item.href, target: "_blank", rel: "noopener", class: "document-title"}, item.title)
        ]),
        item.credits ? para(item.credits, "document-credits") : null,
        make("p", {class: "entry-info citation-detail"}, [
          make("span", {}, [item.type, item.details, item.pages ? item.pages + " pages" : ""].filter(Boolean).join(" · ")),
          " ",
          make("span", {class: "document-options", "aria-label": "Document options for " + item.title}, actions)
        ])
      ])
    ]);
  }
  function entry(item, headingLevel = "h4") {
    return make("article", {class: "entry", id: item.id ? "work-" + item.id : null}, [
      make(headingLevel, {class: "entry-title"}, item.title),
      item.date ? make("span", {class: "entry-date"}, item.date) : null,
      item.type ? para(item.type, "entry-meta") : null,
      item.description ? para(item.description, "entry-description") : null,
      [item.course, item.pages ? item.pages + " pages" : "", item.draft ? "In progress" : ""].filter(Boolean).length ?
        para([item.course, item.pages ? item.pages + " pages" : "", item.draft ? "In progress" : ""].filter(Boolean).join(" · "), "entry-info") : null,
      item.area ? para(item.area + (item.mentor ? " · Mentor: " + item.mentor : ""), "entry-info") : null,
      item.detail || (item.objectives && item.objectives.length) ? make("details", {class: "entry-details", open: "open"}, [
        make("summary", {}, "Research question and objectives"),
        item.detail ? para(item.detail) : null,
        item.objectives?.length ? make("ul", {}, item.objectives.map(objective => make("li", {}, objective))) : null
      ]) : null,
      item.link || item.slides ? make("div", {class: "entry-links"}, [
        item.slides ? make("a", {href: item.slides, target: "_blank", rel: "noopener", class: "entry-link"}, "View slides ↗") : null,
        item.slides ? make("a", {href: item.slides, download: item.slides.split("/").pop(), class: "entry-link"}, "Download slides") : null,
        item.link ? link((item.linkLabel || "View") + " ↗", item.link, "entry-link") : null,
        item.preview ? link("First page", item.preview, "entry-link") : null,
        item.doi ? link("DOI", item.doi, "entry-link") : null
      ]) : null
    ]);
  }
  function group(heading, items, emptyMessage = "Updates coming soon.") {
    return make("section", {class: "group"}, [
      make("h3", {class: "group-heading"}, heading),
      ...(items.length ? items.map(item => entry(item, "h4")) : [para(emptyMessage, "empty")])
    ]);
  }
  function originalMaterial(item) {
    const originalItems = item.originals || [];
    if (!originalItems.length) {
      return para("Original blackboard photographs or handwritten scans will be added here.", "note-status");
    }
    const groups = new Map();
    originalItems.forEach((original, index) => {
      const file = typeof original === "string" ? {src: original} : original;
      const caption = file.caption || "Original notes " + (index + 1);
      const pdf = file.kind === "pdf" || /\.pdf$/i.test(file.src);
      const group = file.group || (pdf ? "PDF scans" : "Photographs");
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push({file, caption, pdf});
    });
    const renderGroup = (items) => {
      const pdfs = items.filter(x => x.pdf);
      const images = items.filter(x => !x.pdf);
      return [
        pdfs.length ? make("div", {class: "original-pdf-list"}, pdfs.map(({file, caption}) =>
          make("div", {class: "original-pdf-row"}, [
            make("a", {href: file.src, target: "_blank", rel: "noopener"}, caption + " (PDF)"),
            make("a", {href: file.src, download: file.src.split("/").pop(), class: "note-option"}, "[Download]")
          ])
        )) : null,
        images.length ? make("div", {class: "original-gallery"}, images.map(({file, caption}) =>
          make("figure", {class: "original-image"}, [
            make("a", {href: file.src, target: "_blank", rel: "noopener", "aria-label": "Enlarge " + caption}, [
              make("img", {src: file.src, alt: caption, loading: "lazy"})
            ]),
            make("figcaption", {}, [caption, " · ", make("a", {href: file.src, download: file.src.split("/").pop()}, "Download")])
          ])
        )) : null
      ];
    };
    return make("div", {class: "original-collection"}, [...groups].sort(([a], [b]) => a === "PDF scans" ? -1 : b === "PDF scans" ? 1 : a.localeCompare(b)).map(([group, items]) =>
      groups.size === 1 ? make("div", {}, renderGroup(items)) :
        make("details", {class: "original-topic", open: group === "PDF scans" ? "open" : null}, [
          make("summary", {}, group), ...renderGroup(items)
        ])
    ));
  }
  function noteRow(item) {
    const panelId = "original-" + item.id;
    const panel = make("div", {id: panelId, class: "original-panel", hidden: "hidden"}, [
      make("h4", {class: "original-title"}, "Original Notes"),
      originalMaterial(item)
    ]);
    const originalsToggle = make("button", {class: "note-option original-toggle", type: "button", "aria-expanded": "false", "aria-controls": panelId, "aria-label": "Original notes for " + item.title}, [
      "[Original notes", make("span", {"aria-hidden": "true", class: "disclosure-arrow"}, "▾"), "]"
    ]);
    originalsToggle.addEventListener("click", () => {
      const open = originalsToggle.getAttribute("aria-expanded") !== "true";
      originalsToggle.setAttribute("aria-expanded", String(open));
      panel.hidden = !open;
    });
    return make("article", {class: "note-row", id: "note-" + item.id}, [
      make("div", {class: "note-main"}, [
        make("h3", {class: "entry-title"}, item.title),
        para([item.course, item.pages ? item.pages + " pages" : "", item.type].filter(Boolean).join(" · "), "entry-info"),
        item.description ? para(item.description, "entry-description") : null
      ]),
      make("div", {class: "note-options", "aria-label": "Document options for " + item.title}, [
        item.typeset ? make("a", {href: item.typeset, target: "_blank", rel: "noopener", class: "note-option", "aria-label": "Preview " + item.title + " (PDF)"}, "[Preview]") : null,
        item.typeset ? make("a", {href: item.typeset, download: item.typeset.split("/").pop(), class: "note-option", "aria-label": "Download " + item.title + " (PDF)"}, "[Download]") : null,
        originalsToggle
      ]),
      panel
    ]);
  }
  home();
  if (window.location.hash) {
    let id;
    try { id = decodeURIComponent(window.location.hash.slice(1)); } catch (_) { return; }
    const target = document.getElementById(id);
    if (target) requestAnimationFrame(() => target.scrollIntoView({block: "start", behavior: "instant"}));
  }
})();
