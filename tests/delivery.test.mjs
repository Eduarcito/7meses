import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const json = file => JSON.parse(readFileSync(path.join(root, file), 'utf8'));
const delivery = json('src/data/delivery.json');
const album = json('src/data/my-world.json');
const episodes = json('src/data/episodes.json');
const media = path.join(root, 'public/web');

test('all gallery photos and nine extras have prepared copies', () => {
  assert.equal(json('src/data/cover.json').file, delivery.photos['4.jpeg']);
  assert.equal(Object.keys(delivery.photos).length, 58);
  assert.equal(Object.keys(delivery.videos).length, 9);
  assert.equal(album.length, 945);
  for (const photo of album) assert.ok(photo.existingFile ? delivery.photos[photo.existingFile] : delivery.memories[photo.hash]);
  for (const section of Object.values(delivery)) for (const file of Object.values(section)) {
    assert.ok(!file.includes('..'));
    assert.ok(existsSync(path.join(media, file)), file);
    assert.ok(statSync(path.join(media, file)).size > 0);
  }
});
test('all season chapters and preview exist, with exact monthly coverage', () => {
  assert.equal(episodes.length, 12);
  for (const [index, episode] of episodes.entries()) {
    assert.equal(episode.episode, index + 1);
    const expected = album.filter(photo => photo.takenAt?.startsWith(episode.month)).map(photo => photo.hash).sort();
    assert.deepEqual([...episode.photoHashes].sort(), expected);
    for (const file of [episode.file, episode.posterFile]) assert.ok(existsSync(path.join(media, 'episodes', file)), file);
  }
  assert.ok(existsSync(path.join(media, 'episodes/season-1-preview.mp4')));
});
test('deployment photo folders contain only WebP copies, not original JPEGs', () => {
  for (const folder of ['photos', 'memories']) {
    for (const file of readdirSync(path.join(media, folder))) assert.match(file, /-web1\.webp$/);
  }
});
