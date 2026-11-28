import re,sys,html,json
for f in sys.argv[1:]:
    s=open(f,encoding="utf-8").read()
    # patch body lives in __NEXT_DATA__ json usually
    m=re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>',s,re.S)
    body=s
    if m:
        d=json.loads(m.group(1))
        parts=[]
        def walk(x):
            if isinstance(x,dict):
                for k,v in x.items():
                    if isinstance(v,str) and '<' in v and len(v)>2000: parts.append(v)
                    else: walk(v)
            elif isinstance(x,list):
                for v in x: walk(v)
        walk(d)
        if parts: body="\n".join(parts)
    t=re.sub(r'<(script|style)[^>]*>.*?</\1>','',body,flags=re.S)
    t=re.sub(r'<(br|/p|/li|/h[1-6]|/div|/tr)[^>]*>','\n',t)
    t=re.sub(r'<[^>]+>','',t); t=html.unescape(t)
    t="\n".join(l.strip() for l in t.splitlines() if l.strip())
    open(f.replace(".html",".txt"),"w",encoding="utf-8").write(t)
    print(f, len(t), bool(m))
