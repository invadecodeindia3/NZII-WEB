import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

// IIT Delhi build (`npm run build:iitd`, VITE_V4_ONLY=1): the V4 site sits at the domain root, so its
// "/v4", "/v4/page" and "/v4#id" links become "/", "/page" and "/#id". Only quoted path literals are touched.
const stripV4 = (code) =>
  code
    .replace(/(['"`])\/v4(?=['"`])/g, '$1/')
    .replace(/(['"`])\/v4\//g, '$1/')
    .replace(/(['"`])\/v4(?=[#?])/g, '$1/');

const v4AtRoot = () => {
  let outDir;
  return {
    name: 'nzii-v4-at-root',
    enforce: 'pre',
    configResolved(config) {
      outDir = config.build.outDir;
    },
    transform(code, id) {
      if (/[\\/]src[\\/]v4[\\/].*\.(jsx?|tsx?)$/.test(id)) return { code: stripV4(code), map: null };
    },
    // the Open Calls microsite is copied from public/ as is, so its links are fixed in the output
    closeBundle() {
      const dir = path.resolve(__dirname, outDir, 'open-calls');
      for (const f of fs.readdirSync(dir).filter((f) => /\.(html|js)$/.test(f))) {
        const p = path.join(dir, f);
        fs.writeFileSync(p, stripV4(fs.readFileSync(p, 'utf8')));
      }
      // server-only files (the EOI form's PHP script) from iitd/, and the form pointed at that script
      fs.cpSync(path.resolve(__dirname, 'iitd'), path.resolve(__dirname, outDir), { recursive: true });
      const oc = path.join(dir, 'index.html');
      const html = fs.readFileSync(oc, 'utf8');
      if (!html.includes('data-endpoint=""')) throw new Error('open-calls/index.html: data-endpoint="" not found');
      fs.writeFileSync(oc, html.replace('data-endpoint=""', 'data-endpoint="/open-calls/eoi-submit.php"'));
    },
  };
};

export default defineConfig(() => {
  return {
    plugins: [...(process.env.VITE_V4_ONLY === '1' ? [v4AtRoot()] : []), react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      port: 5173,
      host: '0.0.0.0',
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
