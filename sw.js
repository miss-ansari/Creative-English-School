<!doctype html>
<html lang="en" data-bs-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#2f7ebc">
  <meta name="description" content="Offline homework planner for Creative English School">
  <title>Creative English School • Homework Planner</title>
  <link rel="manifest" href="manifest.webmanifest">
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="vendor/bootstrap.min.css">
  <link rel="stylesheet" href="css/styles.css">
</head>
<body>
  <div id="loadingOverlay" class="loading-overlay d-none" aria-live="polite">
    <div class="loader-card"><span class="spinner-border spinner-border-sm" aria-hidden="true"></span><span id="loadingText">Preparing document…</span></div>
  </div>

  <header class="school-header">
    <div class="container-fluid app-shell d-flex align-items-center gap-3">
      <button class="brand-button" id="homeButton" aria-label="Open planner">
        <span class="brand-logo"><img id="headerLogo" src="assets/school-logo.png" alt="Creative English School logo"></span>
        <span class="brand-copy"><small>Homework Management</small><strong id="headerSchoolName">Creative English School</strong></span>
      </button>
      <nav class="header-actions ms-auto" aria-label="Main navigation">
        <button class="nav-action active" id="plannerNav" data-view="planner"><span>⌂</span><span>Planner</span></button>
        <button class="nav-action" id="recordsNav" data-view="records"><span>⌕</span><span>Records</span></button>
        <button class="nav-action" id="settingsNav" data-view="settings"><span>⚙</span><span>Settings</span></button>
        <button class="icon-button" id="themeToggle" title="Toggle dark mode" aria-label="Toggle dark mode">☾</button>
      </nav>
    </div>
  </header>

  <main class="container-fluid app-shell py-4">
    <section id="plannerView" class="app-view">
      <div class="page-heading d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
        <div><span class="eyebrow">Daily organizer</span><h1>Homework Planner</h1><p>Prepare clear, polished classwork and homework sheets in minutes.</p></div>
        <div class="autosave-status" id="saveStatus"><span class="status-dot"></span><span>All changes saved</span></div>
      </div>

      <form id="plannerForm" novalidate>
        <section class="card panel-card mb-4">
          <div class="card-body p-3 p-md-4">
            <div class="section-title"><span class="title-icon">01</span><div><h2>Class details</h2><p>Choose the class and date for this sheet.</p></div></div>
            <div class="row g-3">
              <div class="col-12 col-sm-6 col-lg-3"><label class="form-label" for="date">Date <span>*</span></label><input class="form-control" id="date" type="date" required><div class="invalid-feedback">Please select a date.</div></div>
              <div class="col-12 col-sm-6 col-lg-3"><label class="form-label" for="day">Day</label><select class="form-select" id="day"><option>Monday</option><option>Tuesday</option><option>Wednesday</option><option>Thursday</option><option>Friday</option><option>Saturday</option></select></div>
              <div class="col-12 col-sm-6 col-lg-3"><label class="form-label" for="className">Class <span>*</span></label><select class="form-select" id="className" required><option value="">Choose class</option><option>Nursery</option><option>Jr KG</option><option>Sr KG</option><option>Grade 1</option><option>Grade 2</option><option>Grade 3</option><option>Grade 4</option><option>Grade 5</option><option>Grade 6</option><option>Grade 7</option><option>Grade 8</option><option>Grade 9</option><option>Grade 10</option></select><div class="invalid-feedback">Please choose a class.</div></div>
              <div class="col-12 col-sm-6 col-lg-3"><label class="form-label" for="division">Division</label><select class="form-select" id="division"><option>Inquirer</option><option>Explorer</option><option>Discoverer</option></select></div>
              <div class="col-12 col-lg-6"><label class="form-label" for="teacherName">Teacher name</label><input class="form-control" id="teacherName" type="text" placeholder="Enter teacher's full name" autocomplete="name"></div>
              <div class="col-12 col-lg-6"><label class="form-label" for="templateSelect">Subject template</label><div class="input-group"><select class="form-select" id="templateSelect"><option value="">Choose a saved template</option></select><button class="btn btn-soft" id="loadTemplate" type="button">Load</button><button class="btn btn-soft" id="saveTemplate" type="button">Save current</button></div></div>
            </div>
          </div>
        </section>

        <section class="card panel-card mb-4">
          <div class="card-body p-0">
            <div class="lecture-header p-3 p-md-4"><div class="section-title mb-0"><span class="title-icon">02</span><div><h2>Lectures & assignments</h2><p>Add the day’s learning and take-home work.</p></div></div></div>
            <div class="table-responsive homework-table-wrap">
              <table class="table homework-table align-middle mb-0">
                <thead><tr><th class="number-col">No.</th><th class="subject-col">Subject</th><th>Classwork</th><th>Homework</th><th class="action-col">Action</th></tr></thead>
                <tbody id="lectureRows"></tbody>
              </table>
              <div class="empty-state d-none" id="emptyState"><span>✎</span><h3>No lectures yet</h3><p>Use the button below to add the first lecture.</p></div>
            </div>
            <div class="lecture-footer p-3 p-md-4"><span id="lectureLimitText">Up to 8 lectures per school day</span><button class="btn btn-primary" id="addLecture" type="button"><span>＋</span> Add lecture</button></div>
          </div>
        </section>

        <div class="action-bar">
          <div class="action-note"><strong>Ready to share?</strong><span>Preview your sheet before exporting.</span></div>
          <div class="d-flex flex-wrap gap-2 justify-content-end">
            <button class="btn btn-light-outline" id="newSheet" type="button">New sheet</button>
            <button class="btn btn-light-outline" id="printButton" type="button">Print</button>
            <button class="btn btn-light-outline" id="wordButton" type="button">Word</button>
            <button class="btn btn-primary btn-lg" id="previewButton" type="submit">Preview sheet <span>→</span></button>
          </div>
        </div>
      </form>
    </section>

    <section id="recordsView" class="app-view d-none">
      <div class="page-heading mb-4"><span class="eyebrow">Saved archive</span><h1>Previous homework</h1><p>Search and reopen any sheet saved on this device.</p></div>
      <div class="card panel-card"><div class="card-body p-3 p-md-4"><div class="records-toolbar"><div class="search-field"><span>⌕</span><input id="recordSearch" class="form-control" placeholder="Search by class, date, teacher or subject"></div><span id="recordCount" class="result-count">0 records</span></div><div id="recordsList" class="records-list"></div></div></div>
    </section>

    <section id="settingsView" class="app-view d-none">
      <div class="page-heading mb-4"><span class="eyebrow">School preferences</span><h1>Settings</h1><p>Personalize the school identity used throughout exports.</p></div>
      <form id="settingsForm" class="row g-4">
        <div class="col-12 col-xl-7"><div class="card panel-card h-100"><div class="card-body p-3 p-md-4"><div class="section-title"><span class="title-icon">A</span><div><h2>School identity</h2><p>These details appear on every document.</p></div></div><div class="row g-3"><div class="col-12"><label class="form-label" for="schoolName">School name</label><input class="form-control" id="schoolName" required></div><div class="col-12"><label class="form-label" for="footerDetails">Footer details</label><textarea class="form-control" id="footerDetails" rows="5"></textarea></div><div class="col-12 col-md-6"><label class="form-label" for="logoUpload">School logo</label><input class="form-control" id="logoUpload" type="file" accept="image/*"><div class="upload-preview"><img id="logoPreview" alt="Logo preview"></div></div><div class="col-12 col-md-6"><label class="form-label" for="buildingUpload">Building image</label><input class="form-control" id="buildingUpload" type="file" accept="image/*"><div class="upload-preview wide"><img id="buildingPreview" alt="Building preview"></div></div></div></div></div></div>
        <div class="col-12 col-xl-5"><div class="card panel-card h-100"><div class="card-body p-3 p-md-4"><div class="section-title"><span class="title-icon">B</span><div><h2>Theme colors</h2><p>Match the planner to your school.</p></div></div><div class="color-grid"><label>Primary color<input id="primaryColor" type="color"></label><label>Header color<input id="headerColor" type="color"></label><label>Accent color<input id="accentColor" type="color"></label></div><div class="theme-sample"><span></span><div><strong>Live theme preview</strong><small>Changes apply after saving.</small></div></div><div class="d-grid gap-2 mt-4"><button class="btn btn-primary btn-lg" type="submit">Save settings</button><button class="btn btn-light-outline" id="resetSettings" type="button">Restore defaults</button></div></div></div></div>
      </form>
    </section>
  </main>

  <div class="modal fade" id="previewModal" tabindex="-1" aria-hidden="true"><div class="modal-dialog modal-xl modal-dialog-scrollable"><div class="modal-content"><div class="modal-header"><div><span class="eyebrow">Document preview</span><h2 class="modal-title">Homework sheet</h2></div><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button></div><div class="modal-body preview-stage"><div id="documentPreview" class="a4-sheet"></div></div><div class="modal-footer"><button type="button" class="btn btn-light-outline" data-bs-dismiss="modal">Close</button><button id="modalPrint" class="btn btn-light-outline" type="button">Print</button><button id="downloadImage" class="btn btn-light-outline" type="button">Download PNG</button><button id="downloadPdf" class="btn btn-primary" type="button">Download PDF</button></div></div></div></div>

  <div class="modal fade" id="templateModal" tabindex="-1" aria-hidden="true"><div class="modal-dialog modal-dialog-centered"><div class="modal-content"><div class="modal-header"><h2 class="modal-title fs-5">Save subject template</h2><button class="btn-close" data-bs-dismiss="modal"></button></div><div class="modal-body"><label class="form-label" for="templateName">Template name</label><input class="form-control" id="templateName" placeholder="e.g. Grade 5 template"><small class="form-text">Only subjects are saved. Classwork and homework remain private to this sheet.</small></div><div class="modal-footer"><button class="btn btn-light-outline" data-bs-dismiss="modal">Cancel</button><button class="btn btn-primary" id="confirmTemplate" type="button">Save template</button></div></div></div></div>

  <div class="toast-container position-fixed bottom-0 end-0 p-3"><div id="appToast" class="toast shadow" role="status" aria-live="polite"><div class="toast-body d-flex align-items-center gap-2"><span class="toast-mark">✓</span><span id="toastMessage">Saved successfully.</span><button class="btn-close ms-auto" data-bs-dismiss="toast"></button></div></div></div>

  <template id="lectureRowTemplate"><tr><td class="row-number"></td><td><label class="mobile-label">Subject</label><input class="form-control subject-input" placeholder="e.g. English" maxlength="80"></td><td><label class="mobile-label">Classwork</label><textarea class="form-control classwork-input" rows="3" placeholder="What was covered in class?"></textarea></td><td><label class="mobile-label">Homework</label><textarea class="form-control homework-input" rows="3" placeholder="What should students complete?"></textarea></td><td><div class="row-actions"><button class="mini-action duplicate-row" type="button" title="Duplicate row" aria-label="Duplicate row">⧉</button><button class="mini-action danger delete-row" type="button" title="Delete row" aria-label="Delete row">×</button></div></td></tr></template>

  <script src="vendor/bootstrap.bundle.min.js"></script>
  <script src="vendor/html2canvas.min.js"></script>
  <script src="vendor/jspdf.umd.min.js"></script>
  <script src="vendor/jszip.min.js"></script>
  <script src="js/app.js"></script>
</body>
</html>
