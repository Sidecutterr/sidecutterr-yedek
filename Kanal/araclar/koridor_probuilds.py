import re,collections,subprocess,sys,time,os
SIG={'M4 4h22.137':'top','m16.21 29.333':'jungle','M5.333 26.667':'mid','M27.333 27.333H5.196':'bot','M19.03 4h-6.061':'sup'}
champs=sys.argv[1:]
for ch in champs:
    f=f'{ch}.html'
    if not os.path.exists(f):
        subprocess.run(['curl','-sL','-A','Mozilla/5.0','-o',f,f'https://probuilds.net/champions/details/{ch}'])
        time.sleep(1)
    t=open(f,encoding='utf-8',errors='ignore').read()
    c=collections.Counter()
    for m in re.finditer(r'class="role-icon"><path d="([^"]+)"',t):
        for k,v in SIG.items():
            if m.group(1).startswith(k): c[v]+=1
    for v in SIG.values(): c[v]-=1  # the role selector shows each icon once
    tot=sum(max(0,x) for x in c.values())
    print(f"{ch:12} n={tot:3} "+"  ".join(f"{k}:{max(0,c[k])}" for k in ['top','jungle','mid','bot','sup']))
