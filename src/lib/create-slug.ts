import { GENERATE_SLUG_FROM_TITLE } from "~/config";

export default function (title: string, staticSlug: string) {
  if (!GENERATE_SLUG_FROM_TITLE) {
    return staticSlug;
  }
  return title
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]/g, "")
    .replace(/^-+|-+$/g, "");
}
