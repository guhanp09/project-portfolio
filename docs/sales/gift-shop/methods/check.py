"""Run on a fresh result or on the published file. Check raw count relationships and paired tests."""
import json, sys, math
from pathlib import Path
data=json.loads(Path(sys.argv[1] if len(sys.argv)>1 else "incrementality.json").read_text())
def audit(d,n):
    a,b,c,e=[d[k] for k in ("nt","nc","yt","yc")]
    assert a+b==n and 0<=c<=a and 0<=e<=b
    assert math.isclose((c/a-e/b)*10000,d["per10k"])
    assert d['lo']<d['per10k']<d['hi']
assert data['n']==13979592 and data['nTest']==5589511
for d in data['overall'].values(): audit(d,data['n'])
for f,cut in data['cuts'].items():
    assert cut['n']==data['nTest']*int(f)//100
    for k in ['lift','random','risk']: audit(cut[k],cut['n'])
    assert cut['overlap']<=cut['n']
    assert math.isclose(cut['lift']['per10k']-cut['risk']['per10k'],cut['diff'])
    assert cut['dlo']<=cut['diff']<=cut['dhi']
assert data['cuts']['100']['risk']==data['cuts']['100']['lift']
assert data['cuts']['20']['overlap']==1080393
assert data['cuts']['20']['dlo']<0<data['cuts']['20']['dhi']
print('Counts, effects, list overlap and intervals agree.')
