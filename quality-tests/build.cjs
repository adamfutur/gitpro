const { build } = require('esbuild');
const path = require('node:path');
const root = path.resolve(__dirname, '../gitverse-ai/src');
build({
  entryPoints: {
    status: path.join(root, 'lib/status.ts'),
    time: path.join(root, 'lib/time.ts'),
    languageColors: path.join(root, 'lib/languageColors.ts'),
    api: path.join(root, 'api.ts'),
  },
  outdir: path.join(__dirname, 'dist'),
  outExtension: { '.js': '.cjs' },
  platform: 'node',
  target: 'node22',
  format: 'cjs',
  bundle: true,
  define: { 'import.meta.env.VITE_API_URL': JSON.stringify('https://gitcat.test') },
}).catch(error => { console.error(error); process.exitCode = 1; });
