// Builds lib/catalog-index.ts and public/catalog-src/* from components/catalog/*Family.tsx and TabBatch*.tsx.
// Every `export function Name()` in those files is one designed component.
const fs = require('fs');
const { buildIndex, standalone } = require('./standalone');
const path = require('path');
const dir = path.join(__dirname, '../components/catalog');
const FAMILIES = [
  ['ButtonFamily', 'Buttons'], ['BadgesFamily', 'Badges & Avatars'], ['CardFamily', 'Cards'], ['ChartFamily', 'Charts'],
  ['DataDisplayFamily', 'Data display'], ['FormsFamily', 'Forms'], ['InputFamily', 'Inputs'], ['MenuFamily', 'Menus'],
  ['ModalFamily', 'Modals'], ['NavFlowFamily', 'Navigation flows'], ['NavbarFamily', 'Navbars'], ['SectionsFamily', 'Sections'],
  ['SliderFamily', 'Sliders'], ['ToggleFamily', 'Toggles'], ['CheckboxFamily', 'Checkboxes'], ['SelectFamily', 'Selects'], ['RangeFamily', 'Sliders'], ['ComboboxFamily', 'Comboboxes'], ['TableFamily', 'Tables'], ['ToastFamily', 'Toasts'], ['LoadersFamily', 'Loaders'],
  ['AccordionFamily', 'Accordions'], ['MenuBatchDV', 'Menus'], ['NavBatchDU', 'Navigation'], ['TabBatchDT', 'Tabs'], ['OverlayBatchDS', 'Overlays'], ['MenuBatchDR', 'Menus'], ['NavBatchDQ', 'Navigation'], ['TabBatchDP', 'Tabs'], ['OverlayBatchDO', 'Overlays'], ['MenuBatchDN', 'Menus'], ['NavBatchDM', 'Navigation'], ['TabBatchDL', 'Tabs'], ['OverlayBatchDK', 'Overlays'], ['MenuBatchDJ', 'Menus'], ['NavBatchDI', 'Navigation'], ['OverlayBatchDG', 'Overlays'], ['MenuBatchDF', 'Menus'], ['NavBatchDE', 'Navigation'], ['TabBatchDD', 'Tabs'], ['TabBatchDH', 'Tabs'], ['OverlayBatchDC', 'Overlays'], ['MenuBatchDB', 'Menus'], ['NavBatchDA', 'Navigation'], ['TabBatchCZ', 'Tabs'], ['OverlayBatchCY', 'Overlays'], ['MenuBatchCX', 'Menus'], ['NavBatchCW', 'Navigation'], ['TabBatchCV', 'Tabs'], ['OverlayBatchCU', 'Overlays'], ['MenuBatchCT', 'Menus'], ['NavBatchCS', 'Navigation'], ['TabBatchCR', 'Tabs'], ['OverlayBatchCQ', 'Overlays'], ['MenuBatchCP', 'Menus'], ['NavBatchCO', 'Navigation'], ['TabBatchCN', 'Tabs'], ['OverlayBatchCM', 'Overlays'], ['MenuBatchCL', 'Menus'], ['NavBatchCK', 'Navigation'], ['TabBatchCJ', 'Tabs'], ['OverlayBatchCI', 'Overlays'], ['MenuBatchCH', 'Menus'], ['NavBatchCG', 'Navigation'], ['TabBatchCF', 'Tabs'], ['OverlayBatchCE', 'Overlays'], ['MenuBatchCD', 'Menus'], ['NavBatchCC', 'Navigation'], ['TabBatchCB', 'Tabs'], ['OverlayBatchCA', 'Overlays'], ['MenuBatchBZ', 'Menus'], ['NavBatchBY', 'Navigation'], ['TabBatchBX', 'Tabs'], ['OverlayBatchBW', 'Overlays'], ['MenuBatchBV', 'Menus'], ['NavBatchBU', 'Navigation'], ['TabBatchBT', 'Tabs'], ['OverlayBatchBS', 'Overlays'], ['MenuBatchBR', 'Menus'], ['NavBatchBQ', 'Navigation'], ['TabBatchBP', 'Tabs'], ['OverlayBatchBO', 'Overlays'], ['MenuBatchBN', 'Menus'], ['NavBatchBM', 'Navigation'], ['TabBatchBL', 'Tabs'], ['OverlayBatchBK', 'Overlays'], ['NavBatchBI', 'Navigation'], ['MenuBatchBJ', 'Menus'], ['TabBatchBH', 'Tabs'], ['OverlayBatchBG', 'Overlays'], ['TabBatchBD', 'Tabs'], ['OverlayBatchBC', 'Overlays'], ['MenuBatchBF', 'Menus'], ['MenuBatchBB', 'Menus'], ['NavBatchBE', 'Navigation'], ['NavBatchBA', 'Navigation'], ['TabBatchAZ', 'Tabs'], ['OverlayBatchAY', 'Overlays'], ['MenuBatchAX', 'Menus'], ['NavBatchAW', 'Navigation'], ['GlassHorizon2Family', 'Liquid glass'], ['TabBatchAV', 'Tabs'], ['HigFormBatch', 'Forms'], ['HigModalBatch', 'Modals'], ['HigToastBatch', 'Toasts'], ['HigCardBatch', 'Cards'], ['HigMenuBatch', 'Menus'], ['HigTabBatch', 'Tabs'], ['HigInputBatch', 'Inputs'], ['HigActionBatch', 'Buttons'], ['OverlayBatchAU', 'Overlays'], ['MenuBatchAT', 'Menus'], ['NavBatchAS', 'Navigation'], ['TabBatchAR', 'Tabs'], ['OverlayBatchAQ', 'Overlays'], ['MenuBatchAP', 'Menus'], ['NavBatchAO', 'Navigation'], ['GlassSvgFamily', 'Liquid glass'], ['TabBatchAN', 'Tabs'], ['OverlayBatchAM', 'Overlays'], ['MenuBatchAL', 'Menus'], ['NavBatchAK', 'Navigation'], ['TabBatchAJ', 'Tabs'], ['OverlayBatchAI', 'Overlays'], ['MenuBatchAH', 'Menus'], ['NavBatchAG', 'Navigation'], ['TabBatchAF', 'Tabs'], ['OverlayBatchAE', 'Overlays'], ['MenuBatchAD', 'Menus'], ['BentoFamily', 'Bento grids'], ['MarqueeFamily', 'Marquees'], ['GalleryFamily', 'Galleries'], ['CarouselFamily', 'Carousels'], ['NavBatchAC', 'Navigation'], ['OverlayBatchAA', 'Overlays'], ['MenuBatchZ', 'Menus'], ['TabBatchAB', 'Tabs'], ['NavBatchY', 'Navigation'], ['OverlayBatchV', 'Overlays'], ['MenuBatchU', 'Menus'], ['TabBatchX', 'Tabs'], ['TabBatchT', 'Tabs'], ['NavBatchS', 'Navigation'], ['DataBatchE', 'Data display'], ['ChartBatchE', 'Charts'], ['CardBatchE', 'Cards'], ['GlassHorizonFamily', 'Liquid glass'], ['DataBatchD', 'Data display'], ['ChartBatchD', 'Charts'], ['CardBatchD', 'Cards'], ['NavSideFamily', 'Navigation'], ['CardBatchB', 'Cards'], ['CardBatchC', 'Cards'], ['ChartBatchB', 'Charts'], ['ChartBatchC', 'Charts'], ['DataBatchB', 'Data display'], ['DataBatchC', 'Data display'], ['BackgroundsFamily', 'Backgrounds'], ['TextAnimationFamily', 'Text animation'], ['EffectsFamily', 'Effects'], ['HeroFamily', 'Heroes'], ['OverlayPlusFamily', 'Overlays'], ['PaginationFamily', 'Navigation'], ['TabBatchE', 'Tabs'], ['MenuExtraFamily', 'Menus'], ['ModalExtraFamily', 'Modals'], ['GlassKitFamily', 'Liquid glass'], ['GlassNavFamily', 'Liquid glass'], ['GlassActionsFamily', 'Liquid glass'], ['GlassDisplayFamily', 'Liquid glass'], ['GlassFeedbackFamily', 'Liquid glass'], ['GlassMarketingFamily', 'Liquid glass'], ['GlassFileFamily', 'Liquid glass'], ['GlassMedia2Family', 'Liquid glass'], ['GlassShowFamily', 'Liquid glass'], ['GlassToolbarFamily', 'Liquid glass'], ['GlassLensFamily', 'Liquid glass'], ['GlassBannerFamily', 'Liquid glass'], ['GlassOver3Family', 'Liquid glass'], ['NavBatchI', 'Navigation'], ['NavBatchM', 'Navigation'], ['GlassFeed2Family', 'Liquid glass'], ['GlassSoc2Family', 'Liquid glass'], ['GlassTimeFamily', 'Liquid glass'], ['GlassNav3Family', 'Liquid glass'], ['GlassCmdFamily', 'Liquid glass'], ['GlassFlowFamily', 'Liquid glass'], ['GlassInput2Family', 'Liquid glass'], ['OverlayBatchH', 'Overlays'], ['OverlayBatchL', 'Overlays'], ['OverlayBatchQ', 'Overlays'], ['GlassProdFamily', 'Liquid glass'], ['GlassMsgFamily', 'Liquid glass'], ['GlassPriceFamily', 'Liquid glass'], ['GlassOver2Family', 'Liquid glass'], ['MenuBatchG', 'Menus'], ['MenuBatchK', 'Menus'], ['MenuBatchR', 'Menus'], ['GlassExtraFamily', 'Liquid glass'], ['GlassNav2Family', 'Liquid glass'], ['GlassPickFamily', 'Liquid glass'], ['GlassSeqFamily', 'Liquid glass'], ['GlassCodeFamily', 'Liquid glass'], ['TabBatchF', 'Tabs'], ['TabBatchJ', 'Tabs'], ['TabBatchP', 'Tabs'], ['GlassChatFamily', 'Liquid glass'], ['GlassFormFamily', 'Liquid glass'], ['GlassLayoutFamily', 'Liquid glass'], ['GlassMediaFamily', 'Liquid glass'], ['GlassSocialFamily', 'Liquid glass'], ['GlassTableFamily', 'Liquid glass'], ['NavExtraFamily', 'Navigation'], ['ButtonFamilyB', 'Buttons'], ['InputFamilyB', 'Inputs'], ['FormsFamilyB', 'Forms'], ['ButtonFamilyC', 'Buttons'], ['InputFamilyC', 'Inputs'], ['FormsFamilyC', 'Forms'], ['ButtonFamilyD', 'Buttons'], ['InputFamilyD', 'Inputs'], ['FormsFamilyD', 'Forms'], ['TabBatchA', 'Tabs'], ['TabBatchB', 'Tabs'], ['TabBatchC', 'Tabs'], ['TabBatchD', 'Tabs'],
];
const outSrc = path.join(__dirname, '../public/catalog-src');
fs.mkdirSync(outSrc, { recursive: true });
const items = [];
for (const [file, category] of FAMILIES) {
  const p = path.join(dir, file + '.tsx');
  if (!fs.existsSync(p)) continue;
  const src = fs.readFileSync(p, 'utf8');
  const re = /^export function ([A-Z][A-Za-z0-9]*)\(/gm;
  const found = [];
  let m;
  while ((m = re.exec(src))) found.push({ name: m[1], start: m.index });
  const code = {};
  const sa = {};
  const index = buildIndex(src);
  const cssName = fs.existsSync(path.join(dir, file + '.css')) ? file + '.css' : null;
  found.forEach((f, i) => {
    const rest = src.slice(f.start);
    const end = rest.search(/\n}\n/);
    code[f.name] = end >= 0 ? rest.slice(0, end + 3) : rest;
    const r = standalone(index, f.name, cssName, dir, (d, rel) => { const fp = path.join(d, rel.replace(/\.tsx?$/, '') + '.tsx'); return fs.existsSync(fp) ? buildIndex(fs.readFileSync(fp, 'utf8')) : null; });
    if (r) sa[f.name] = r;
    items.push({ id: `${file}.${f.name}`, name: f.name, family: file, category });
  });
  fs.writeFileSync(path.join(outSrc, file + '.json'), JSON.stringify({ full: src, fns: code, standalone: sa }));
  const css = path.join(dir, file + '.css');
  if (fs.existsSync(css)) fs.copyFileSync(css, path.join(outSrc, file + '.css'));
}
// OverlayFamily is one index-driven component (30 variants), so it is wired by hand, not by export scan.
{
  const op = path.join(dir, 'OverlayFamily.tsx');
  if (fs.existsSync(op)) {
    const src = fs.readFileSync(op, 'utf8');
    const labels = (src.match(/const names = \[(.*?)\];/s) || [,''])[1].match(/"([^"]+)"/g) || [];
    const kinds = (src.match(/const kinds = \[(.*?)\];/s) || [,''])[1].match(/"([^"]+)"/g) || [];
    const code = {};
    labels.forEach((l, i) => {
      const id = 'v' + String(i + 1).padStart(2, '0');
      code[id] = src;
      items.push({ id: `OverlayFamily.${id}`, name: id, family: 'OverlayFamily', category: 'Overlays', label: l.replace(/"/g, ''), kind: (kinds[i] || '').replace(/"/g, '') });
    });
    fs.writeFileSync(path.join(outSrc, 'OverlayFamily.json'), JSON.stringify({ full: src, fns: code, standalone: {} }));
    if (fs.existsSync(path.join(dir, 'OverlayFamily.css'))) fs.copyFileSync(path.join(dir, 'OverlayFamily.css'), path.join(outSrc, 'OverlayFamily.css'));
  }
}
const header = '// This file is auto-generated by scripts/generate-catalog.js. Do not edit directly.\n';
const body = `export interface CatalogItem { id: string; name: string; family: string; category: string; label?: string; kind?: string }\nexport const catalogItems: CatalogItem[] = ${JSON.stringify(items)};\n`;
fs.writeFileSync(path.join(__dirname, '../lib/catalog-index.ts'), header + body);
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.css'))) fs.copyFileSync(path.join(dir, f), path.join(outSrc, f));
console.log('catalog items:', items.length);
