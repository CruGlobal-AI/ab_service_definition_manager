/**
 * appSlug
 * Turn an App's design-time .name into a URL-safe slug for the Mobile PWA's
 * pretty URLs: /{tenant}/mobile/{slug}
 *    "kitchen_pwa"      -> "kitchen-pwa"
 *    "Kitchen Sink PWA" -> "kitchen-sink-pwa"
 *
 * We use .name (not .label) because .label is translated, so it can be
 * different for each language. .name does not change.
 *
 * NOTE: ABDesigner (ui_work_pwa_display.js) has a copy of this function.
 * Keep them the same.
 * @param {string} name
 * @return {string}
 */
export default function appSlug(name) {
   return String(name || "")
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
}
