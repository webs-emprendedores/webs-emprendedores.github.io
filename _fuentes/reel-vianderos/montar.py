import subprocess, os
os.makedirs('seg',exist_ok=True)
FPS=30
def run(args): subprocess.run(['ffmpeg','-loglevel','error','-y']+args,check=True)
ENC=['-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-r','30']
def ov(base,pngs):
    # pngs: list of (png, t_in, fade)
    inputs=['-i',base]; f=''; last='[0:v]'
    for i,(p,t,fd) in enumerate(pngs):
        inputs+=['-loop','1','-i',p]
        f+=f'[{i+1}:v]format=rgba,fade=t=in:st={t}:d={fd}:alpha=1[o{i}];{last}[o{i}]overlay=0:0:shortest=1[v{i}];'
        last=f'[v{i}]'
    return inputs,f.rstrip(';'),last
def kb(img,dur,out,z0=1.0,z1=1.09,txt=()):
    n=int(dur*FPS)
    base=f'seg/_{out}'
    run(['-loop','1','-i',img,'-vf',f"scale=2160:3840:force_original_aspect_ratio=increase,crop=2160:3840,zoompan=z='{z0}+({z1}-{z0})*on/{n}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={n}:s=1080x1920:fps={FPS}",'-frames:v',str(n)]+ENC+[base+'.mp4'])
    fin(base+'.mp4',txt,out,dur)
def fin(base,txt,out,dur):
    if not txt: os.replace(base,f'seg/{out}.mp4'); return
    i,f,last=ov(base,txt); run(i+['-filter_complex',f,'-map',last,'-t',str(dur)]+ENC+[f'seg/{out}.mp4'])
def tel(rec,src_dur,dur,out,txt=()):
    k=dur/src_dur; base=f'seg/_{out}.mp4'
    run(['-loop','1','-i','fondo_tel.png','-i',rec,'-loop','1','-i','mask.png','-filter_complex',
      f"[1:v]setpts=PTS*{k:.5f},fps={FPS},scale=820:1458,format=rgba[r];[2:v]format=gray,scale=820:1458[m];[r][m]alphamerge[rm];[0:v][rm]overlay=130:380:shortest=1,format=yuv420p[v]",
      '-map','[v]','-t',str(dur)]+ENC+[base])
    fin(base,txt,out,dur)
# S1
run(['-i','clip1.mp4','-vf','scale=1080:1920:flags=lanczos,fps=30','-t','4.0']+ENC+['seg/_s1.mp4']); fin('seg/_s1.mp4',[('ov/t1.png',.25,.5)],'s1',4.0)
# S2
kb('img/reel_vianderos_img2.png',2.2,'s2a',1.0,1.1,[('ov/t2.png',.2,.5)])
run(['-loop','1','-t','1.4','-i','antes.png','-loop','1','-t','1.4','-i','despues.png','-filter_complex','[0:v]fps=30,format=yuv420p[a];[1:v]fps=30,format=yuv420p,zoompan=z=\'1+0.04*on/42\':d=1:s=1080x1920:fps=30[b];[a][b]xfade=transition=wipeleft:duration=0.5:offset=0.9[v]','-map','[v]','-t','2.8']+ENC+['seg/_s2b.mp4'])
fin('seg/_s2b.mp4',[('ov/t2.png',0,.01),('ov/t2b.png',0,.3)],'s2b',2.8)
# S3
tel('rec/app.mp4',11.13,6.0,'s3',[('ov/t3.png',.1,.4)])
# S4
kb('img/reel_vianderos_img3.png',2.2,'s4a',1.08,1.0,[('ov/t4.png',.15,.4)])
tel('rec/cocina.mp4',7.6,4.8,'s4b',[('ov/t4b.png',.05,.3)])
# S5
tel('rec/compras.mp4',5.1,6.0,'s5',[('ov/t5.png',.05,.3)])
# S6
kb('img/reel_vianderos_img4.png',1.1,'s6a',1.0,1.05,[('ov/t6.png',.05,.25)])
run(['-ss','1.9','-i','rec/reparto.mp4','-t','3.1','-c:v','libx264','-preset','veryfast','-crf','16','rec/reparto_cut.mp4'])
tel('rec/reparto_cut.mp4',3.1,2.5,'s6b',[('ov/t6b.png',.0,.2)])
# S7 con logo
kb('img/reel_vianderos_img5.png',5.4,'_s7k',1.0,1.06)
run(['-i','seg/_s7k.mp4','-loop','1','-i','ov/t7.png','-loop','1','-i','ov/t7b.png','-loop','1','-i','webs-logo.png','-filter_complex',
 "[1:v]format=rgba,fade=t=in:st=0.2:d=0.5:alpha=1[a];[2:v]format=rgba,fade=t=in:st=2.0:d=0.5:alpha=1[b];[3:v]scale=200:200,format=rgba,fade=t=in:st=2.6:d=0.4:alpha=1[l];[0:v][a]overlay=0:0:shortest=1[x];[x][b]overlay=0:0:shortest=1[y];[y][l]overlay=440:1180:shortest=1[v]",
 '-map','[v]','-t','5.4']+ENC+['seg/s7.mp4'])
order=['s1','s2a','s2b','s3','s4a','s4b','s5','s6a','s6b','s7']
open('seg/lista.txt','w').write(''.join(f"file '{o}.mp4'\n" for o in order))
run(['-f','concat','-safe','0','-i','seg/lista.txt','-c','copy','video_mudo.mp4'])
print(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','video_mudo.mp4'],capture_output=True,text=True).stdout)
