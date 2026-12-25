/**
 * A colour field: a swatch to pick the colour, and the colour's code (#rrggbb) to type or paste.
 * "Reset" puts back the design's own colour.
 */
import React from 'react';
import { set, unset } from 'sanity';

const HEX = /^#([0-9a-f]{6})$/i;
const box = { display: 'flex', alignItems: 'center', gap: 10 };
const swatch = { width: 44, height: 34, padding: 0, border: '1px solid #ccc', borderRadius: 6, background: 'none', cursor: 'pointer' };
const text = { width: 110, height: 32, padding: '0 8px', border: '1px solid #ccc', borderRadius: 6, font: '14px ui-monospace, monospace' };
const btn = { height: 32, padding: '0 10px', border: '1px solid #ccc', borderRadius: 6, background: '#f6f6f6', cursor: 'pointer' };

export const ColourInput = (props) => {
  const { value, onChange, schemaType, elementProps } = props;
  const original = schemaType.options && schemaType.options.original;
  const v = typeof value === 'string' && HEX.test(value) ? value : original || '#000000';
  const put = (x) => onChange(x ? set(x.toLowerCase()) : unset());
  return (
    <div style={box}>
      <input type="color" style={swatch} value={v} onChange={(e) => put(e.target.value)} aria-label="Pick a colour" />
      <input {...elementProps} type="text" style={text} value={value || ''} placeholder={original} onChange={(e) => put(e.target.value.trim())} />
      {original && value && value.toLowerCase() !== original && (
        <button type="button" style={btn} onClick={() => put(original)}>Reset to {original}</button>
      )}
    </div>
  );
};
