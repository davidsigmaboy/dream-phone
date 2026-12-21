import fs from 'fs';
const names = ['camera_triple','joystick','dpad','rotary_dial','copter_blade','bell','rocket','trackball'];
const models = {};
for (const n of names) models[n] = fs.readFileSync(`models/${n}.glb`).toString('base64');
const tpl = fs.readFileSync('src/template.html', 'utf8');
fs.mkdirSync('site', { recursive: true });
fs.writeFileSync('site/index.html', tpl.replace('__MODELS__', () => JSON.stringify(models)));
console.log('built site/index.html', fs.statSync('site/index.html').size, 'bytes');
