"""Plot true frames and one-standard-deviation diagonal model ellipses."""
import csv
from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Ellipse
import numpy as np
import sys
b=Path(sys.argv[1])
with (b/'outputs/10_vowel_distributions/train_frames.csv').open(encoding='utf-8-sig') as f:
    rows=list(csv.DictReader(f))
fig,ax=plt.subplots(figsize=(9,5.2),layout='constrained')
colors=['#196e9a','#df8d1d','#9563ad','#188472','#b34e48']
with np.load(b/'models/D.npz') as z:
    for label,color in zip('aeiou',colors):
        x=[(float(r['c1']),float(r['c2'])) for r in rows if r['vowel']==label]
        ax.scatter(*np.array(x).T,s=7,color=color,alpha=.35,label=f'/{label}/',rasterized=True)
        m=z[f'{label}_means'][:,0,1:3]
        v=z[f'{label}_covars'][:,0,1:3]
        for point,var in zip(m,v):
            ax.add_patch(Ellipse(point,*list(2*np.sqrt(var)),fill=False,color=color,linewidth=1.5))
            ax.plot(*point,'+',color=color,markersize=6)
ax.set(xlabel='MFCC c1',ylabel='MFCC c2',title='Frame Train và ellipse 1σ của Gaussian từng state')
ax.legend(ncol=5,loc='upper right')
ax.grid(alpha=.18)
for ext in ('svg','png'):
    fig.savefig(f'assets/bt3_cc.{ext}',dpi=165)
