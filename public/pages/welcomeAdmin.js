import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

import {
  ref,
  uploadBytes,
  getDownloadURL
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-storage.js";

const WELCOME_DOC = ["settings", "welcomePage"];

export async function renderWelcomeAdminEditor(db, currentUser) {
  const welcomeRef = doc(db, ...WELCOME_DOC);
  const snap = await getDoc(welcomeRef);
  const data = snap.exists() ? snap.data() : {};

  return `
    <div class="mt-4">
      <h3>Welcome Page</h3>
      <p class="text-muted">
        Edit the title, updates, images, and section content shown on the Welcome page.
      </p>

      <div class="mb-3">
        <label class="form-label fw-bold">Title</label>
        <input id="welcomeTitle" class="form-control" value="${escapeAttr(data.title || "")}">
      </div>

      <div class="mb-3">
        <label class="form-label fw-bold">Title Size</label>
        <select id="welcomeTitleSize" class="form-select">
          ${["h1", "h2", "h3", "h4"].map(size => `
            <option value="${size}" ${data.titleSize === size ? "selected" : ""}>
              ${size.toUpperCase()}
            </option>
          `).join("")}
        </select>
      </div>

      <div class="mb-4">
        <label class="form-label fw-bold">Updates HTML</label>
        <input type="hidden" id="updatesHtml" value="${escapeAttr(data.updatesHtml || "")}">
        <div id="updatesHtmlEditor" class="bg-white quill-editor"></div>
      </div>

      <hr>

      <h4>Section 1</h4>

      <div class="mb-4">
        <label class="form-label fw-bold">Section 1 HTML</label>
        <input type="hidden" id="section1Html" value="${escapeAttr(data.section1Html || "")}">
        <div id="section1HtmlEditor" class="bg-white quill-editor quill-editor-large"></div>
      </div>

      <div class="row">
        <div class="col-md-4 mb-3">
          <label class="form-label fw-bold">Section 1 Image URL</label>
          <input id="section1ImageUrl" class="form-control" value="${escapeAttr(data.section1ImageUrl || "")}" readonly>

          <input type="file" id="section1ImageFile" accept="image/*" class="form-control mt-2">

          <div class="mt-2">
            <button id="uploadSection1ImageBtn" type="button" class="btn btn-primary btn-sm">
              Upload Image
            </button>

            <button id="deleteSection1ImageBtn" type="button" class="btn btn-outline-danger btn-sm">
              Delete Image
            </button>
          </div>

          <div id="section1ImageStatus" class="small text-muted mt-2"></div>
        </div>

        <div class="col-md-4 mb-3">
          <label class="form-label fw-bold">Image Position</label>
          <select id="section1ImagePosition" class="form-select">
            ${["below", "above", "left", "right"].map(pos => `
              <option value="${pos}" ${data.section1ImagePosition === pos ? "selected" : ""}>
                ${pos}
              </option>
            `).join("")}
          </select>
        </div>

        <div class="col-md-4 mb-3">
          <label class="form-label fw-bold">Image Size</label>
          <input id="section1ImageSize" class="form-control" value="${escapeAttr(data.section1ImageSize || "250px")}">
        </div>
      </div>

      <div class="mb-4">
        <label class="form-label fw-bold">Image Preview</label>
        <div>
          <img
            id="section1ImagePreview"
            src="${escapeAttr(data.section1ImageUrl || "")}"
            style="max-width: ${escapeAttr(data.section1ImageSize || "250px")}; ${data.section1ImageUrl ? "" : "display:none;"}"
            class="img-thumbnail">
        </div>
      </div>

      <hr>

      <h4>Section 2</h4>

      <div class="mb-4">
        <label class="form-label fw-bold">Section 2 HTML</label>
        <input type="hidden" id="section2Html" value="${escapeAttr(data.section2Html || "")}">
        <div id="section2HtmlEditor" class="bg-white quill-editor quill-editor-large"></div>
      </div>

      <button id="saveWelcomePageBtn" class="btn btn-success">
        Save Welcome Page
      </button>

      <div id="welcomeAdminStatus" class="mt-3"></div>
    </div>
  `;
}

export function attachWelcomeAdminHandlers(db, currentUser, storage) {
  const quillToolbar = [
    ["bold", "italic", "underline"],
    [{ list: "bullet" }, { list: "ordered" }],
    ["link"],
    ["clean"]
  ];

  const updatesEditor = new Quill("#updatesHtmlEditor", {
    theme: "snow",
    modules: { toolbar: quillToolbar }
  });

  updatesEditor.root.innerHTML = document.getElementById("updatesHtml").value;

  const section1Editor = new Quill("#section1HtmlEditor", {
    theme: "snow",
    modules: { toolbar: quillToolbar }
  });

  section1Editor.root.innerHTML = document.getElementById("section1Html").value;

  const section2Editor = new Quill("#section2HtmlEditor", {
    theme: "snow",
    modules: { toolbar: quillToolbar }
  });

  section2Editor.root.innerHTML = document.getElementById("section2Html").value;

  const uploadBtn = document.getElementById("uploadSection1ImageBtn");
  const deleteBtn = document.getElementById("deleteSection1ImageBtn");
  const fileInput = document.getElementById("section1ImageFile");
  const imageUrlInput = document.getElementById("section1ImageUrl");
  const imagePreview = document.getElementById("section1ImagePreview");
  const imageStatus = document.getElementById("section1ImageStatus");
  const imageSizeInput = document.getElementById("section1ImageSize");

  if (imageSizeInput && imagePreview) {
    imageSizeInput.addEventListener("input", () => {
      imagePreview.style.maxWidth = imageSizeInput.value || "250px";
    });
  }

  if (uploadBtn) {
    uploadBtn.addEventListener("click", async () => {
      if (!storage) {
        imageStatus.textContent = "Storage is not initialized.";
        console.error("Firebase Storage object is missing.");
        return;
      }

      const file = fileInput?.files?.[0];

      if (!file) {
        imageStatus.textContent = "Choose an image first.";
        return;
      }

      try {
        imageStatus.textContent = "Uploading image...";

        const safeFileName = file.name.replace(/[^a-zA-Z0-9.\-_]/g, "_");
        const filePath = `welcome-images/section1-${Date.now()}-${safeFileName}`;
        const imageRef = ref(storage, filePath);

        await uploadBytes(imageRef, file, {
          contentType: file.type
        });

        const downloadUrl = await getDownloadURL(imageRef);

        imageUrlInput.value = downloadUrl;
        imagePreview.src = downloadUrl;
        imagePreview.style.display = "block";

        imageStatus.textContent = "Image uploaded. Click Save Welcome Page to save this image URL.";
      } catch (err) {
        console.error("Image upload failed:", err);
        imageStatus.textContent = `Image upload failed: ${err.code || err.message || "Unknown error"}`;
      }
    });
  }

  if (deleteBtn) {
    deleteBtn.addEventListener("click", async () => {
      const imageUrl = imageUrlInput.value.trim();

      if (!imageUrl) {
        imageStatus.textContent = "No image to delete.";
        return;
      }

      const confirmed = confirm("Remove this image from the Welcome page?");
      if (!confirmed) return;

      imageUrlInput.value = "";
      imagePreview.src = "";
      imagePreview.style.display = "none";
      imageStatus.textContent = "Image removed from page. Click Save Welcome Page to save changes.";
    });
  }

  const saveBtn = document.getElementById("saveWelcomePageBtn");
  if (!saveBtn) return;

  saveBtn.addEventListener("click", async () => {
    const status = document.getElementById("welcomeAdminStatus");

    try {
      await setDoc(
        doc(db, ...WELCOME_DOC),
        {
          title: document.getElementById("welcomeTitle").value.trim(),
          titleSize: document.getElementById("welcomeTitleSize").value,

          updatesHtml: updatesEditor.root.innerHTML,
          section1Html: section1Editor.root.innerHTML,
          section2Html: section2Editor.root.innerHTML,

          section1ImageUrl: document.getElementById("section1ImageUrl").value.trim(),
          section1ImagePosition: document.getElementById("section1ImagePosition").value,
          section1ImageSize: document.getElementById("section1ImageSize").value.trim(),

          updatedAt: serverTimestamp(),
          updatedBy: currentUser?.email || ""
        },
        { merge: true }
      );

      status.innerHTML = `<div class="alert alert-success">Welcome page saved.</div>`;
    } catch (err) {
      console.error(err);
      status.innerHTML = `<div class="alert alert-danger">Could not save Welcome page.</div>`;
    }
  });
}

function escapeAttr(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}