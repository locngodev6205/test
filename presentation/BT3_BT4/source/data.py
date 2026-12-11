import csv,json,sys
from pathlib import Path
from PIL import Image
r=Path(sys.argv[1]) if len(sys.argv)>1 else Path('../..')
b=r/'BT3/experiments/framing_comparison'
p=b/'proposed_25ms_10ms'
d=r/'BT4/experiments'
def csvrows(f):
 with open(f,encoding='utf-8-sig') as h:return list(csv.DictReader(h))
def js(f):return json.loads(f.read_text())
grid=[csvrows(b/x/'results/hmm_grid.csv') for x in ('baseline_10ms_2_5ms','proposed_25ms_10ms')]
score=next(x for x in csvrows(p/'results/test_predictions.csv') if x['experiment']=='D' and x['file']=='32MTP/a.wav')
frame=csvrows(b/'frame_summary.csv')
assert js(p/'results/locked.json')['spec']==[26,4,1]
assert js(d/'selection/official.json')['winner']['correct']==867
assert js(d/'speaker_I_analysis/top_k_metrics.json')['top5']==29
data=dict(bt3grid=grid,score=score,bt4grid=csvrows(d/'extended_states/ranking.csv'),
          speaker=csvrows(d/'extended_states/by_speaker/S9_G1_I45.csv'),
          em=csvrows(d/'em_iteration_study/ranking.csv'),
          bt3cm=js(p/'results/metrics.json')['D']['confusion'],
          sizes={x.name:Image.open(x).size for x in Path('assets').glob('*.png')})
Path('source/data.json').write_text(json.dumps(data,ensure_ascii=False,indent=2))
