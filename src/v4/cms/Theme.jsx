/**
 * The site's colours from Sanity (Whole site → Colours and background). Each colour left as it is keeps the
 * design's own; a changed one is set for every page, in light mode, dark mode or both.
 * The Open Calls microsite takes the same colours (public/open-calls/cms.js).
 */
import React from 'react';
import { useCms } from './cms';
import { BRAND, DARK, LIGHT } from './themeFields';

const HEX = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;
// the three groups in Sanity: Whole site → Colours and background → Brand colours / Light mode / Dark mode
const rules = (group, list, colour) =>
  list
    .map(([k, vars, d]) => {
      const v = colour(`site.colours.${group}.${k}`, d);
      return HEX.test(v) && v.toLowerCase() !== d ? vars.map((n) => `${n}:${v}`).join(';') : '';
    })
    .filter(Boolean)
    .join(';');

export const Theme = () => {
  const { colour } = useCms();
  const brand = rules('brand', BRAND, colour);
  const light = rules('lightMode', LIGHT, colour);
  const dark = rules('darkMode', DARK, colour);
  const bodyLight = colour('site.colours.lightMode.background', '#fffcf6');
  const bodyDark = colour('site.colours.darkMode.darkBackground', '#14243a');
  let css = '';
  if (brand) css += `.v4-shell.v4-shell{${brand}}`;
  if (light) css += `html:not([data-mode="dark"]) .v4-shell.v4-shell{${light}}`;
  if (dark) css += `html[data-mode="dark"] .v4-shell.v4-shell{${dark}}`;
  if (HEX.test(bodyLight) && bodyLight.toLowerCase() !== '#fffcf6') css += `html:not([data-mode="dark"]) body{background:${bodyLight}}`;
  if (HEX.test(bodyDark) && bodyDark.toLowerCase() !== '#14243a') css += `html[data-mode="dark"] body{background:${bodyDark}}`;
  return css ? <style data-cms-theme="">{css}</style> : null;
};
