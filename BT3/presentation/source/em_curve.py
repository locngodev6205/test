from pathlib import Path
import json
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

p=Path(__file__).resolve().parents[1]
d=json.loads((p/'source/data.json').read_text())['em']['a']
fig,ax=plt.subplots(figsize=(7,2.25),layout="constrained")
ax.plot(range(1,len(d)+1),d,"o-",color="#1765A0")
ax.set(xlabel="Vòng monitor",ylabel="Log-likelihood",title="HMM /a/ · log-likelihood Train trước M-step")
ax.grid(alpha=.2)
fig.savefig(p/'assets/em_a.svg')
