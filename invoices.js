// Sample 1 of 3: a web app. Change the words, the screens and the link at the bottom.
globalThis.invoiceDemo = (() => {
  const side = `<nav class="side"><b>Acme Invoices</b><span class="on">Invoices</span><span>Clients</span><span>Reports</span></nav>`;
  const row = (who, no, sum, state) => `<tr><td>${who}</td><td class="no">${no}</td><td class="sum">${sum}</td><td><em class="${state.toLowerCase()}">${state}</em></td></tr>`;
  const table = (first = "") => `<table><thead><tr><th>Client</th><th class="no">Number</th><th class="sum">Amount</th><th>Status</th></tr></thead><tbody>${first}
    ${row("Birch &amp; Co", "0041", "$840.00", "Paid")}${row("Lumen Studio", "0040", "$2,310.00", "Paid")}${row("Oak Court", "0039", "$560.00", "Late")}${row("Pier Nine", "0038", "$1,975.00", "Paid")}</tbody></table>`;

  return {
    title: "Send an invoice",
    url: "app.acme.example",
    accent: "#22664f",
    height: 420,
    phoneHeight: 440,
    screens: {
      list: `<div class="app">${side}<main><header><h2>Invoices</h2><button class="primary" data-tap="new">New invoice</button></header>${table()}</main></div>`,
      form: `<div class="app">${side}<main><header><h2>New invoice</h2></header><div class="form">
        <label>Client<input data-tap="client" placeholder="Who is it for?"></label>
        <label>Amount (USD)<input data-tap="amount" placeholder="0.00" inputmode="decimal"></label>
        <label>Due<span class="fixed">In 14 days</span></label>
        <button class="primary" data-tap="send">Send invoice</button></div></main></div>`,
      sent: `<div class="app">${side}<main><header><h2>Invoices</h2><p class="toast">Invoice 0042 sent to Harbor Cafe</p></header>${table(row("Harbor Cafe", "0042", "$1,250.00", "Sent").replace("<tr>", '<tr class="new">'))}</main></div>`,
    },
    steps: [
      { screen: "list", tap: "new", say: "Press New invoice to bill a client." },
      { screen: "form", tap: "client", type: "Harbor Cafe", say: "Say who it is for. Press the field and it fills in." },
      { screen: "form", tap: "amount", type: "1,250.00", say: "Put in the amount." },
      { screen: "form", tap: "send", say: "Send it. Your client gets a link to pay." },
      { screen: "sent", say: "Sent. That was the whole job.", cta: { label: "Start free", href: "#start" } },
    ],
    css: `
.app{display:grid;grid-template-columns:168px minmax(0,1fr);min-height:420px;background:#fff;color:#1d2420;font-size:14px}
.app .side{display:flex;flex-direction:column;gap:4px;padding:16px 12px;background:#f2f5f2;border-right:1px solid #e2e8e3}
.app .side b{padding:0 8px 12px;font-size:14px}
.app .side span{padding:6px 8px;border-radius:6px;color:#57625b}
.app .side .on{background:#e0eae3;color:#1d2420}
.app main{padding:20px 24px;min-width:0}
.app header{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:40px;margin-bottom:16px}
.app h2{margin:0;font-size:20px;font-weight:600}
.app button.primary{min-height:40px;padding:0 16px;border:0;border-radius:8px;background:#22664f;color:#fff;font-weight:600;white-space:nowrap}
.app table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}
.app th{padding:8px 0;text-align:left;font-size:12px;font-weight:500;color:#6b756e;border-bottom:1px solid #dde4de}
.app td{padding:12px 8px 12px 0;border-bottom:1px solid #edf1ee}
.app .sum{text-align:right;padding-right:20px}
.app .no{color:#6b756e}
.app em{display:inline-block;padding:2px 8px;border-radius:99px;font-style:normal;font-size:12px;background:#e7f0ea;color:#1d5a43}
.app em.late{background:#f8e9e4;color:#94361f}
.app em.sent{background:#e8eef8;color:#2a4d8f}
.app tr.new td{background:#f1f7f3}
.app .toast{margin:0;padding:8px 12px;border-radius:8px;background:#1d2420;color:#fff;font-size:13px}
.app .form{display:grid;gap:14px;max-width:340px}
.app label{display:grid;gap:6px;font-size:13px;color:#57625b}
.app input,.app .fixed{width:100%;height:40px;padding:0 12px;border:1px solid #cfd8d1;border-radius:8px;background:#fff;color:#1d2420;font-size:14px;line-height:38px}
.app .form button.primary{justify-self:start;margin-top:4px}
@container (max-width:600px){
  .app{grid-template-columns:minmax(0,1fr);align-content:start}
  .app .side{flex-direction:row;align-items:center;justify-content:space-between;padding:10px 16px;border-right:0;border-bottom:1px solid #e2e8e3}
  .app .side b{padding:0}
  .app .side span{display:none}
  .app main{padding:16px}
  .app header{flex-wrap:wrap}
  .app .no{display:none}
  .app .sum{padding-right:12px}
  .app .form{max-width:none}
}`,
  };
})();
