import { renderIconSvg } from "../lib/icons.js";

export default function Icon({ name, className = "", strokeWidth = "1.5" }) {
  return (
    <span
      aria-hidden="true"
      className={className ? `icon-slot ${className}` : "icon-slot"}
      dangerouslySetInnerHTML={{ __html: renderIconSvg({ name, strokeWidth }) }}
    />
  );
}
