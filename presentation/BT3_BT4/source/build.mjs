import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
const {Presentation,PresentationFile}=await import(pathToFileURL(path.join(process.env.RUNTIME_NODE_MODULES,'@oai/artifact-tool/dist/artifact_tool.mjs')).href);
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=f=>fs.readFileSync(path.join(root,'source',f),'utf8');
const D=JSON.parse(read('data.json'));
const story=read('story.txt').trim().split('\n~\n').map(x=>{let [h,...n]=x.split('\n');return [...h.split('|'),n.join('\n')];});
const ppt=Presentation.create({slideSize:{width:1280,height:720}});
const blue='#105078',ink='#183345',teal='#086F70',gray='#426073',shade='#E6F1F5',white='#FFFFFF',orange='#9B5435';
const P=(left,top,width,height)=>({left,top,width,height});
const buf={};
function img(s,f,x,y,w,h,stretch=false){
 let [iw,ih]=D.sizes[f+'.png'];let k=Math.min(w/iw,h/ih);
 let p=stretch?P(x,y,w,h):P(x+(w-iw*k)/2,y+(h-ih*k)/2,iw*k,ih*k);
 s.images.add({blob:buf[f]??=(fs.readFileSync(path.join(root,'assets',f+'.png'))),contentType:'image/png',position:p,alt:f});
}
function t(s,text,x,y,w,h,o={}){
 const a=s.shapes.add({name:String(text).slice(0,68),geometry:'textbox',position:P(x,y,w,h),fill:'none',line:{fill:'none',width:0}});
 a.text=String(text);a.text.style={typeface:'Arial',fontSize:o.size??24,color:o.color??ink,
 bold:o.bold??false,alignment:o.align??'left',verticalAlignment:'middle',insets:0};
}
function r(s,x,y,w,h,fill=white,line='#D5E4EB'){
 s.shapes.add({geometry:'rect',position:P(x,y,w,h),fill,line:{fill:line,width:1}});
}
function cards(s,a,x=62,y=165,w=1156,h=102){
 const cw=(w-(a.length-1)*30)/a.length;
 a.forEach(([title,b],i)=>{const z=x+i*(cw+30);r(s,z,y,cw,h);t(s,title,z+13,y+10,cw-26,29,{size:23,bold:true,color:blue});t(s,b,z+13,y+45,cw-26,h-52,{size:19});if(i<a.length-1)t(s,'→',z+cw+2,y+28,26,34,{size:24,color:teal,align:'center'});});
}
function side(s,a,x=862,y=160,w=340,h=112){
 a.forEach(([title,b],i)=>{r(s,x,y+i*(h+10),w,h);t(s,title,x+15,y+i*(h+10)+8,w-30,32,{size:21,bold:true,color:teal});t(s,b,x+15,y+i*(h+10)+40,w-30,h-47,{size:19});});
}
function tbl(s,rows,x,y,width,rh=58,weights=[],size=23){
 const n=rows[0].length;const fw=weights.length?weights:Array(n).fill(1);const z=fw.reduce((a,b)=>a+b);
 rows.forEach((rr,i)=>{let left=x;rr.forEach((a,j)=>{let w=width*fw[j]/z;
 r(s,left,y+i*rh,w,rh,i===0?shade:(i%2?white:'#F4F8FA'));
 t(s,a,left+9,y+i*rh+2,w-18,rh-4,{size,bold:i===0||j===0,color:i===0?blue:ink,align:j?'center':'left'});left+=w;});});
}
function foot(s,x){r(s,63,593,1152,41,'#F8FBFC');t(s,x,73,599,1126,27,{size:18,color:ink});}
function percent(x){return (100*Number(x)).toFixed(2).replace('.',',')+'%';}
function axes(s,{x,y,w,h,labels,series,max=100,min=0,ticks=[0,25,50,75,100],ylabel='',xlabel='',legend=true}){
 if(ylabel)t(s,ylabel,x,y-30,w,25,{size:16,bold:true,color:gray});
 if(xlabel)t(s,xlabel,x,y+h+32,w,24,{size:16,align:'center',color:gray});
 const dx=(w-10)/labels.length;
 for(const k of ticks){let Y=y+h-(k-min)/(max-min)*h;r(s,x,Y,w,1,'#CFDEE4','#CFDEE4');t(s,k,x-37,Y-11,31,22,{size:14,align:'right',color:gray});}
 labels.forEach((a,i)=>t(s,a,x+dx*(i+.5)-23,y+h+7,46,21,{size:labels.length>12?13:17,align:'center'}));
 const colors=[teal,'#A05539','#59619A'];
 series.forEach((ss,j)=>{ss.v.forEach((v,i)=>{let bw=Math.min(62,dx*.74/series.length),xx=x+dx*(i+.5)+(j-(series.length-1)/2)*bw-bw*.45;
 let hh=(v-min)/(max-min)*h;r(s,xx,y+h-hh,bw*.84,Math.max(1,hh),colors[j],colors[j]);
 if(labels.length<10)t(s,Number.isInteger(v)?v:v.toFixed(1).replace('.',','),xx-10,y+h-hh-21,bw+16,19,{size:14,align:'center'});});
 if(legend)t(s,ss.name,x+j*180,y-32,170,26,{size:15,color:colors[j],bold:true});});
}
for(let i=0;i<story.length;i++){
 let [title,seconds,sub,source,note]=story[i];const s=ppt.slides.add();img(s,'background',0,0,1280,720,true);
 const k=i<7?'BT3 · NHẬN DẠNG NGUYÊN ÂM':i<16?'BT4 · NHẬN DẠNG TỪ RỜI RẠC':'PHỤ LỤC';
 t(s,k,62,29,1120,24,{size:16,bold:true,color:teal});t(s,title,62,52,1160,52,{size:42,bold:true,color:blue});
 t(s,sub,64,104,1140,34,{size:21,color:gray});t(s,String(i+1).padStart(2,'0'),607,678,68,27,{size:16,color:white,align:'center'});
 s.speakerNotes.text=[note,source];
 switch(i+1){
 case 1:
  cards(s,[['BT1','FFT của từng frame'],['Phổ trung bình','Một vector cho WAV'],['Euclidean','Centroid gần nhất']],62,183,1156,115);
  cards(s,[['BT3','Chuỗi MFCC theo frame'],['5 GMM-HMM','Mỗi nguyên âm một mô hình'],['Forward','Điểm lớn nhất → nhãn']],62,324,1156,115);
  foot(s,'Đầu ra  /a/   /e/   /i/   /o/   /u/');break;
 case 2:
  cards(s,[['WAV → vùng giữa','16 kHz · bỏ DC · 1/3 · RMS'],['Framing → Hamming','4 × 400 · hop 160 mẫu'],['FFT → Power','512 điểm · 4 × 257 bin'],['Mel → Log','26 lọc Slaney · 4 × 26']],62,157,1156,88);
  cards(s,[['DCT-II trực chuẩn','Giữ c0–c12 · 4 × 13'],['Delta ±2 frame','13 hệ số · 4 × 13'],['Ghép theo cột','Chuỗi quan sát 4 × 26']],62,259,1156,88);
  img(s,'bt3_mfcc',104,356,1050,235);foot(s,'Khung 25 ms · hop 10 ms · overlap 60%');break;
 case 3:
  cards(s,[['S1','State bắt đầu'],['S2','Tự lặp hoặc tiến'],['S3','Tự lặp hoặc tiến'],['S4','State cuối tự lặp']],62,163,1156,106);
  side(s,[['Phát xạ Gaussian','Mean 26 chiều · variance theo từng hệ số.'],['Forward','Cộng các đường state hợp lệ và chọn điểm lớn nhất.']],64,295,550,129);
  side(s,[['Chuyển trạng thái','aᵢⱼ là xác suất chuyển i → j. Chỉ i và i+1.'],['Viterbi','Tìm một đường state để giải thích chuỗi.']],643,295,565,129);break;
 case 4:
  img(s,'bt3_gaussian',62,145,1150,245);
  img(s,'bt3_mean',63,391,380,213);img(s,'bt3_em',449,391,388,213);img(s,'bt3_parameters',846,391,365,213);
  foot(s,'E-step ước lượng trách nhiệm · M-step cập nhật tham số · tolerance 0,05');break;
 case 5:
  img(s,'bt3_cc',60,145,705,445);img(s,'bt3_confusion',766,157,453,407);
  foot(s,'Mỗi điểm là một frame Train · ma trận dùng nhãn thật theo hàng và dự đoán theo cột');break;
 case 6:
  img(s,'bt3_framing',58,154,729,421);
  side(s,[['6.793 → 1.454 frame','Tổng Train + Test · giảm 78,6%'],['5 ms → 20 ms','Bán kính thời gian của Delta'],['13/26/39 × 3/4/5 × 1/2/3','Chiều × state × Gaussian/state']],803,164,408,121);
  foot(s,'Cùng fold · thay đồng thời frame size và hop · khóa M26_S4_G1 cho 25/10 ms');break;
 case 7:
  tbl(s,[['Mô hình','Framing','CV','Test','Tham số'],['D cũ · 13–4–1','10 / 2,5 ms','89,29%','90,00%','535'],['D · 26–4–1','25 / 10 ms','88,57%','82,86%','1.055'],['C1 · 13–3–1','25 / 10 ms','87,14%','94,29%','400']],64,186,1152,68,[2.2,1.7,1.1,1.1,1.1]);
  t(s,'128 → 124 WAV đúng trên CV  |  63 → 58 WAV đúng trên Test',80,500,1120,62,{size:27,bold:true,color:teal});
  foot(s,'D cũ và D mới chọn riêng bằng CV. C1 là một đối chứng cùng framing mới.');break;
 case 8:
  tbl(s,[['Đại lượng','BT3 · nguyên âm','BT4 · từ rời rạc'],['Số lớp / mô hình','5 / 5','52 / 52'],['Train','140 WAV · 28 speaker','1.040 WAV · 20 speaker'],['Đặc trưng','13 MFCC + 13 Delta','13 MFCC + 13 Delta + 13 Delta-Delta'],['Fold theo người nói','7 fold','5 fold · 4 speaker validation/fold']],65,171,1150,66,[1.4,1.65,2.05],22);
  foot(s,'BT4 giữ thứ tự frame và toàn vùng từ phát hiện · 46.355 frame Train');break;
 case 9:
  img(s,'bt4_word',56,145,605,444);
  axes(s,{x:706,y:228,w:479,h:235,labels:['0','50','100','150'],series:[{v:[538,74,23,16]}],max:600,ticks:[0,150,300,450,600],ylabel:'Số WAV bị gắn cờ',xlabel:'Đệm mỗi biên (ms)',legend:false});
  t(s,'STE ngoài vùng ≥ 1% đỉnh của WAV',682,535,515,40,{size:19,color:gray});foot(s,'O37.wav · Bài · vạch biên xác định vùng giữ');break;
 case 10:
  cards(s,[['WAV → Phân đoạn','Giữ vùng từ liên tục'],['MFCC 39 chiều','Chuỗi T × 39'],['52 GMM-HMM','Forward → 52 điểm'],['Argmax','Nhãn có điểm cao nhất']],62,151,1156,88);
  img(s,'bt4_viterbi',62,260,768,323);
  side(s,[['7 × 2 → 9 × 1','Từ 14 còn 9 Gaussian mỗi từ.'],['State ẩn','Viterbi cho lộ trình theo thời gian.']],851,280,360,120);
  foot(s,'Covariance đường chéo · quan sát được giữ theo thứ tự waveform');break;
 case 11:{
  const get=(a,b)=>D.bt4grid.find(z=>+z.states===a&&+z.mixtures===b);
  const x=63,y=165,w=595,rh=43;
  tbl(s,[['State','1 mix','2 mix','3 mix']],x,y,w,rh,[],20);
  for(let j=3;j<=10;j++){
   r(s,x,y+(j-2)*rh,w/4,rh,white);t(s,j,x+7,y+(j-2)*rh+3,w/4-14,rh-6,{align:'center',size:19});
   for(let m=1;m<=3;m++){let a=get(j,m),hot=+a.correct===867;
    r(s,x+m*w/4,y+(j-2)*rh,w/4,rh,hot?teal:(+a.accuracy>.815?'#D4EAE9':'#ECF4F6'));
    t(s,percent(a.accuracy),x+m*w/4+4,y+(j-2)*rh+3,w/4-8,rh-6,{align:'center',size:19,color:hot?white:ink,bold:hot});}
  }
  side(s,[['9 state · 1 Gaussian','867 đúng · 36.920 tham số'],['10 state · 1 Gaussian','867 đúng · 41.028 tham số'],['Chọn 9 state','Đồng điểm · ít hơn 4.108 tham số']],689,174,524,108);
  foot(s,'Số Gaussian nhiều hơn làm tăng số mean, variance và trọng số cần ước lượng.');break;}
 case 12:
  tbl(s,[['Topology','Max iter','OOF','Dừng ngưỡng (Train)'],['7 × 2','45','83,08%','40/52'],['7 × 2','100','83,08%','50/52'],['9 × 1','45','83,37%','41/52'],['9 × 1','100','83,27%','51/52']],63,163,620,62,[1,1,1.25,1.8],19);
  img(s,'bt4_em',700,163,516,348);
  foot(s,'OOF trên năm fold. Trạng thái dừng tính trên 52 HMM refit toàn Train.');break;
 case 13:
  img(s,'bt4_cm',63,156,533,432);
  axes(s,{x:638,y:224,w:563,h:240,labels:D.speaker.map(a=>a.speaker),series:[{v:D.speaker.map(a=>100*Number(a.accuracy))}],ylabel:'OOF Accuracy theo speaker (%)',xlabel:'Mã người nói',legend:false});
  t(s,'I · 10/52 (19,23%)',656,519,520,43,{size:24,bold:true,color:orange});foot(s,'S9_G1 · các nhãn VC001–VC052 theo TextLabels');break;
 case 14:
  img(s,'bt4_forward',60,155,738,350);
  side(s,[['732 Hz ↔ 971 Hz','Median spectral centroid · I ↔ 19 người'],['25,7 ↔ 32,6 dB','Median RMS trong/ngoài · tỷ số theo biên VAD'],['Top-1 / Top-3 / Top-5','10 / 24 / 29 trong 52 WAV']],803,157,412,105);
  t(s,'Bỏ block tĩnh / Delta / Delta-Delta đảo thứ tự 12 / 2 / 6 trong 42 cặp sai.',74,533,1130,46,{size:22,bold:true,color:blue});
  foot(s,'Chẩn đoán giữ nguyên mô hình fold 2 · chưa xác định nguyên nhân của speaker I');break;
 case 15:
  tbl(s,[['Chỉ số','S7_G2 · baseline','S9_G1 · chính thức'],['CV Accuracy','83,08% · 864/1.040','83,37% · 867/1.040'],['Tham số','57.460','36.920'],['Speaker I','19,23%','19,23%'],['Mock Test fold 1','84,13%','86,06%']],63,172,1151,65,[1.15,1.25,1.35],23);
  foot(s,'Mock kiểm tra CLI. Test chính thức sẽ điền khi có dữ liệu.');break;
 case 16:
  tbl(s,[['Đại lượng','Kết quả'],['Số WAV phát hiện / chấm hợp lệ',''],['Số WAV đúng / Accuracy',''],['Thời gian nhận dạng',''],['Nhận xét','']],63,162,650,64,[1.55,1],21);
  r(s,737,162,479,320);t(s,'Confusion Matrix',749,170,455,36,{size:24,color:blue,bold:true});break;
 case 17:
  side(s,[['Power và năng lượng Mel','P[k] = |X[k]|²/512   ·   E[m] = Σₖ H[m,k]P[k]'],['Log và DCT-II','L[m] = 10 log₁₀(max(E[m], 10⁻¹⁰))   ·   c = DCT-II(L)'],['Đặc trưng động','Δcₜ = Σₙ₌₁² n(cₜ₊ₙ − cₜ₋ₙ) / 10   ·   Δ² = Δ(Δc)']],66,167,1148,122);
  foot(s,'FFT 257 bin · Mel 26 dải · giữ c0–c12 · chỉ số tại biên được kẹp trong từng WAV');break;
 case 18:
  side(s,[['Gaussian diagonal','bⱼ(x) = Σₘ wⱼₘ N(x; μⱼₘ, diag(σ²ⱼₘ))'],['Forward và Viterbi','αₜ(j) = bⱼ(xₜ) Σᵢ αₜ₋₁(i)aᵢⱼ. Viterbi thay tổng bằng max và truy ngược.'],['Số tham số của BT4','52 × [78SM + S(M−1) + (S−1)]   ·   S = state, M = Gaussian/state']],65,160,1150,125);
  foot(s,'EM dùng trách nhiệm state/mixture để cập nhật phân bố và chuyển trạng thái.');break;
 case 19:
  for(let j=0;j<2;j++){
   let rows=[['Chiều','3 state','4 state','5 state']];
   for(const z of [13,26,39])rows.push([z,...[3,4,5].map(s0=>[1,2,3].map(m=>percent(D.bt3grid[j].find(r=>+r.dimensions===z&&+r.states===s0&&+r.mixtures===m).validation_mean).replace('%','')).join('\n'))]);
   t(s,j?'25 / 10 ms':'10 / 2,5 ms',65+j*582,155,565,40,{size:26,bold:true,color:teal});
   tbl(s,rows,65+j*582,199,565,87,[.72,1,1,1],19);
  }
  foot(s,'Từ trên xuống trong mỗi ô · 1, 2, 3 Gaussian/state');break;
 case 20:
  tbl(s,[['Mô hình','Forward log-likelihood'],...Array.from('aeiou',z=>['/'+z+'/',Number(D.score['score_'+z]).toFixed(2).replace('.',',')])],66,164,590,57,[1,2],22);
  side(s,[['Nhãn thật','/'+D.score.true+'/'],['Nhãn argmax','/'+D.score.predicted+'/'],['Cùng một chuỗi','So trên các HMM có cùng đặc trưng.']],684,178,526,103);break;
 case 21:
  img(s,'bt4_i_segment',61,150,649,434);img(s,'bt4_sensitivity',716,215,494,310);
  foot(s,'Trái · I51 và A51 cùng nhãn U. Phải · biên thật − top-1 gốc trên mỗi frame.');break;
 }
}
await (await PresentationFile.exportPptx(ppt)).save(path.join(root,'BT3_BT4_PRESENTATION.pptx'));
