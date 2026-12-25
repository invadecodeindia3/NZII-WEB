import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { DocumentIcon, EarthGlobeIcon, FolderIcon } from "@sanity/icons";
import { schemaTypes } from "./schemaTypes";
import { V4_PAGES, v4SchemaTypes } from "./schemaTypes/v4";

// the website's pages, grouped as in its menu; each opens its one document
const GROUPS = [
  ["site"],
  ["home"],
  ["Who we are", ["who", "people"]],
  ["Research", ["research", "publications", "insights"]],
  ["News & Events", ["news", "gallery"]],
  ["collaborate"],
  ["contact"],
  ["openCalls"],
];

const pageItem = (S, id) => {
  const p = V4_PAGES.find((x) => x.id === id);
  return S.listItem()
    .title(p.title)
    .icon(id === "site" ? EarthGlobeIcon : DocumentIcon)
    .id(p.documentId)
    .schemaType(p.type)
    .child(S.document().schemaType(p.type).documentId(p.documentId).title(p.title));
};

const v4Types = new Set(V4_PAGES.map((p) => p.type));

export default defineConfig({
  name: "default",
  title: "NZII Website CMS",

  projectId: "bz23ff6t",
  dataset: "production",

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .id("website")
          .title("Website")
          .items([
            ...GROUPS.map(([a, ids]) =>
              ids
                ? S.listItem()
                    .title(a)
                    .icon(FolderIcon)
                    .id(`group-${a.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`)
                    .child(S.list().id(`group-${a.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-list`).title(a).items(ids.map((id) => pageItem(S, id))))
                : pageItem(S, a),
            ),
            S.divider(),
            // the earlier website's documents, kept for reference; the current website does not read them
            S.listItem()
              .title("Earlier website (not used now)")
              .id("earlier-website")
              .child(
                S.list()
                  .id("earlier-website-list")
                  .title("Earlier website (not used now)")
                  .items(S.documentTypeListItems().filter((i) => !v4Types.has(i.getId()))),
              ),
          ]),
    }),
  ],

  schema: {
    types: [...v4SchemaTypes, ...schemaTypes],
    // the website's pages are one document each: no new ones from the "Create" menu
    templates: (prev) => prev.filter((t) => !v4Types.has(t.schemaType)),
  },

  document: {
    // a page's document can be edited and published, not deleted or copied
    actions: (prev, { schemaType }) =>
      v4Types.has(schemaType) ? prev.filter(({ action }) => !["delete", "duplicate", "unpublish"].includes(action)) : prev,
  },
});
