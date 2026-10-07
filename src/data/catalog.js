import albumManifest from './my-world.json';
import episodeManifest from './episodes.json';
import delivery from './delivery.json';

const publicUrl = file => import.meta.env.BASE_URL + file;
const imageFiles = Object.fromEntries(Object.entries(delivery.photos).map(([name, file]) => [name, publicUrl(file)]));
export const photoUrl = (name) => imageFiles[name];
const originalPhotos = Object.entries(imageFiles)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([path, image], index) => ({
    id: 'photo-' + path.split('/').pop(), title: 'Recuerdo ' + String(index + 1).padStart(2, '0'),
    image, type: 'photo', description: 'Un instante de nuestra historia. De esos que vale la pena volver a mirar.',
  }));
export const albumPhotos = albumManifest.map((photo, index) => ({
  ...photo, id: photo.existingFile ? 'photo-' + photo.existingFile : 'my-world-' + photo.hash, album: 'My world', type: 'photo',
  image: photo.existingFile ? photoUrl(photo.existingFile) : publicUrl(delivery.memories[photo.hash]),
  title: 'My world · ' + String(index + 1).padStart(3, '0'),
  dateLabel: photo.takenAt ? new Intl.DateTimeFormat('es', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(photo.takenAt + 'T12:00:00')) : 'Sin fecha confirmada',
  description: 'Un recuerdo de My world. ' + (photo.takenAt || 'Sin fecha confirmada.'),
}));
export const photos = [...originalPhotos.filter(photo => !albumPhotos.some(item => item.id === photo.id)), ...albumPhotos];
const videoData = [
  ['video1.mp4', 'Nuestro pequeño gran amor', '9.jpeg', 'La película de nuestros primeros siete meses. El inicio de una historia que continúa.'],
  ['55.mp4', 'Nuestras salidas', '10.jpeg', 'Cada momento contigo vale oro.'],
  ['56.mp4', 'Tus sonrisas', '42.jpeg', 'Mi lugar favorito siempre será contigo.'],
  ['54.mp4', 'Siete meses juntos', '4.jpeg', 'El recuerdo de nuestros primeros siete meses.'],
  ['video.mp4', 'Para volver a ver', '57.jpeg', 'Otro pedacito de nuestra historia.'],
  ['50.mp4', 'Un momento contigo · 01', '23.jpeg', 'Nuestros recuerdos, también en movimiento.'],
  ['51.mp4', 'Un momento contigo · 02', '30.jpeg', 'Un pequeño instante para guardar.'],
  ['52.mp4', 'Un momento contigo · 03', '37.jpeg', 'Porque lo nuestro merece repetirse.'],
  ['53.mp4', 'Un momento contigo · 04', '60.jpeg', 'Todavía nos quedan muchas historias.'],
];
const originalMovies = videoData.map(([file, title, cover, description]) => ({
  id: 'video-' + file, title, image: photoUrl(cover), video: publicUrl(delivery.videos[file]),
  type: 'video', description,
}));
export const recaps = episodeManifest.map(episode => ({
  ...episode, type: 'video', isRecap: true,
  episodeTitle: episode.title, title: episode.monthLabel + ' · ' + episode.title,
  image: episode.posterFile ? import.meta.env.BASE_URL + 'episodes/' + episode.posterFile : albumPhotos.find(photo => photo.hash === episode.coverHash)?.image || photoUrl('4.jpeg'),
  video: import.meta.env.BASE_URL + 'episodes/' + episode.file,
  description: episode.photoCount + ' fotos de ' + episode.monthLabel.toLocaleLowerCase('es') + ', ordenadas por fecha. Música instrumental original, movimientos suaves y fundidos. Todas las fotos fechadas de este mes, sin mezclar otros meses.',
}));
export const movies = [...originalMovies, ...recaps];
export const featured = { ...movies[0], image: photoUrl('4.jpeg') };
export const catalog = [...movies, ...photos];
