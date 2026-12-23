"""Rebuild company-level signals from two exhibitor directories. Only name and city retained.
Supply acmee.json as an array of company_name and city records from ACMEE's 2025 list
plus INTEC 2024 ps.pdf saved as intec.pdf. Requires pdfplumber 0.11.
"""
import re, json, collections, pdfplumber
from pathlib import Path
def normalize(s):
    s=re.sub(r'\b(pvt|private|p|limited|ltd)\.?\s*$', '',s.lower().strip()).strip()
    s=re.sub(r'\b(pvt|private|p)\.?$','',s).replace('&','and')
    return re.sub('[^a-z0-9]','',s)
def town(s):
    s=' '.join(s.split()).strip(' ,.-').title()
    if s=='Padi, Chennai':return 'Chennai'
    return dict(Coimabtore='Coimbatore',Thiruvallur='Tiruvallur',Cbe='Coimbatore',Blr='Bengaluru',Bangalore='Bengaluru',Bangaluru='Bengaluru').get(s,s)
rows=[('ACMEE',' '.join(i['company_name'].split()).strip(' ,'),town(i['city'])) for i in json.load(open("acmee.json"))]
pdf=pdfplumber.open("intec.pdf")
for j,cols in [(2,[611,811,1007,1204]),(3,[15,228,424,605])]:
    p=pdf.pages[j]
    for left,right in zip(cols,cols[1:]):
        carry=''
        for line in p.within_bbox((left,35,right,790)).extract_text(y_tolerance=1.4).splitlines():
            if line.startswith('HALL'):continue
            line=(carry+line).replace('CoimbatoreE172','Coimbatore E172')
            for a,b in [('Lu�','Luft'),('Cu�ng','Cutting'),('Ne�ng','Netting'),('Calcu�a','Calcutta'),('O�o','Otto'),('Duc�ab','Ductfab'),('So�','Soft'),('Swi�','Swift'),('Sta�ield','Statfield'),('so�','soft'),('�','ti')]:
                line=line.replace(a,b)
            m=re.match(r'(.+?)\s+[A-G]\s*\d[\d &,\-a-zA-Z]*$',line)
            if not m:
                carry=line.rstrip(',')+(' ' if line.endswith(('Industries','Tool','And','and')) else ', ')
                continue
            carry=''
            key=m.group(1).strip().rstrip(',').replace('Industries Ludhiana','Industries, Ludhiana')
            if ',' not in key and key.endswith(' Coimbatore'):key=key[:-11]+', Coimbatore'
            if ',' not in key:raise ValueError(key)
            name,city=key.rsplit(',',1)
            rows.append(('INTEC',name.strip(', '),town(city)))
        if carry:raise ValueError(carry)
cities=['Chennai','Coimbatore','Bengaluru','Hosur','Tiruvallur','Kanchipuram']
grouped={}
for show,name,city in rows:
    if city not in cities:continue
    item=grouped.setdefault(normalize(name),[name,set(),set()])
    item[1].add(city);item[2].add(show)
def counts(rr):
    return [len(rr),len({normalize(name) for _,name,_ in rr})]
print('All, INTEC and ACMEE',counts(rows),counts(rows[310:]),counts(rows[:310]))
for city in cities+['territory']:
    r=[x for x in rows if x[2] in (cities if city=='territory' else [city])]
    print(city,counts(r),[counts([x for x in r if x[0]==s]) for s in ['ACMEE','INTEC']])
print('Both, within territory',len([v for v in grouped.values() if len(v[2])>1]))
print('INTEC locations',collections.Counter(v[2] for v in rows[310:]).most_common(30))
roster=[[n,' / '.join(sorted(c)),' + '.join(sorted(s))] for n,c,s in grouped.values() if set(cities) & c]
Path('territory.json').write_text(json.dumps(sorted(roster,key=lambda r:r[0].lower()),ensure_ascii=False,indent=1))
print('Matched names across fairs in this territory',sum('+' in a[2] for a in roster))
print(', '.join(n for n,c,s in roster if '+' in s))
