const fs = require('fs');
const path = require('path');
const dir = '/home/dominik/seo-site/clusters/composite-decking-cost-and-installation-guide';
const plan = JSON.parse(fs.readFileSync(path.join(dir, 'cluster-plan.json'), 'utf8'));
const urlByFile = {};
for (const a of plan.articles) urlByFile[a.target_file] = a.url || `${plan.base_path}/${a.proposed_slug}`;
let fail = 0;
for (const a of plan.articles) {
  const txt = fs.readFileSync(path.join(dir, a.target_file), 'utf8');
  const fm = txt.match(/^---\n([\s\S]*?)\n---/);
  if (!fm) { console.log('FAIL no frontmatter', a.target_file); fail++; continue; }
  const get = k => { const m = fm[1].match(new RegExp(`^${k}:\\s*"?(.*?)"?\\s*$`, 'm')); return m ? m[1] : null; };
  const checks = [
    ['title', get('title') === a.seo_title, `title mismatch: ${get('title')}`],
    ['description', get('description') === a.meta_description, `desc mismatch`],
    ['slug', get('slug') === a.proposed_slug, `slug mismatch: ${get('slug')}`],
    ['primary_keyword', get('primary_keyword') === a.primary_keyword, `kw mismatch`],
    ['cluster', get('cluster') === plan.cluster_slug, `cluster mismatch`],
    ['role', get('role') === a.role, `role mismatch`],
    ['title<60', a.seo_title.length < 60, ''],
    ['desc<155', a.meta_description.length < 155, ''],
  ];
  for (const [name, ok, msg] of checks) if (!ok) { console.log(`FAIL ${a.target_file} ${name} ${msg}`); fail++; }
  // link graph
  const required = plan.link_graph[a.target_file];
  for (const rf of required) {
    if (!txt.includes(urlByFile[rf])) { console.log(`FAIL ${a.target_file} missing link to ${rf} (${urlByFile[rf]})`); fail++; }
  }
  // H1 present
  if (!/^# /m.test(txt.slice(fm[0].length))) { console.log(`FAIL ${a.target_file} no H1`); fail++; }
}
console.log('DEBUG urlByFile:', JSON.stringify(urlByFile));
console.log('DEBUG articles:', JSON.stringify(plan.articles.map(a => ({tf: a.target_file, url: a.url, slug: a.proposed_slug}))));
console.log(fail === 0 ? 'AUDIT PASS: 5/5 articles, frontmatter + link graph + limits all valid' : `AUDIT FAIL: ${fail} issues`);
process.exit(fail ? 1 : 0);