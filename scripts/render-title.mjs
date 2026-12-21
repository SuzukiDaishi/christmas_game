// Offline only. Use Playwright with Chromium and ffmpeg with libwebp_anim.
// Supply PLAYWRIGHT_MODULE (an absolute file path) and CHROME_PATH to reuse
// an external Playwright installation. Pass a frame number for a proof.
import { createServer } from 'vite';
import { mkdir, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';

const { PLAYWRIGHT_MODULE, CHROME_PATH, FFMPEG } = process.env;
const proof = process.argv[2] === undefined ? null : Number(process.argv[2]);
if (proof !== null && (!Number.isInteger(proof) || proof < 0 || proof >= 80)) {
  throw new Error('Specify a frame from 0 to 79, or omit it to render the entire loop.');
}
const { chromium } = await import(PLAYWRIGHT_MODULE ? pathToFileURL(PLAYWRIGHT_MODULE) : 'playwright');
const dir = 'previews/title';
await mkdir(dir, {recursive:true});
const server = await createServer({
  configFile:false, server:{host:'127.0.0.1', hmr:false, port:5389},
  plugins:[{
    name:'title-render',
    configureServer(vite) {
      vite.middlewares.use('/shot.html', (_, res) => {
        res.setHeader('Content-Type', 'text/html');
        res.end('<!doctype html><title>Asahibashi</title>');
      });
    },
  }],
});
function encode(...args) {
  const result = spawnSync(FFMPEG || 'ffmpeg', ['-v','error','-y',...args], {stdio:'inherit',windowsHide:true});
  if (result.status !== 0) throw result.error ?? Error('WebP encoding failed');
}
const browser = await chromium.launch({headless:true, executablePath:CHROME_PATH, args:['--enable-webgl','--enable-unsafe-swiftshader']});
try {
  await server.listen();
  for (const [name, tall, quality] of [['wide',false,'82'], ['tall',true,'65']]) {
    const page = await browser.newPage();
    const errors = [];
    page.on('console', msg => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(server.resolvedUrls.local[0]+'shot.html');
    await page.evaluate(async tall => {
      const { createShot } = await import('/scripts/title/scene.js');
      window.draw = await createShot(tall);
    }, tall);
    for (let i = 0; i < (proof === null ? 80 : 1); i++) {
      const frame = proof ?? i;
      const data = await page.evaluate(f => window.draw(f),frame);
      if (errors.length) throw Error(errors.join('\n'));
      await writeFile(dir+'/'+name+String(frame).padStart(2,'0')+'.png', Buffer.from(data,'base64'));
      if (i % 10 === 0) console.log(name, frame);
    }
    await page.close();
    if (proof !== null) continue;
    encode('-framerate','50/3','-i',dir+'/'+name+'%02d.png','-frames:v','80',
      '-c:v','libwebp_anim','-quality',quality,'-compression_level','5','-loop','0','src/asahibashi-'+name+'.webp');
    encode('-i',dir+'/'+name+'00.png','-quality','84','src/ishikari-still-'+name+'.webp');
  }
} finally {
  await browser.close();
  await server.close();
}
