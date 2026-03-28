const icons = {
  "solar:arrow-right-linear": `<path d="M5 12h14"/><path d="m13 5 7 7-7 7"/>`,
  "solar:document-text-linear": `<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h8"/><path d="M8 9h2"/>`,
  "solar:bell-bing-linear": `<path d="M15 17h5l-1.4-1.4A2 2 0 0 1 18 14.2V11a6 6 0 1 0-12 0v3.2a2 2 0 0 1-.6 1.4L4 17h5"/><path d="M10 17a2 2 0 0 0 4 0"/><path d="M18 4a3 3 0 0 1 3 3"/>`,
  "solar:check-circle-linear": `<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.3 2.3 4.7-4.8"/>`,
  "solar:server-linear": `<rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/><path d="M7 7h.01"/><path d="M7 17h.01"/>`,
  "solar:history-linear": `<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/><path d="M12 7v5l4 2"/>`,
  "solar:global-linear": `<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a15 15 0 0 1 0 18"/><path d="M12 3a15 15 0 0 0 0 18"/>`,
  "solar:pen-new-square-linear": `<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z"/>`,
  "solar:calendar-date-linear": `<path d="M8 2v4"/><path d="M16 2v4"/><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M3 10h18"/><path d="M8 14h4v4H8z"/>`,
  "solar:shield-keyhole-linear": `<path d="M12 3 5 6v6c0 4.2 2.8 8.1 7 9 4.2-.9 7-4.8 7-9V6Z"/><path d="M12 11a1.5 1.5 0 0 0-1.5 1.5c0 .7.5 1.3 1.1 1.5V16h.8v-2c.7-.2 1.1-.8 1.1-1.5A1.5 1.5 0 0 0 12 11Z"/>`,
  "solar:keyboard-linear": `<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9h.01"/><path d="M10 9h.01"/><path d="M13 9h.01"/><path d="M16 9h.01"/><path d="M7 13h10"/>`,
  "solar:tuning-square-2-linear": `<path d="M4 21v-7"/><path d="M4 10V3"/><path d="M12 21v-9"/><path d="M12 8V3"/><path d="M20 21v-5"/><path d="M20 12V3"/><path d="M2 14h4"/><path d="M10 8h4"/><path d="M18 16h4"/>`,
  "solar:plain-2-linear": `<path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4Z"/>`,
  "solar:people-nearby-linear": `<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/>`,
  "solar:calendar-linear": `<path d="M8 2v4"/><path d="M16 2v4"/><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M3 10h18"/>`,
  "solar:servers-linear": `<rect x="4" y="4" width="16" height="5" rx="2"/><rect x="4" y="10" width="16" height="5" rx="2"/><rect x="4" y="16" width="16" height="4" rx="2"/><path d="M8 6.5h.01"/><path d="M8 12.5h.01"/><path d="M8 18h.01"/>`,
  "solar:chat-square-like-linear": `<path d="M7 18H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-7l-4 3z"/><path d="m9 10 2 2 4-4"/>`,
  "solar:star-bold": `<path fill="currentColor" stroke="none" d="m12 2.8 2.8 5.8 6.4.9-4.6 4.4 1.1 6.3L12 17.1 6.3 20.2l1.1-6.3L2.8 9.5l6.4-.9L12 2.8Z"/>`,
  "solar:alt-arrow-down-linear": `<path d="m6 9 6 6 6-6"/>`,
  "solar:graph-linear": `<path d="M4 19h16"/><path d="M6 16V8"/><path d="M12 16V5"/><path d="M18 16v-3"/>`,
  "solar:settings-linear": `<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h.1A1.7 1.7 0 0 0 10 3.2V3a2 2 0 1 1 4 0v.2a1.7 1.7 0 0 0 1 1.5h.1a1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.2a1.7 1.7 0 0 0-1.4 1Z"/>`,
  "solar:checklist-linear": `<path d="M9 6h11"/><path d="M9 12h11"/><path d="M9 18h11"/><path d="m4 6 1.5 1.5L7.5 5"/><path d="m4 12 1.5 1.5L7.5 11"/><path d="m4 18 1.5 1.5L7.5 17"/>`,
  "solar:trash-bin-2-linear": `<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="m19 6-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>`,
  "solar:list-check-linear": `<path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="m3 6 1 1 2-2"/><path d="m3 12 1 1 2-2"/><path d="m3 18 1 1 2-2"/>`,
  "solar:stop-circle-linear": `<circle cx="12" cy="12" r="9"/><rect x="9" y="9" width="6" height="6" rx="1"/>`,
  "solar:chart-2-linear": `<path d="M4 19h16"/><path d="M7 16V9"/><path d="M12 16V5"/><path d="M17 16v-4"/>`,
  "solar:question-circle-linear": `<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4.2 1.8c-.9.8-1.7 1.3-1.7 2.7"/><path d="M12 17h.01"/>`,
  "solar:lightbulb-linear": `<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V18h6v-1.3c0-.8.3-1.5 1-2A7 7 0 0 0 12 2Z"/>`
};

function escapeAttribute(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll(`"`, "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export function getIconMarkup(name) {
  return icons[name] ?? icons["solar:document-text-linear"];
}

export function renderIconSvg({ name, className = "", strokeWidth = "1.5" }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${escapeAttribute(strokeWidth)}" stroke-linecap="round" stroke-linejoin="round" class="${escapeAttribute(`iconify-inline ${className}`.trim())}" aria-hidden="true">${getIconMarkup(name)}</svg>`;
}
