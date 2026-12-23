"""Reproduce incrementality.json. Python 3.12, numpy + duckdb. No raw data in git.
Supply four parquet shards in the order returned by https://huggingface.co/api/datasets/criteo/criteo-uplift/parquet
Run python measure.py data/{0,1,2,3}.parquet > incrementality.json
Data: Diemert, Betlei, Renaudin & Amini (2018), A Large Scale Benchmark for Uplift Modeling.
https://huggingface.co/datasets/criteo/criteo-uplift • CC BY-NC-SA 4.0.
"""
import duckdb, numpy as np, json, sys, itertools, hashlib
from pathlib import Path
paths=sys.argv[1:]
assert len(paths)==4
db=duckdb.connect()
db.execute("set threads=1")
db.execute("set memory_limit='480MB'")
db.execute("create view raw as select * from read_parquet("+str(paths)+")")
# fetch in file order. One fixed random split before fitting or ordering by labels.
tot=db.execute("select count(*) from raw").fetchone()[0]
assert tot==13979592, "check the data release"
rng=np.random.default_rng(207)
test=rng.random(tot)<.4
t,y,v,e=[db.execute(f"select {k}::UTINYINT as x from raw").fetchnumpy()['x'] for k in ('treatment','conversion','visit','exposure')]
assert all(set(np.unique(x))=={0,1} for x in (t,y,v,e))
def effect(z,out,mask=None):
    if mask is not None:z,out=z[mask],out[mask]
    n1=int(z.sum()); n0=len(z)-n1
    a=int(np.dot(z.astype('int64'),out.astype('int64'))); b=int(out.sum())-a
    p,q=a/n1,b/n0
    se=np.sqrt(p*(1-p)/n1+q*(1-q)/n0)
    return dict(nt=n1,nc=n0,yt=a,yc=b,per10k=1e4*(p-q),lo=1e4*(p-q-1.96*se),hi=1e4*(p-q+1.96*se))
overall={k:effect(t,out) for k,out in [('conversion',y),('visit',v),('exposure',e)]}
overall['asSeen']=effect(e,y)
# Use only pre-assignment features. Build deciles from training data, drop repeated thresholds.
cols=[]
for j in range(12):
    f=db.execute(f'select f{j} as x from raw').fetchnumpy()['x']
    assert np.isfinite(f).all()
    edge=np.unique(np.quantile(f[~test],np.arange(1,10)/10))
    cols.append(np.searchsorted(edge,f,side='right').astype(np.uint8))
zt=t[~test];yt=y[~test];z=t[test];out=y[test]
p0,p1=yt[zt==0].mean(),yt[zt==1].mean()
# Average the 66 two-feature grids. Shrink each group's cell rate to its training base with
# the same 500 pseudo-observations. No conversions, visits or exposure used as predictors.
r=np.zeros(len(z));lift=r.copy()
for i,j in itertools.combinations(range(12),2):
    cell=cols[i]*10+cols[j]
    a,b=cell[~test],cell[test]
    n=np.bincount(a,minlength=100); n1=np.bincount(a,weights=zt,minlength=100)
    s=np.bincount(a,weights=yt,minlength=100); s1=np.bincount(a,weights=yt*zt,minlength=100)
    pt=(s1+500*p1)/(n1+500)
    pc=(s-s1+500*p0)/(n-n1+500)
    r+=pt[b];lift+=(pt-pc)[b]
# identical random tie break, frozen across policies
tie=rng.random(len(z))
def rank(x):
    idx=np.lexsort((tie,-x)); ranks=np.empty(len(idx),dtype=np.int32)
    ranks[idx]=np.arange(len(idx));return ranks
rr,ll,random=rank(r),rank(lift),rank(tie)
def influence(m,rec):
    return m*np.where(z==1,(out-rec['yt']/rec['nt'])/rec['nt'],-(out-rec['yc']/rec['nc'])/rec['nc'])
cuts={}
for frac in [10,20,50,100]:
    k=len(z)*frac//100
    masks=[s<k for s in (rr,ll,random)]
    a,b,c=[effect(z,out,m) for m in masks]
    gap=b['per10k']-a['per10k']
    # Comparing overlapping policies requires the covariance term (paired influence).
    se=np.linalg.norm(influence(masks[1],b)-influence(masks[0],a))*1e4
    cuts[frac]=dict(n=k,overlap=int((masks[0]&masks[1]).sum()),risk=a,lift=b,random=c,
                    diff=gap,dlo=gap-1.96*se,dhi=gap+1.96*se)
print(json.dumps(dict(n=tot,nTest=len(z),seed=207,overall=overall,cuts=cuts,
    software={'numpy':np.__version__,'duckdb':duckdb.__version__},
    files=[hashlib.sha256(Path(p).read_bytes()).hexdigest() for p in paths]),indent=2))
