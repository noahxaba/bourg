/* Assemble les plans tournés et la musique : deux MP4 verticaux 1080 × 1920 à 60 images par seconde, avec et sans texte.
     node tools/trailers/monte.js teaser-1 [--dossier=/tmp/teasers]   →   /tmp/teasers/teaser-1.mp4 et teaser-1-sans-texte.mp4 */
const fs = require('fs'), path = require('path'), { execFileSync, spawn } = require('child_process');
const args = process.argv.slice(2), nom = args.find(a => !a.startsWith('--')), base = (args.find(a => a.startsWith('--dossier=')) || '').split('=')[1] || '/tmp/teasers';
const dir = path.join(base, nom), plans = Object.entries(require('./' + nom).plans).sort((a, b) => a[1].debut - b[1].debut), son = path.join(dir, 'musique.wav');
execFileSync('python3', [path.join(__dirname, `musique-${nom}.py`), son], { stdio: 'inherit' });
for (const [suffixe, k] of [['', 'texte'], ['-sans-texte', 'image']]) {
  const liste = path.join(dir, `liste${suffixe}.txt`);
  fs.writeFileSync(liste, plans.map(([p, d]) => `file '${path.join(dir, `${p}-${k === 'texte' && d.texte ? 'texte' : 'image'}.mkv`)}'\n`).join(''));
  spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', liste, '-i', son,
    '-vf', 'scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuv420p', '-r', '60',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '14', '-tune', 'animation', '-profile:v', 'high', '-g', '60', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
    '-c:a', 'aac', '-b:a', '256k', '-map_metadata', '-1', '-movflags', '+faststart', path.join(base, `${nom}${suffixe}.mp4`)], { stdio: 'inherit' }).on('close', c => console.log(nom + suffixe, c ? 'échec' : 'prêt'));
}
