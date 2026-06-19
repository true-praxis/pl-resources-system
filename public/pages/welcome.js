import {
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const WELCOME_DOC = ["settings", "welcomePage"];

export function renderWelcomePage() {
  return `
    <div id="welcomePageContent">
      <div class="text-muted">Loading welcome page...</div>
    </div>
  `;
}

export async function initWelcomePage(db) {
  const container = document.getElementById("welcomePageContent");
  if (!container) return;

  try {
    const snap = await getDoc(doc(db, ...WELCOME_DOC));
    const data = snap.exists() ? snap.data() : {};

    const titleTag = data.titleSize || "h1";
    const title = data.title || "Welcome to the OCS Professional Learning System";

    container.innerHTML = `
      <${titleTag} class="ocs-dark-blue-text fw-bold mb-4">
        ${escapeHtml(title)}
      </${titleTag}>

      ${data.updatesHtml ? `
        <div class="alert alert-warning border border-warning mb-4">
          <h5>🚨 Updates!</h5>
          ${data.updatesHtml}
        </div>
      ` : ""}

      ${renderSection({
        html: data.section1Html,
        imageUrl: data.section1ImageUrl,
        imagePosition: data.section1ImagePosition,
        imageSize: data.section1ImageSize
      })}

      ${renderSection({
        html: data.section2Html,
        imageUrl: data.section2ImageUrl,
        imagePosition: data.section2ImagePosition,
        imageSize: data.section2ImageSize
      })}
    `;
  } catch (err) {
    console.error(err);
    container.innerHTML = `
      <div class="alert alert-danger">
        Could not load the Welcome page.
      </div>
    `;
  }
}

function renderSection(section) {
  const html = section.html || "";
  const imageUrl = section.imageUrl || "";
  const imageSize = section.imageSize || "250px";
  const position = section.imagePosition || "below";

  if (!html && !imageUrl) return "";

  const imageHtml = imageUrl
    ? `<img src="${escapeAttr(imageUrl)}" class="img-fluid rounded my-3" style="max-width:${escapeAttr(imageSize)};">`
    : "";

  if (position === "above") {
    return `<section class="mb-4">${imageHtml}<div>${html}</div></section>`;
  }

  if (position === "left") {
    return `
      <section class="mb-4 d-flex gap-3 align-items-start">
        ${imageHtml}
        <div>${html}</div>
      </section>
    `;
  }

  if (position === "right") {
    return `
      <section class="mb-4 d-flex gap-3 align-items-start">
        <div>${html}</div>
        ${imageHtml}
      </section>
    `;
  }

  return `<section class="mb-4"><div>${html}</div>${imageHtml}</section>`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttr(value) {
  return escapeHtml(value);
}