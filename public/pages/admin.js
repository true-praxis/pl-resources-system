import {
  getAccessSettings,
  saveAccessSettings,
  getSignedInUsers
} from "../services/accessService.js";

import {
  renderWelcomeAdminEditor,
  attachWelcomeAdminHandlers
} from "./welcomeAdmin.js";

let activeAdminTab = "users";

export function renderAdminPage() {
  return `
    <h1>Admin</h1>
    <p class="text-muted">
      Manage users, settings, dropdown lists, resources, and integrations.
    </p>

    <ul class="nav nav-tabs mt-4" id="adminTabs">
      ${adminTabButton("users", "Users")}
      ${adminTabButton("schools", "Schools/Departments")}
      ${adminTabButton("formOptions", "Form Options")}
      ${adminTabButton("resources", "Resources")}
      ${adminTabButton("welcomePage", "Welcome Page")}
      ${adminTabButton("integrations", "Integrations")}
    </ul>

    <div class="border border-top-0 p-4">
      <div id="adminTabContent">
        Loading...
      </div>
    </div>
  `;
}

export async function initAdminPage(db, currentUser, storage) {
  attachTabButtons(db, currentUser, storage);
  await loadAdminTab(db, currentUser, storage);
}

function adminTabButton(tabId, label) {
  return `
    <li class="nav-item">
      <button
        type="button"
        class="nav-link ${activeAdminTab === tabId ? "active" : ""}"
        data-admin-tab="${tabId}">
        ${label}
      </button>
    </li>
  `;
}

function attachTabButtons(db, currentUser, storage) {
  const tabs = document.getElementById("adminTabs");
  if (!tabs) return;

  tabs.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-admin-tab]");
    if (!button) return;

    activeAdminTab = button.dataset.adminTab;
    refreshTabStyles();

    const container = document.getElementById("adminTabContent");
    if (container) container.innerHTML = "Loading...";

    await loadAdminTab(db, currentUser, storage);
  });
}

function refreshTabStyles() {
  document.querySelectorAll("[data-admin-tab]").forEach(button => {
    button.classList.toggle("active", button.dataset.adminTab === activeAdminTab);
  });
}

async function loadAdminTab(db, currentUser, storage) {
  const container = document.getElementById("adminTabContent");
  if (!container) return;

  if (activeAdminTab === "users") {
    await loadUsersTab(db);
    return;
  }

  if (activeAdminTab === "welcomePage") {
    container.innerHTML = await renderWelcomeAdminEditor(db, currentUser);
    attachWelcomeAdminHandlers(db, currentUser, storage);
    return;
  }

  container.innerHTML = `
    <div class="alert alert-info mb-0">
      This admin section is not built yet.
    </div>
  `;
}

async function loadUsersTab(db) {
  const container = document.getElementById("adminTabContent");
  if (!container) return;

  try {
    const accessSettings = await getAccessSettings(db);
    const users = await getSignedInUsers(db);

    container.innerHTML = `
      <h3>Users</h3>
      <p>Manage app access and view users who have signed in.</p>

      <div class="mb-4">
        <h4>Whitelisted Domains</h4>
        <p class="text-muted">One domain per line. Do not include @.</p>
        <textarea id="whitelistedDomainsInput" class="form-control" rows="4">${accessSettings.whitelistedDomains.join("\n")}</textarea>
      </div>

      <div class="mb-4">
        <h4>Whitelisted External Google Addresses</h4>
        <p class="text-muted">One Google email address per line.</p>
        <textarea id="whitelistedExternalEmailsInput" class="form-control" rows="5">${accessSettings.whitelistedExternalEmails.join("\n")}</textarea>
      </div>

      <button id="saveAccessSettingsBtn" class="btn btn-success mb-4">
        Save Access Settings
      </button>

      <hr>

      <h4>User List</h4>

      <div class="table-responsive">
        <table class="table table-striped table-bordered align-middle">
          <thead class="table-dark">
            <tr>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Last Login</th>
            </tr>
          </thead>
          <tbody>
            ${users.map(user => `
              <tr>
                <td>${escapeHtml(user.firstName || "")}</td>
                <td>${escapeHtml(user.lastName || "")}</td>
                <td>${escapeHtml(user.email || "")}</td>
                <td>${formatDate(user.lastLogin)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;

    const saveBtn = document.getElementById("saveAccessSettingsBtn");

    if (saveBtn) {
      saveBtn.addEventListener("click", async () => {
        await saveAccessSettings(db, {
          whitelistedDomains: document.getElementById("whitelistedDomainsInput").value.split("\n"),
          whitelistedExternalEmails: document.getElementById("whitelistedExternalEmailsInput").value.split("\n")
        });

        alert("Access settings saved.");
        await loadUsersTab(db);
      });
    }

  } catch (err) {
    console.error(err);
    container.innerHTML = `
      <div class="alert alert-danger">
        Could not load users settings.
      </div>
    `;
  }
}

function formatDate(value) {
  if (!value) return "";
  if (value.toDate) return value.toDate().toLocaleString();
  return String(value);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}