import { renderIconSvg } from "./icons.js";

function parseAttributes(rawAttributes) {
  const attributes = {};
  for (const match of rawAttributes.matchAll(/([:@\w-]+)="([^"]*)"/g)) {
    attributes[match[1]] = match[2];
  }
  return attributes;
}

export function inlineLegacyIcons(html) {
  return html.replace(/<iconify-icon([^>]*)><\/iconify-icon>/g, (_, rawAttributes) => {
    const attributes = parseAttributes(rawAttributes);
    return renderIconSvg({
      name: attributes.icon,
      className: attributes.class ?? "",
      strokeWidth: attributes["stroke-width"] ?? "1.5"
    });
  });
}

export function cleanLegacyHead(headHtml) {
  return headHtml
    .replace(/<meta charset="UTF-8">\s*/i, "")
    .replace(/<meta name="viewport" content="width=device-width, initial-scale=1\.0">\s*/i, "")
    .replace(/<meta name="description"[\s\S]*?>\s*/i, "")
    .replace(/<script src="https:\/\/cdn\.tailwindcss\.com"><\/script>\s*/i, "")
    .replace(/<script src="https:\/\/code\.iconify\.design\/iconify-icon\/1\.0\.7\/iconify-icon\.min\.js"><\/script>\s*/i, "")
    .replace(/<style>[\s\S]*?<\/style>\s*/i, "")
    .replace(/<title>[\s\S]*?<\/title>/i, "")
    .trim();
}

export function cleanLegacyFragment(html) {
  return inlineLegacyIcons(
    html.replaceAll(' target="_blank"', ' target="_blank" rel="noreferrer"')
  );
}
