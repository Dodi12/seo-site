import json, os
d = '/home/dominik/seo-site/clusters/composite-decking-cost-and-installation-guide'
files = ['research-pillar.json','research-spoke1.json','research-spoke2.json','research-spoke3.json','research-spoke4.json']
arts = [json.load(open(os.path.join(d,f))) for f in files]
for a in arts:
    s = a['proposed_slug'].removeprefix('/blog/').strip('/')
    a['proposed_slug'] = s
    a['url'] = f"/blog/{s}"
    assert len(a['seo_title']) < 60, (a['target_file'], a['seo_title'], len(a['seo_title']))
    assert len(a['meta_description']) < 155, (a['target_file'], len(a['meta_description']))
plan = {
  'cluster_slug': 'composite-decking-cost-and-installation-guide',
  'pillar': 'composite decking cost and installation guide',
  'lang': 'en', 'base_path': '/blog',
  'articles': arts,
  'link_graph': {'00-pillar.md': [a['target_file'] for a in arts if a['role']=='spoke']}
}
for a in arts:
    if a['role']=='spoke':
        sib = [x['target_file'] for x in arts if x['role']=='spoke' and x['target_file']!=a['target_file']]
        plan['link_graph'][a['target_file']] = ['00-pillar.md'] + sib[:3]
json.dump(plan, open(os.path.join(d,'cluster-plan.json'),'w'), indent=2)
for a in arts:
    print(a['target_file'], '|', a['url'], '|', len(a['seo_title']), len(a['meta_description']))
print('plan written')