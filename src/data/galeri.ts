// GALERI ASET: membaca otomatis semua gambar di folder galeri/<kategori>/ (lihat galeri/BACA-SAYA.txt).

export interface AsetItem { title: string; src: string; file: string }
export interface AsetKategori { title: string; items: AsetItem[] }

const files = import.meta.glob('/galeri/*/*.{png,jpg,jpeg,webp,svg,gif,PNG,JPG,JPEG,WEBP,SVG}', {
  eager: true, query: '?url', import: 'default',
}) as Record<string, string>;

/** "01-main-menu" -> "Main menu", "iconNewGame" -> "Icon new game" */
function label(name: string) {
  const words = name.replace(/\.[^.]+$/, '').replace(/^\d+[-_ ]*/, '').replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[-_]+/g, ' ').trim().toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

const byFolder = new Map<string, AsetItem[]>();
for (const [path, src] of Object.entries(files)) {
  const [, , folder, file] = path.split('/');
  if (!folder || !file) continue;
  const list = byFolder.get(folder) ?? [];
  list.push({ title: label(file), src, file });
  byFolder.set(folder, list);
}

const collator = new Intl.Collator('id', { numeric: true });
export const galeri: AsetKategori[] = [...byFolder.keys()].sort(collator.compare).map((folder) => ({
  title: label(folder),
  items: byFolder.get(folder)!.sort((a, b) => collator.compare(a.file, b.file)),
}));
