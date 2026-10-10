"""Composite actual browser-rendered bilingual typography; encode distribution copies."""
from pathlib import Path
import json,subprocess,time,concurrent.futures
P=Path(__file__).resolve().parents[1]
cues=json.loads((P/'src/cues.json').read_text())
def encode(ratio,lang):
    target=P/f'exports/the_last_question_{ratio}_{lang}.mp4'
    args=['ffmpeg','-y','-hide_banner','-loglevel','warning','-threads','2','-i',str(P/f'exports/{ratio}_clean.mp4'),'-i',str(P/'exports/original_score.wav')]
    for k in range(len(cues)):args+=['-loop','1','-framerate','24','-i',str(P/f'frames/{ratio}/{lang}_{k}.png')]
    filters=[];prev='0:v'
    for k,q in enumerate(cues):
        filters.append(f'[{k+2}:v]format=rgba,fade=t=in:st={q["start"]}:d=0.65:alpha=1,fade=t=out:st={q["end"]-.65}:d=0.65:alpha=1[s{k}]')
        filters.append(f'[{prev}][s{k}]overlay=enable=\'between(t,{q["start"]},{q["end"]})\':shortest=1[v{k}]');prev=f'v{k}'
    filters.append(f'[{prev}]scale=in_range=pc:out_range=tv,format=yuv420p[delivery]');prev='delivery'
    args+=['-filter_complex_threads','1','-filter_complex',';'.join(filters),'-map',f'[{prev}]','-map','1:a','-af','loudnorm=I=-19:TP=-1.5:LRA=11','-t','60','-c:v','libx264','-threads','2','-preset','fast','-crf','18','-pix_fmt','yuv420p','-color_range','tv','-c:a','aac','-b:a','256k','-ar','48000','-movflags','+faststart','-metadata','title=THE LAST QUESTION — Original mathematical visual poem','-metadata','comment=Original Canvas artwork and procedural synthesis. Not a scientific simulation.',str(target)]
    start=time.time();subprocess.run(args,check=True);print(target.name,'seconds',round(time.time()-start,1),flush=True)
if __name__=='__main__':
    with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:list(pool.map(lambda x:encode(*x),[(r,l) for r in ['landscape','portrait'] for l in ['bi','en','zh']]))
