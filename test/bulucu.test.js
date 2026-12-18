const fs = require('fs'), vm = require('vm');
const src = fs.readFileSync(require('path').join(__dirname, '..', 'index.html'), 'utf8');
const code = src.split('/*FINDER-START*/')[1].split('/*FINDER-END*/')[0];
const ctx = {}; vm.createContext(ctx); vm.runInContext(code + '\nthis.f = maksimumKapasiteBul;', ctx);
const W = (text, x0, y0, w = 20 * text.length, h = 50) => ({ text, bbox: { x0, y0, x1: x0 + w, y1: y0 + h } });
const B = lines => [{ paragraphs: [{ lines: lines.map(words => ({ words })) }] }];
const cases = [
  ['ı/i hatası, % ayrı kelime', B([[W('Maksımum', 100, 600), W('Kapasıte', 300, 600), W('%', 900, 600), W('87', 930, 600)]]), 87],
  ['İngilizce l/i hatası, "87 %"', B([[W('Maximum', 100, 600), W('Capaclty', 280, 600), W('87', 900, 600), W('%', 950, 600)]]), 87],
  ['değer ayrı satırda sağda', B([[W('Maksimum', 100, 600), W('Kapasite', 300, 600)], [W('%92', 950, 605)]]), 92],
  ['yapışık "Kapasite%87"', B([[W('Maksimum', 100, 600), W('Kapasite%87', 300, 600)]]), 87],
  ['O yerine 0: "%8O"', B([[W('Maksimum', 100, 600), W('Kapasite', 300, 600), W('%8O', 900, 600)]]), 80],
  ['% okunmamış: "87"', B([[W('Maximum', 100, 600), W('Capacity', 280, 600), W('87', 900, 600)]]), 87],
  ['dikkat dağıtıcı %100 üstte, değer altta', B([[W('Pil', 100, 400), W('Düzeyi', 170, 400), W('%100', 900, 400)], [W('Maksimum', 100, 600), W('Kapasite', 300, 600)], [W('%79', 100, 680)]]), 79],
  ['%80 Sınırı çok aşağıda, değer yok', B([[W('Maksimum', 100, 600), W('Kapasite', 300, 600)], [W('%80', 100, 1300), W('Sınırı', 200, 1300)]]), null],
  ['ifade yok', B([[W('Pil', 100, 400), W('Düzeyi', 170, 400), W('%64', 900, 400)]]), null],
];
let ok = 0;
for (const [name, blocks, exp] of cases) {
  const r = ctx.f(blocks, 1);
  const pass = r.value === exp;
  ok += pass;
  console.log((pass ? 'GEÇTİ ' : 'KALDI ') + name.padEnd(42) + ' -> ' + r.value + (r.phrase ? ' (' + r.phrase + ', ' + (r.where || 'değer yok') + ')' : ' (ifade yok)'));
}
console.log(ok + '/' + cases.length);
if (ok !== cases.length) process.exit(1);
