export function renderShell({ pageName, userEmail, content }) {
  return `
    <div class="container-fluid">
      <nav class="navbar navbar-expand-lg navbar-dark ocs-dark-blue-background rounded shadow-sm p-2">
        <a class="navbar-brand fw-bold" href="#welcome">
          Orange County Schools
        </a>

        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="mainNav">
          <ul class="navbar-nav ms-auto">
            ${navLink("welcome", "Welcome", pageName)}
            ${navLink("resources", "Resources", pageName)}

            <li class="nav-item dropdown">
              <a class="nav-link dropdown-toggle text-warning fw-bold" href="#" role="button" data-bs-toggle="dropdown">
                Add PL
              </a>
              <ul class="dropdown-menu dropdown-menu-end">
                <li><a class="dropdown-item" href="#add-pl">Synchronous</a></li>
                <li><a class="dropdown-item" href="#add-async">Asynchronous</a></li>
              </ul>
            </li>

            <li class="nav-item dropdown">
              <a class="nav-link dropdown-toggle text-warning fw-bold" href="#" role="button" data-bs-toggle="dropdown">
                Find PL
              </a>
              <ul class="dropdown-menu dropdown-menu-end">
                <li><a class="dropdown-item" href="#find-pl">Synchronous</a></li>
                <li><a class="dropdown-item" href="#find-async">Asynchronous</a></li>
                <li><a class="dropdown-item" href="#calendar">Calendar</a></li>
              </ul>
            </li>

            ${navLink("support", "Support", pageName)}
            ${navLink("admin", "Admin", pageName)}
          </ul>
        </div>
      </nav>
    </div>

    <div class="container-fluid">
      <div class="card border-1 rounded-top bg-light">
        <div class="card-body">
          <div id="authArea" class="mb-3">
            ${
              userEmail
                ? `<strong>Logged in address:</strong> <span class="text-primary fst-italic">${userEmail}</span>
                   <button id="logoutBtn" class="btn btn-sm btn-secondary ms-3">Sign Out</button>`
                : `<button id="loginBtn" class="btn btn-primary">Sign In with Google</button>`
            }
          </div>

          ${content}
        </div>
      </div>
    </div>
  `;
}

function navLink(page, label, activePage) {
  const isActive = page === activePage;
  return `
    <li class="nav-item">
      <a class="nav-link fw-bold ${isActive ? "text-white text-decoration-underline" : "text-warning"}" href="#${page}">
        ${label}
      </a>
    </li>
  `;
}