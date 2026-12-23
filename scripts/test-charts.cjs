const assert = require('node:assert/strict');
const fs = require('node:fs');
const { test } = require('node:test');
const ts = require('typescript');
const axios = require('axios');

require.extensions['.ts'] = (module, filename) => {
  module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
  }).outputText, filename);
};

const { crawlMelon } = require('../lib/crawlers/melon.ts');
const { crawlGenie } = require('../lib/crawlers/genie.ts');
const { crawlBugs } = require('../lib/crawlers/bugs.ts');
const { crawlFlo } = require('../lib/crawlers/flo.ts');
const { crawlVibe } = require('../lib/crawlers/vibe.ts');

const artist = '김성규';
const albumArt = 'https://example.com/27.jpg';
const song = { title: 'Kontrol', artist, albumName: '27', albumArt };

test('멜론 세 차트에서 같은 행의 앨범 정보를 읽고 원래 순위를 유지한다', async t => {
  t.mock.method(axios, 'get', async () => ({ data: `
    <table class="service_list_song">
      <tr class="lst50"><td><div class="rank01"><span><a>다른 곡</a></span></div>
        <div class="rank02"><span><a>다른 가수</a></span></div></td></tr>
      <tr class="lst100"><td><a class="image_typeAll"><img src="${albumArt}"></a>
        <div class="rank01"><span><a>Kontrol</a></span></div>
        <div class="rank02"><span><a>김성규</a></span></div>
        <div class="rank03"><a> 27 </a></div></td></tr>
    </table>` }));
  const charts = await crawlMelon(artist);
  assert.equal(charts.length, 3);
  for (const chart of charts) assert.deepEqual(chart.artist_ranks, [{ ...song, rank: 2 }]);
});

test('지니는 페이지별 순위를 유지하고 표지 주소에 HTTPS를 붙인다', async t => {
  t.mock.method(axios, 'get', async url => ({
    data: new URL(url).searchParams.get('pg') === '2' ? `
      <table class="list-wrap"><tr><td>
        <a class="cover"><img src="//example.com/27.jpg"></a>
        <a class="title ellipsis">Kontrol</a><a class="artist ellipsis">김성규</a>
        <a class="albumtitle ellipsis">27</a>
      </td></tr></table>` : '',
  }));
  assert.deepEqual((await crawlGenie(artist)).artist_ranks, [{ ...song, rank: 51 }]);
});

test('벅스는 앨범 정보가 없는 곡에 다음 곡의 정보를 붙이지 않는다', async t => {
  t.mock.method(axios, 'get', async () => ({ data: `
    <table>
      <tr><td><p class="title">60초</p><p class="artist">김성규</p></td></tr>
      <tr><td><p class="title">Kontrol</p><p class="artist">김성규</p>
        <a class="album">27</a><a class="thumbnail"><img src="${albumArt}"></a></td></tr>
    </table>` }));
  const [first, second] = (await crawlBugs(artist)).artist_ranks;
  assert.equal(first.title, '60초');
  assert.equal(first.albumName, undefined);
  assert.equal(first.albumArt, undefined);
  assert.deepEqual(second, { ...song, rank: 2 });
});

test('플로는 140px 표지를 우선하고 없으면 다른 크기를 사용한다', async t => {
  const artistList = [{ name: artist }];
  const small = { size: 75, url: 'https://example.com/small.jpg' };
  const trackList = [
    { name: 'Kontrol', artistList, album: { title: '27', imgList: [small, { size: 140, url: albumArt }] } },
    { name: '60초', artistList, album: { title: 'Another Me', imgList: [small] } },
    { name: 'Daydream', artistList },
    { name: 'Small Talk', artistList, album: { title: '2023 S/S Collection', imgList: {} } },
  ];
  t.mock.method(axios, 'get', async () => ({ data: { data: { trackList } } }));
  const [first, second, third, fourth] = (await crawlFlo(artist)).artist_ranks;
  assert.deepEqual(first, { ...song, rank: 1 });
  assert.equal(second.albumArt, small.url);
  assert.equal(third.rank, 3);
  assert.equal(third.albumArt, undefined);
  assert.equal(fourth.albumName, '2023 S/S Collection');
  assert.equal(fourth.albumArt, undefined);
});

test('바이브 두 차트에서 아티스트 이미지와 앨범 표지를 구분한다', async t => {
  const tracks = [{
    trackTitle: 'Kontrol',
    artists: [{ artistName: artist, imageUrl: 'https://example.com/artist.jpg' }],
    album: { albumTitle: '27', imageUrl: albumArt },
  }];
  t.mock.method(axios, 'get', async () => ({
    data: { response: { result: { chart: { items: { tracks } } } } },
  }));
  const charts = await crawlVibe(artist);
  assert.equal(charts.length, 2);
  for (const chart of charts) assert.deepEqual(chart.artist_ranks, [{ ...song, rank: 1 }]);
});
