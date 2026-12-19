import { mkdirSync, writeFileSync } from 'node:fs';
import { HERO, FOCUSTB, EZAD, NINETYSIX, DOOMSDAY, CHARACTER, MOON, LORE } from './assets-data.mjs';
mkdirSync('public', { recursive: true });
for (const [name, data] of [['hero.jpg',HERO],['focustb.jpg',FOCUSTB],['ezad.jpg',EZAD],['96.jpg',NINETYSIX],['doomsday.jpg',DOOMSDAY],['character.png',CHARACTER],['moon.jpg',MOON],['lore.jpg',LORE]]) {
  writeFileSync('public/' + name, Buffer.from(data.replace(/\s/g,''), 'base64'));
}
console.log('redeemer build: artwork written to public/');
