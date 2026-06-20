:root {
  --primary: #2f7ebc;
  --primary-rgb: 47, 126, 188;
  --primary-dark: #215f91;
  --header-bg: #dbe8f3;
  --accent: #f5b942;
  --page-bg: #f4f7fa;
  --card-bg: #ffffff;
  --ink: #193249;
  --muted: #687c8d;
  --line: #dce6ee;
  --soft: #eff6fb;
  --danger: #c94b54;
  --success: #198754;
  --shadow: 0 12px 32px rgba(31, 74, 108, .08);
  --radius: 18px;
}

* { box-sizing: border-box; }
html { min-height: 100%; }
body { margin: 0; min-height: 100vh; background: var(--page-bg); color: var(--ink); font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; -webkit-font-smoothing: antialiased; }
button, input, select, textarea { font: inherit; }
.app-shell { max-width: 1440px; margin-inline: auto; }

.school-header { position: sticky; top: 0; z-index: 1020; height: 82px; display: flex; align-items: center; background: color-mix(in srgb, var(--header-bg) 92%, white); border-bottom: 1px solid rgba(31, 95, 145, .1); backdrop-filter: blur(16px); }
.brand-button { display: flex; align-items: center; gap: 12px; padding: 0; color: inherit; border: 0; background: transparent; text-align: left; }
.brand-logo { width: 76px; height: 54px; flex: 0 0 76px; display: grid; place-items: center; padding: 3px; border-radius: 14px; background: #fff; box-shadow: 0 5px 16px rgba(25, 50, 73, .1); overflow: hidden; }
.brand-logo img { width: 100%; height: 100%; object-fit: contain; }
.brand-copy { display: flex; flex-direction: column; line-height: 1.15; }
.brand-copy small { margin-bottom: 5px; color: var(--primary-dark); font-size: .66rem; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; }
.brand-copy strong { font-size: 1.08rem; letter-spacing: -.01em; }
.header-actions { display: flex; align-items: center; gap: 5px; }
.nav-action, .icon-button { border: 0; color: #456276; background: transparent; transition: .2s ease; }
.nav-action { display: flex; align-items: center; gap: 6px; padding: 9px 12px; border-radius: 10px; font-size: .9rem; font-weight: 700; }
.nav-action:hover, .nav-action.active { color: var(--primary-dark); background: rgba(255, 255, 255, .72); }
.icon-button { width: 40px; height: 40px; margin-left: 5px; border-radius: 50%; background: rgba(255, 255, 255, .72); font-size: 1.2rem; }

.page-heading h1 { margin: 3px 0 5px; font-size: clamp(1.75rem, 4vw, 2.45rem); font-weight: 780; letter-spacing: -.04em; }
.page-heading p { margin: 0; color: var(--muted); }
.eyebrow { color: var(--primary); font-size: .69rem; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; }
.autosave-status { display: flex; align-items: center; gap: 8px; padding: 8px 13px; border: 1px solid #cae4d6; border-radius: 999px; color: #367257; background: #f1faf5; font-size: .78rem; font-weight: 700; }
.status-dot { width: 8px; height: 8px; border-radius: 50%; background: #42a875; box-shadow: 0 0 0 4px rgba(66, 168, 117, .14); }
.autosave-status.saving .status-dot { background: var(--accent); animation: pulse 1s infinite; }
@keyframes pulse { 50% { opacity: .45; } }

.panel-card { border: 1px solid var(--line); border-radius: var(--radius); background: var(--card-bg); box-shadow: var(--shadow); overflow: hidden; }
.section-title { display: flex; align-items: center; gap: 12px; margin-bottom: 22px; }
.section-title h2 { margin: 0 0 2px; font-size: 1.08rem; font-weight: 780; letter-spacing: -.02em; }
.section-title p { margin: 0; color: var(--muted); font-size: .83rem; }
.title-icon { width: 38px; height: 38px; display: grid; place-items: center; flex: 0 0 38px; border-radius: 11px; color: var(--primary-dark); background: var(--soft); font-size: .75rem; font-weight: 900; }
.form-label { margin-bottom: 7px; color: #455e72; font-size: .77rem; font-weight: 760; }
.form-label span { color: var(--danger); }
.form-control, .form-select { min-height: 45px; border-color: #d7e2ea; border-radius: 10px; color: var(--ink); background-color: var(--card-bg); font-size: .9rem; }
.form-control:focus, .form-select:focus { border-color: var(--primary); box-shadow: 0 0 0 .22rem rgba(var(--primary-rgb), .12); }
textarea.form-control { min-height: auto; resize: vertical; }
.btn { border-radius: 10px; font-size: .85rem; font-weight: 760; }
.btn-primary { --bs-btn-bg: var(--primary); --bs-btn-border-color: var(--primary); --bs-btn-hover-bg: var(--primary-dark); --bs-btn-hover-border-color: var(--primary-dark); box-shadow: 0 6px 14px rgba(var(--primary-rgb), .18); }
.btn-soft, .btn-light-outline { border: 1px solid var(--line); color: #405d72; background: var(--card-bg); }
.btn-soft:hover, .btn-light-outline:hover { color: var(--primary-dark); border-color: #b9d1e2; background: var(--soft); }
.lecture-header { display: flex; align-items: center; justify-content: space-between; gap: 20px; border-bottom: 1px solid var(--line); }
.lecture-footer { display: flex; align-items: center; justify-content: flex-end; gap: 14px; border-top: 1px solid var(--line); background: #f8fafc; }
.lecture-footer > span { color: var(--muted); font-size: .78rem; font-weight: 700; }
.homework-table { min-width: 950px; --bs-table-bg: transparent; }
.homework-table thead th { padding: 12px 14px; border-bottom-color: var(--line); color: #6a8090; background: #f8fafc; font-size: .69rem; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; }
.homework-table tbody td { padding: 14px; border-color: #e8eef3; vertical-align: top; }
.homework-table tbody tr:last-child td { border-bottom: 0; }
.homework-table .form-control { background: #fbfdff; }
.number-col { width: 62px; text-align: center; }
.subject-col { width: 190px; }
.action-col { width: 104px; text-align: center; }
.row-number { padding-top: 25px !important; color: var(--primary-dark) !important; text-align: center; font-size: .86rem; font-weight: 800; }
.row-actions { display: flex; justify-content: center; gap: 6px; padding-top: 7px; }
.mini-action { width: 34px; height: 34px; display: grid; place-items: center; padding: 0; border: 1px solid var(--line); border-radius: 9px; color: #567083; background: var(--card-bg); font-size: 1.1rem; line-height: 1; }
.mini-action:hover { color: var(--primary); border-color: #b8d5e8; background: var(--soft); }
.mini-action.danger:hover { color: var(--danger); border-color: #ecc6ca; background: #fff4f5; }
.mobile-label { display: none; }
.empty-state { padding: 55px 20px; text-align: center; }
.empty-state > span { width: 58px; height: 58px; display: grid; place-items: center; margin: 0 auto 15px; border-radius: 18px; color: var(--primary); background: var(--soft); font-size: 1.5rem; }
.empty-state h3 { margin: 0 0 5px; font-size: 1rem; }
.empty-state p { margin-bottom: 18px; color: var(--muted); font-size: .85rem; }
.action-bar { display: flex; align-items: center; justify-content: space-between; gap: 20px; padding: 18px 20px; border: 1px solid var(--line); border-radius: var(--radius); background: var(--card-bg); box-shadow: var(--shadow); }
.action-note { display: flex; flex-direction: column; }
.action-note strong { font-size: .9rem; }
.action-note span { color: var(--muted); font-size: .78rem; }

.records-toolbar { display: flex; align-items: center; justify-content: space-between; gap: 15px; margin-bottom: 20px; }
.search-field { position: relative; flex: 1; max-width: 580px; }
.search-field span { position: absolute; z-index: 1; left: 15px; top: 10px; color: var(--muted); }
.search-field input { padding-left: 41px; }
.result-count { color: var(--muted); font-size: .8rem; font-weight: 700; }
.records-list { display: grid; gap: 10px; }
.record-card { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 16px; padding: 15px; border: 1px solid var(--line); border-radius: 13px; background: #fbfdff; }
.record-date { width: 56px; padding: 8px 4px; border-radius: 10px; color: var(--primary-dark); background: var(--soft); text-align: center; }
.record-date strong, .record-date small { display: block; }
.record-date strong { font-size: 1.2rem; line-height: 1; }
.record-date small { margin-top: 4px; font-size: .64rem; font-weight: 800; text-transform: uppercase; }
.record-info h3 { margin: 0 0 4px; font-size: .95rem; }
.record-info p { margin: 0; color: var(--muted); font-size: .78rem; }
.record-actions { display: flex; gap: 7px; }
.no-records { padding: 40px; color: var(--muted); text-align: center; }

.upload-preview { height: 110px; display: grid; place-items: center; margin-top: 10px; border: 1px dashed #c8d8e4; border-radius: 12px; background: #f8fafc; overflow: hidden; }
.upload-preview.wide { height: 110px; }
.upload-preview img { max-width: 100%; max-height: 100%; object-fit: contain; }
.color-grid { display: grid; gap: 12px; }
.color-grid label { display: flex; align-items: center; justify-content: space-between; padding: 12px 14px; border: 1px solid var(--line); border-radius: 11px; color: #455e72; font-size: .82rem; font-weight: 700; }
.color-grid input { width: 48px; height: 32px; padding: 2px; border: 1px solid var(--line); border-radius: 8px; background: transparent; }
.theme-sample { display: flex; align-items: center; gap: 12px; margin-top: 22px; padding: 16px; border-radius: 13px; background: var(--soft); }
.theme-sample > span { width: 10px; height: 42px; border-radius: 99px; background: var(--primary); }
.theme-sample div { display: flex; flex-direction: column; }
.theme-sample small { color: var(--muted); }

.modal-content { border: 0; border-radius: 18px; background: var(--card-bg); overflow: hidden; }
.modal-header, .modal-footer { border-color: var(--line); }
.preview-stage { padding: 26px; background: #d7e0e7; }
.a4-sheet { position: relative; width: 794px; margin: 0 auto; color: #18334a; background: #fff; box-shadow: 0 12px 35px rgba(23, 48, 68, .18); font-family: Arial, Helvetica, sans-serif; }
.doc-page { position: relative; width: 794px; display: flex; flex-direction: column; padding: 34px 48px 88px; background: #fff; overflow: hidden; }
.doc-top-stripe { position: absolute; inset: 0 0 auto; height: 10px; background: var(--primary); }
.doc-watermark { position: absolute; right: 15px; bottom: 70px; width: 280px; height: 180px; object-fit: cover; opacity: .035; filter: grayscale(1); }
.doc-header { display: grid; grid-template-columns: 104px 1fr 104px; align-items: center; padding-bottom: 14px; border-bottom: 2px solid var(--primary); text-align: center; }
.doc-logo { width: 98px; height: 66px; object-fit: contain; }
.board-logo { width: 96px; height: 66px; margin-left: auto; object-fit: contain; mix-blend-mode: multiply; }
.doc-school h2 { margin: 0; color: var(--primary-dark); font-size: 26px; font-weight: 800; }
.doc-school p { margin: 5px 0 0; color: #6b8090; font-size: 11px; letter-spacing: .12em; text-transform: uppercase; }
.doc-title { margin: 22px 0 14px; text-align: center; }
.doc-title h1 { margin: 0; font-size: 20px; letter-spacing: .08em; text-transform: uppercase; }
.doc-meta { display: grid; grid-template-columns: repeat(4, 1fr); margin-bottom: 18px; border: 1px solid #cedce6; border-radius: 8px; overflow: hidden; }
.doc-meta > div { padding: 9px 11px; border-right: 1px solid #cedce6; }
.doc-meta > div:last-child { border-right: 0; }
.doc-meta small { display: block; margin-bottom: 3px; color: #738797; font-size: 8px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
.doc-meta strong { font-size: 11px; }
.doc-table { width: 100%; border-collapse: collapse; table-layout: fixed; font-size: 10px; }
.doc-table th { padding: 8px 7px; border: 1px solid var(--primary); color: #fff; background: var(--primary); font-size: 8px; letter-spacing: .07em; text-transform: uppercase; }
.doc-table td { padding: 9px 8px; border: 1px solid #cbd9e3; vertical-align: top; line-height: 1.45; white-space: pre-wrap; overflow-wrap: anywhere; }
.doc-table tr:nth-child(even) td { background: #f6f9fb; }
.doc-table th:first-child, .doc-table td:first-child { width: 7%; text-align: center; }
.doc-table th:nth-child(2), .doc-table td:nth-child(2) { width: 20%; font-weight: 700; }
.doc-signatures { width: 190px; margin: 34px 0 0 auto; }
.signature-box { padding-top: 8px; border-top: 1px solid #728797; text-align: center; font-size: 9px; }
.signature-box strong { display: block; margin-bottom: 2px; font-size: 10px; }
.doc-footer { position: absolute; right: 48px; bottom: 22px; left: 48px; display: flex; align-items: flex-end; justify-content: space-between; gap: 20px; padding-top: 9px; border-top: 1px solid #cfdae3; color: #667d8e; font-size: 8px; line-height: 1.45; }
.doc-footer strong { display: block; color: var(--primary-dark); font-size: 9px; }
.doc-page-number { white-space: nowrap; font-weight: 700; }

.loading-overlay { position: fixed; z-index: 2000; inset: 0; display: grid; place-items: center; background: rgba(20, 40, 56, .42); backdrop-filter: blur(4px); }
.loader-card { display: flex; align-items: center; gap: 11px; padding: 15px 20px; border-radius: 13px; color: var(--ink); background: var(--card-bg); box-shadow: var(--shadow); font-size: .86rem; font-weight: 700; }
.toast { border: 1px solid var(--line); color: var(--ink); background: var(--card-bg); }
.toast-mark { width: 25px; height: 25px; display: grid; place-items: center; border-radius: 50%; color: #fff; background: var(--success); font-size: .75rem; }

[data-bs-theme="dark"] { --page-bg: #0f1922; --card-bg: #172532; --ink: #e7f0f6; --muted: #98aebd; --line: #2b3f4e; --soft: #1c3446; --shadow: 0 12px 32px rgba(0, 0, 0, .2); }
[data-bs-theme="dark"] .school-header { background: #152b3a; }
[data-bs-theme="dark"] .brand-logo { background: #fff; }
[data-bs-theme="dark"] .nav-action, [data-bs-theme="dark"] .icon-button { color: #c0d2df; }
[data-bs-theme="dark"] .nav-action:hover, [data-bs-theme="dark"] .nav-action.active, [data-bs-theme="dark"] .icon-button { background: rgba(255,255,255,.08); }
[data-bs-theme="dark"] .form-control, [data-bs-theme="dark"] .form-select, [data-bs-theme="dark"] .homework-table .form-control { color: var(--ink); background-color: #13212d; border-color: var(--line); }
[data-bs-theme="dark"] .form-control::placeholder { color: #6f8798; }
[data-bs-theme="dark"] .form-select { --bs-form-select-bg-img: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3e%3cpath fill='none' stroke='%23aabac6' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='m2 5 6 6 6-6'/%3e%3c/svg%3e"); }
[data-bs-theme="dark"] .homework-table thead th, [data-bs-theme="dark"] .record-card, [data-bs-theme="dark"] .upload-preview { background: #13212d; }
[data-bs-theme="dark"] .lecture-footer { background: #13212d; }
[data-bs-theme="dark"] .preview-stage { background: #091016; }
[data-bs-theme="dark"] .a4-sheet { color: #18334a; }

@media (max-width: 767.98px) {
  .school-header { height: 70px; }
  .brand-logo { width: 64px; height: 44px; flex-basis: 64px; border-radius: 11px; }
  .brand-copy small { display: none; }
  .brand-copy strong { max-width: 150px; font-size: .88rem; }
  .nav-action { width: 40px; height: 40px; justify-content: center; padding: 0; font-size: 1.05rem; }
  .nav-action span:last-child { display: none; }
  .page-heading { margin-top: 5px; }
  .action-bar { align-items: stretch; flex-direction: column; }
  .action-note { display: none; }
  .action-bar > div:last-child { justify-content: stretch !important; }
  .action-bar .btn { flex: 1; }
  .homework-table-wrap { overflow-x: auto; -webkit-overflow-scrolling: touch; }
  .homework-table { min-width: 850px; }
  .lecture-footer { justify-content: space-between; }
  .records-toolbar, .record-card { align-items: stretch; }
  .record-card { grid-template-columns: auto 1fr; }
  .record-actions { grid-column: 1 / -1; }
  .record-actions .btn { flex: 1; }
  .preview-stage { padding: 12px; overflow: auto; }
  .a4-sheet { transform-origin: top left; }
}

@media print {
  body * { visibility: hidden !important; }
  #documentPreview, #documentPreview * { visibility: visible !important; }
  #documentPreview { position: absolute; inset: 0 auto auto 0; width: 210mm; box-shadow: none; }
  .doc-page { width: 210mm; break-after: page; page-break-after: always; }
  .doc-page:last-child { break-after: auto; page-break-after: auto; }
  @page { size: auto; margin: 0; }
}
