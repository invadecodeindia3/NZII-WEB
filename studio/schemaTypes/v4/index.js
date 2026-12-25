/**
 * The Studio's documents for the website: one per page, in the site's order, made from ./generated.js
 * (which `npm run cms:extract` writes from the website's code). Each document has the page's sections, top to
 * bottom; each section the words, pictures and lists on it. Edits show on the website as soon as they are published.
 */
import { V4_DOCS } from './generated';
import { ColourInput } from './ColourInput';

// kept by the site, not by editors: which of its own files a picture or document started as
const hiddenFields = [
  { name: 'local', type: 'string', hidden: true, readOnly: true },
  { name: 'localSm', type: 'string', hidden: true, readOnly: true },
  { name: 'localXl', type: 'string', hidden: true, readOnly: true },
  { name: 'seed', type: 'string', hidden: true, readOnly: true },
];

const richText = {
  type: 'array',
  of: [
    {
      type: 'block',
      styles: [{ title: 'Normal', value: 'normal' }],
      lists: [],
      marks: {
        decorators: [
          { title: 'Bold', value: 'strong' },
          { title: 'Italic', value: 'em' },
          { title: 'Teal', value: 'teal' },
          { title: 'Keep on one line', value: 'nowrap' },
        ],
        annotations: [
          {
            name: 'link',
            type: 'object',
            title: 'Link',
            fields: [
              { name: 'href', type: 'string', title: 'Address', description: 'A web address, an email (mailto:…), or a page of this site such as /news-events' },
              { name: 'person', type: 'boolean', title: 'A person’s profile (shown in the style for names)' },
              { name: 'newTab', type: 'boolean', title: 'Open in a new tab' },
            ],
          },
        ],
      },
    },
  ],
};

const PREVIEW_TITLE = ['title', 'name', 'question', 'text', 'label', 'id', 'url', 'video'];
const PREVIEW_MEDIA = ['image', 'photo', 'logo', 'face', 'badge'];

const field = (f) => {
  const base = { name: f.name, title: f.title };
  if (f.description) base.description = f.description;
  switch (f.type) {
    case 'string':
      return { ...base, type: 'string', ...(f.options ? { options: { list: f.options } } : {}) };
    case 'text':
      return { ...base, type: 'text', rows: 3 };
    case 'colour':
      return {
        ...base,
        type: 'string',
        description: f.description || 'Pick a colour, or type its code (e.g. #2b9d8f). It changes on every page.',
        options: { original: f.original },
        components: { input: ColourInput },
        validation: (R) => R.regex(/^#[0-9a-fA-F]{6}$/, { name: 'colour code' }).error('A colour code such as #2b9d8f'),
      };
    case 'boolean':
    case 'number':
      return { ...base, type: f.type };
    case 'image':
      return {
        ...base,
        type: 'image',
        options: { hotspot: true },
        fields: [{ name: 'alt', type: 'string', title: 'Description of the picture', description: 'What the picture shows, for people who cannot see it' }, ...hiddenFields],
      };
    case 'file':
      return { ...base, type: 'file', options: { accept: '.pdf' }, fields: hiddenFields.filter((h) => h.name === 'local' || h.name === 'seed') };
    case 'rich':
      return { ...base, ...richText };
    case 'object':
      return { ...base, type: 'object', options: { collapsible: true, collapsed: false }, fields: f.fields.map(field) };
    case 'array':
      if (f.of.type === 'object') {
        const fields = f.of.fields.map(field);
        const title = PREVIEW_TITLE.find((n) => fields.some((x) => x.name === n && (x.type === 'string' || x.type === 'text')));
        const media = PREVIEW_MEDIA.find((n) => fields.some((x) => x.name === n && x.type === 'image'));
        return {
          ...base,
          type: 'array',
          of: [{ type: 'object', name: f.of.name, title: f.title, fields, preview: { select: { title: title || fields[0].name, ...(media ? { media } : {}) } } }],
        };
      }
      return { ...base, type: 'array', of: [{ type: f.of.type === 'text' ? 'text' : 'string' }] };
    default:
      return { ...base, type: 'string' };
  }
};

export const v4TypeName = (id) => `v4_${id}`;
export const V4_PAGES = V4_DOCS.map((d) => ({ id: d.id, title: d.title, type: v4TypeName(d.id), documentId: `page-${d.id}` }));

export const v4SchemaTypes = V4_DOCS.map((d) => ({
  name: v4TypeName(d.id),
  title: d.title,
  type: 'document',
  // each section of the page is a tab along the top of the document, in the page's order
  // it opens on the first section of the page itself (the browser tab title is rarely what one comes to change)
  groups: d.fields.map((f) => ({ name: f.name, title: f.title, default: f.name === (d.fields.find((x) => x.name !== 'page') || d.fields[0]).name })),
  fields: d.fields.map((f) => {
    const out = field(f);
    out.group = f.name;
    if (out.type === 'object') out.options = { collapsible: false };
    return out;
  }),
  preview: { prepare: () => ({ title: d.title }) },
}));
