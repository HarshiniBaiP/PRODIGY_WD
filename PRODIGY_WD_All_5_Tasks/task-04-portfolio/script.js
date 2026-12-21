document.addEventListener("DOMContentLoaded", () => {
  const savedData = localStorage.getItem("harshiniPortfolioData");
  const activeData = savedData ? JSON.parse(savedData) : structuredClone(portfolioData);
  const { profile, socials, experience, projects, skills, education, certifications } = activeData;

  // Profile & Hero
  document.getElementById("availabilityBadge").textContent = `✨ ${profile.availability}`;
  document.getElementById("heroName").textContent = profile.name;
  document.getElementById("heroTagline").textContent = profile.tagline;
  document.getElementById("heroBio").textContent = profile.bio;
  document.getElementById("year").textContent = new Date().getFullYear();

  // Quick Highlights
  const highlights = [
    `Based in ${profile.location}`,
    `Languages: ${profile.languages.join(", ")}`,
    `Core Focus: Software Testing, Java, Python & UI/UX`,
    `2+ Hands-on Software & Web Development Internships`
  ];
  document.getElementById("quickHighlights").innerHTML = highlights
    .map(item => `<li>${item}</li>`)
    .join("");

  // Social Pills
  const renderSocials = (targetId) => {
    document.getElementById(targetId).innerHTML = socials
      .map(s => `<a href="${s.url}" target="_blank" rel="noopener" class="social-pill">${s.name} ↗</a>`)
      .join("");
  };
  renderSocials("heroSocials");
  renderSocials("footerSocials");

  // Experience
  document.getElementById("experienceList").innerHTML = experience
    .map(exp => `
      <div class="card">
        <div class="exp-header">
          <div>
            <div class="exp-role">${exp.role}</div>
            <div class="exp-company">${exp.company}</div>
          </div>
          <span class="exp-date">${exp.duration}</span>
        </div>
        <p class="project-desc">${exp.description}</p>
        ${exp.link ? `<div class="project-links"><a href="${exp.link}" target="_blank" rel="noopener">View Repository ↗</a></div>` : ""}
      </div>
    `).join("");

  // Projects + Filtering
  const projectsGrid = document.getElementById("projectsGrid");
  const renderProjects = (filter = "All") => {
    const filtered = filter === "All" ? projects : projects.filter(p => p.category === filter);
    projectsGrid.innerHTML = filtered.map(p => `
      <div class="card">
        <div class="project-cat">${p.category}</div>
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.description}</p>
        <div class="tags">${p.tech.map(t => `<span class="tag">${t}</span>`).join("")}</div>
        <div class="project-links">
          ${p.github ? `<a href="${p.github}" target="_blank" rel="noopener">GitHub Code ↗</a>` : ""}
          ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener">Live Demo ↗</a>` : ""}
        </div>
      </div>
    `).join("");
  };
  renderProjects();

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.dataset.filter);
    });
  });

  // Skills
  document.getElementById("skillsGrid").innerHTML = Object.entries(skills)
    .map(([group, items]) => `
      <div class="card skill-group">
        <h3>${group}</h3>
        <div class="tags">${items.map(skill => `<span class="tag">${skill}</span>`).join("")}</div>
      </div>
    `).join("");

  // Education & Certifications
  document.getElementById("educationList").innerHTML = education
    .map(edu => `
      <div class="card">
        <h3>${edu.degree}</h3>
        <p class="project-desc" style="margin-bottom:0.25rem;">${edu.institution}</p>
        <small style="color:var(--muted);">${edu.year}</small><br/>
        <span class="edu-score">${edu.score}</span>
      </div>
    `).join("");

  document.getElementById("certList").innerHTML = certifications
    .map(cert => `<li>${cert}</li>`)
    .join("");

  // Contact Details
  const renderContact = () => {
    document.getElementById("contactDetails").innerHTML = `
      <span>📧 <a id="contactEmail" href="mailto:${profile.email}">${profile.email}</a></span>
      <span>📞 <a id="contactPhone" href="tel:${profile.phone.replace(/\s+/g, '')}">${profile.phone}</a></span>
      <span>📍 ${profile.location}</span>
    `;
  };
  renderContact();

  // Mobile Menu Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach(link =>
    link.addEventListener("click", () => navLinks.classList.remove("open"))
  );

  // On-Page Edit Mode Controls
  const editBtn = document.getElementById("editModeBtn");
  const editDrawer = document.getElementById("editDrawer");
  const closeDrawerBtn = document.getElementById("closeDrawerBtn");
  const editableIds = ["heroName", "heroTagline", "heroBio", "contactEmail", "contactPhone"];

  const saveToBrowser = () => {
    activeData.profile.name = document.getElementById("heroName").textContent.trim();
    activeData.profile.tagline = document.getElementById("heroTagline").textContent.trim();
    activeData.profile.bio = document.getElementById("heroBio").textContent.trim();
    activeData.profile.email = document.getElementById("contactEmail").textContent.trim();
    activeData.profile.phone = document.getElementById("contactPhone").textContent.trim();
    localStorage.setItem("harshiniPortfolioData", JSON.stringify(activeData));
  };

  editBtn.addEventListener("click", () => {
    editDrawer.classList.remove("hidden");
    editableIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.contentEditable = "true";
        el.addEventListener("input", saveToBrowser);
      }
    });
  });

  closeDrawerBtn.addEventListener("click", () => {
    editDrawer.classList.add("hidden");
    editableIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.contentEditable = "false";
    });
    renderContact();
  });

  // Add New Project on Page
  document.getElementById("addProjBtn").addEventListener("click", () => {
    const title = document.getElementById("newProjTitle").value.trim();
    if (!title) return;
    activeData.projects.unshift({
      title,
      category: document.getElementById("newProjCat").value,
      tech: document.getElementById("newProjTech").value.split(",").map(t => t.trim()).filter(Boolean),
      description: document.getElementById("newProjDesc").value.trim(),
      github: document.getElementById("newProjGithub").value.trim(),
      live: document.getElementById("newProjLive").value.trim()
    });
    saveToBrowser();
    renderProjects();
    ["newProjTitle", "newProjTech", "newProjDesc", "newProjGithub", "newProjLive"].forEach(id => {
      document.getElementById(id).value = "";
    });
  });

  // Add New Social Link on Page
  document.getElementById("addSocialBtn").addEventListener("click", () => {
    const name = document.getElementById("newSocialName").value.trim();
    const url = document.getElementById("newSocialUrl").value.trim();
    if (!name || !url) return;
    activeData.socials.push({ name, url, icon: "link" });
    saveToBrowser();
    renderSocials("heroSocials");
    renderSocials("footerSocials");
    document.getElementById("newSocialName").value = "";
    document.getElementById("newSocialUrl").value = "";
  });

  // Download updated data.js
  document.getElementById("downloadDataBtn").addEventListener("click", () => {
    saveToBrowser();
    const fileContent = `const portfolioData = ${JSON.stringify(activeData, null, 2)};\n`;
    const blob = new Blob([fileContent], { type: "application/javascript" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "data.js";
    a.click();
  });

  // Reset to original data.js
  document.getElementById("resetDataBtn").addEventListener("click", () => {
    localStorage.removeItem("harshiniPortfolioData");
    location.reload();
  });
});
