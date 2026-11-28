from faster_whisper import WhisperModel
import json
m = WhisperModel("small", device="cpu", compute_type="int8")
segs, info = m.transcribe("C:/Videoos/Fiddlestick/Fiddlestick.MP3", language="tr", word_timestamps=True)
out=[]
for s in segs:
    print(f"[{s.start:6.2f}-{s.end:6.2f}] {s.text}")
    out.append({"start":s.start,"end":s.end,"text":s.text,"words":[{"w":w.word,"s":w.start,"e":w.end} for w in s.words]})
json.dump(out, open("transcript.json","w",encoding="utf-8"), ensure_ascii=False, indent=1)
