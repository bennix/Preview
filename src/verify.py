from pathlib import Path
import subprocess,json,hashlib,time
from PIL import Image,ImageDraw
P=Path(__file__).resolve().parents[1]
report=[];images=[]
for ratio in ['landscape','portrait']:
 for lang in ['bi','en','zh']:
  f=P/f'exports/the_last_question_{ratio}_{lang}.mp4'
  info=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(f)]))
  v=next(x for x in info['streams'] if x['codec_type']=='video');a=next(x for x in info['streams'] if x['codec_type']=='audio')
  assert (v['width'],v['height'])==((1920,1080) if ratio=='landscape' else (1080,1920))
  assert v['r_frame_rate']=='24/1' and int(v['nb_frames'])==1440 and abs(float(info['format']['duration'])-60)<.1
  assert a['sample_rate']=='48000' and a['channels']==2
  subprocess.run(['ffmpeg','-v','error','-i',str(f),'-f','null','-'],check=True,stdout=subprocess.DEVNULL)
  output=P/f'previews/encoded_{ratio}_{lang}.jpg'
  subprocess.run(['ffmpeg','-y','-v','error','-ss','30','-i',str(f),'-frames:v','1','-update','1',str(output)],check=True)
  report.append({'file':str(f),'width':v['width'],'height':v['height'],'fps':v['r_frame_rate'],'frames':int(v['nb_frames']),'duration':info['format']['duration'],'video_codec':v['codec_name'],'pixel_format':v['pix_fmt'],'audio_codec':a['codec_name'],'audio_sample_rate':a['sample_rate'],'bytes':f.stat().st_size,'sha256':hashlib.sha256(f.read_bytes()).hexdigest(),'full_decode':'passed'})
for ratio in ['landscape','portrait']:
 for t in [5,11,20,30,40,45,52,57]:
  im=Image.open(P/f'previews/{ratio}_{t}.jpg').convert('RGB');im.thumbnail((480,300));images.append((im,f'{ratio} / {t:02d}s'))
sheet=Image.new('RGB',(1920,4*338),(13,17,24));d=ImageDraw.Draw(sheet)
for i,(im,label) in enumerate(images):
 x=(i%4)*480;y=(i//4)*338;sheet.paste(im,(x+(480-im.width)//2,y));d.text((x+16,y+310),label,fill=(210,220,224))
sheet.save(P/'previews/contact_sheet.jpg',quality=93)
(P/'exports/validation.json').write_text(json.dumps(report,indent=2))
print(json.dumps(report,indent=2))
