const PptxGenJS=require('pptxgenjs');
const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'), assets=path.join(root,'assets');
const data=require('./data.json');
const p=new PptxGenJS(); p.layout='LAYOUT_WIDE';p.title='Nhận dạng nguyên âm độc lập người nói';p.lang='vi-VN';
const S=p.ShapeType, navy='084779', ink='142C40', teal='00785F', gray='486174', orange='A54F30';
const font='Arial';
p.defineSlideMaster({title:'BT3',background:{color:'FFFFFF'},objects:[{image:{path:path.join(assets,'canva-background.svg'),x:0,y:0,w:13.3333,h:7.5}}]});
const headers=[
'Nhận dạng nguyên âm độc lập người nói','Từ khung tín hiệu đến chuỗi MFCC','Năm mô hình GMM-HMM cho năm nguyên âm',
'Gaussian thay đổi qua các vòng EM','Phân bố nguyên âm trên hai chiều MFCC','Forward chọn mô hình có điểm cao nhất',
'Khóa cấu hình bằng CV theo người nói','Kết quả Test và đánh đổi',
'Phụ lục · Lọc Mel và DCT','Phụ lục · Forward và Viterbi'];
function txt(s,t,x,y,w,h,opts={}){s.addText(t,{x,y,w,h,fontFace:font,fontSize:19,margin:0,color:ink,breakLine:false,valign:'mid',...opts});}
function shape(s,x,y,w,h,fill='FFFFFF',line='D0DCE5'){s.addShape(S.rect,{x,y,w,h,fill:{color:fill},line:{color:line,transparency:line===fill?100:0}});}
function line(s,x,y,x2,y2,color='88A7BC',arrow=false){s.addShape(S.line,{x,y,w:x2-x,h:y2-y,line:{color,width:1.4,endArrowType:arrow?'triangle':undefined}});}
function base(i,sub){let s=p.addSlide({masterName:'BT3'});txt(s,headers[i-1],.62,.37,12,.57,{fontSize:i===1?36:32,bold:true,color:navy});if(sub)txt(s,sub,.65,1.02,12,.34,{fontSize:16,color:gray});txt(s,'BT3  /  '+String(i).padStart(2,'0'),10.96,7.06,1.75,.22,{fontSize:11,color:'FFFFFF',align:'right'});return s;}
const sizes=require('./sizes.json');
function im(s,file,x,y,w,h){const [a,b]=sizes[file],k=Math.min(w/a,h/b);s.addImage({path:path.join(assets,file),x:x+(w-a*k)/2,y:y+(h-b*k)/2,w:a*k,h:b*k,altText:file});}
function box(s,x,y,w,h,title,body){shape(s,x,y,w,h,'FFFFFF');txt(s,title,x+.15,y+.12,w-.3,.34,{bold:true,fontSize:18,color:navy});txt(s,body,x+.15,y+.56,w-.3,h-.59,{fontSize:15,valign:'top',color:gray});}
function flow(s,arr,y,w=2.82){for(let i=0;i<arr.length;i++){let x=.66+i*(w+.25);box(s,x,y,w,1.06,...arr[i]);if(i<arr.length-1)line(s,x+w+.015,y+.53,x+w+.225,y+.53,teal,true);}}
function table(s,rows,x,y,width,colWidths,rowH=.47){s.addTable(rows.map((r,i)=>r.map((t,j)=>({text:String(t),options:{bold:i===0||j===0,align:j===0?'left':'center',fill:i===0?'DCEBF4':i%2?'FFFFFF':'F2F7FA',color:i===0?navy:ink}}))),{x,y,w:width,colW:colWidths,rowH,fontFace:font,fontSize:15,margin:[.06,.10,.06,.10],border:{color:'CDDCE6',pt:.65},autoPage:false});}
const vn=(n,d=2)=>Number(n).toFixed(d).replace('.',',');
let s=base(1,'Phân tích phổ và nhận dạng tiếng nói');
im(s,'waveform.png',7.55,1.62,4.8,2.12);
txt(s,'MFCC và GMM-HMM',.67,1.85,6.5,.64,{fontSize:30,bold:true,color:teal});
txt(s,'Từ một WAV đến một trong năm nhãn\n/a/  /e/  /i/  /o/  /u/',.68,2.62,6.35,.94,{fontSize:22});
shape(s,.66,4.05,12,1.83,'FFFFFF');
txt(s,'BT1',.88,4.24,1.1,.44,{bold:true,color:navy});
txt(s,'WAV  →  FFT  →  phổ trung bình  →  Euclidean nhỏ nhất',2.12,4.24,10,.44);
txt(s,'BT3',.88,4.98,1.1,.44,{bold:true,color:teal});
txt(s,'WAV  →  chuỗi MFCC  →  5 GMM-HMM  →  log-likelihood lớn nhất',2.12,4.98,10,.44,{fontSize:19});

s=base(2,'Cùng WAV 01MDA/a.wav · ví dụ 21 khung trong vùng ổn định');
flow(s,[['Phân đoạn + RMS','16 kHz · giữ 1/3 giữa'],['Framing + Hamming','10 / 2,5 ms · T × 160'],['FFT và Power','512 điểm · T × 257'],['Mel Filter Bank','26 lọc Slaney · T × 26']],1.58);
flow(s,[['Đầu ra Mel','T × 26'],['Log','10 log₁₀ · sàn 10⁻¹⁰'],['DCT-II trực chuẩn','Giữ c0 đến c12'],['Chuỗi MFCC','T × 13 · giữ thứ tự WAV']],2.88);
im(s,'03_power_spectrum.png',.71,4.12,3.92,2.07);im(s,'06_log_mel.png',4.72,4.12,3.92,2.07);im(s,'08_sequence.png',8.73,4.12,3.92,2.07);

s=base(3,'Mô hình D · 13 chiều, 4 state, 1 Gaussian mỗi state · ví dụ HMM /a/');
const t=data.transition;
for(let k=0;k<4;k++){let x=.86+k*1.63, y=2.22;s.addShape(S.ellipse,{x,y,w:.67,h:.67,fill:{color:['1765A0','D16A24','238A68','823BA1'][k]},line:{transparency:100}});txt(s,'S'+(k+1),x,y,.67,.67,{align:'center',color:'FFFFFF',bold:true});txt(s,'Ở lại '+vn(t[k][k],3),x-.24,1.79,1.18,.3,{fontSize:12,bold:true,align:'center'});if(k<3){line(s,x+.7,y+.33,x+1.58,y+.33,navy,true);txt(s,vn(t[k][k+1],3),x+.74,y+.47,.79,.25,{fontSize:12,align:'center'});}}
txt(s,'Khởi đầu tại S1',.84,3.03,5.8,.33,{fontSize:16,color:gray});
box(s,.72,3.7,5.98,1.03,'HMM · thứ tự trạng thái','Chỉ ở lại hoặc sang state kế tiếp.');
box(s,.72,4.91,5.98,1.03,'Gaussian · phân bố MFCC trong state','Diagonal: 26 tham số/Gaussian; full: 104.');
im(s,'02_viterbi_states_a.png',7.04,1.56,5.53,4.78);

function pct(a){return vn(100*a)+'%';}
s=base(4,'Cùng điểm Train /a/ ở năm mốc · tâm và ellipse 2σ');
im(s,'01_em_snapshots_a.png',.66,1.49,12.0,3.00);
const e=data.em;

im(s,'em_a.svg',.85,4.38,5.35,1.91);
txt(s,'Bước cuối monitor',6.62,4.44,4.1,.33,{bold:true,color:navy});
txt(s,'/i/ −0,0000135     /u/ −0,002095',6.62,4.85,5.95,.47,{fontSize:20,color:orange,bold:true});
txt(s,'Log-likelihood đo trước M-step\nMức cải thiện < 0,05 hoặc đủ 45 vòng',6.63,5.36,5.78,.78,{fontSize:17,color:gray});
s.addNotes('Bằng chứng panel log-likelihood và tham số trong phụ lục và outputs/09_gmm_convergence.');
s=base(5,'4.602 frame Train · 140 WAV · 28 người nói');
im(s,'01_mfcc_c1_c2.png',.65,1.43,7.45,4.97);
box(s,8.25,1.79,4.37,1.39,'Chồng lấn cao nhất','/a/–/e/ · 0,476 theo lưới 20 × 20');
box(s,8.25,3.37,4.37,1.39,'Một giới hạn của hình 2D','/i/–/u/ chỉ 0,108 nhưng có 2 lỗi /i/ → /u/ trên Test.');
txt(s,'D chấm cả 13 chiều và thứ tự khung.',8.32,5.15,4.15,.65,{fontSize:17,bold:true,color:teal});

s=base(6,'WAV 32MTP/a.wav · nhãn thật /a/ · dùng mô hình D');
const sr=data.sample;
table(s,[['HMM','Forward log-likelihood'],...Array.from('aeiou',l=>['/'+l+'/',vn(sr['score_'+l])])],.82,1.84,5.3,[1.58,3.72],.57);
box(s,6.73,1.87,5.63,1.25,'Chuỗi WAV → năm mô hình','Forward cộng xác suất các đường trạng thái hợp lệ.');
box(s,6.73,3.29,5.63,1.25,'Chọn điểm lớn nhất → /a/','−1603,14 lớn hơn bốn điểm còn lại.');
box(s,6.73,4.71,5.63,1.25,'Viterbi','Tìm một đường trạng thái để minh họa.');

s=base(7,'Train và validation tách theo người nói trong từng fold');
im(s,'02_grid_heatmap.png',.65,1.58,8.1,3.6);
box(s,8.95,1.68,3.7,1.23,'Train 28 người · 140 WAV','7 fold, mỗi fold giữ 4 người.');
box(s,8.95,3.08,3.7,1.23,'27 tổ hợp','13/26/39 chiều × 3/4/5 state × 1/2/3 Gaussian.');
box(s,8.95,4.48,3.7,1.27,'D · 13 chiều, 4 state, 1 mix','89,29% CV · ít tham số nhất trong nhóm đồng điểm.');
txt(s,'Khóa → huấn luyện lại trên toàn Train → Test 14 người, 70 WAV.',.76,5.66,8,.52,{fontSize:16,bold:true,color:teal});

s=base(8,'C1 dẫn đầu trên Test đã dùng · D được khóa theo CV');
const names=['FFT Mean','MFCC Mean','C1 · tĩnh','C2 · +Δ','C3 · +ΔΔ','D · đã khóa'];
table(s,[['Nhánh','CV','Test','Đúng'],...data.summary.map((r,i)=>[names[i],pct(r.validation),pct(r.test),r.correct+'/70'])],.68,1.77,6.11,[2.19,1.24,1.24,1.44],.48);
table(s,[['Thật ↓ / Đoán →','a','e','i','o','u'],...data.matrix.map(r=>[r.true,...Array.from('aeiou',l=>r[l])])],7.02,2.05,5.57,[2.02,.71,.71,.71,.71,.71],.44);
txt(s,'Ma trận Test của D',7.04,1.63,5,.36,{bold:true,color:navy});
txt(s,'D · 535 tham số  |  63/70 đúng',7.03,4.92,5.35,.48,{bold:true,color:teal,fontSize:21});
txt(s,'Delta và Delta-Delta chưa cải thiện nhất quán. Test đã được dùng ở BT1.',.72,5.72,11.94,.44,{color:gray,fontSize:17});

s=base(9,'Cùng khung WAV thật · theo thứ tự lọc Mel và nén cepstrum');
im(s,'04_mel_filter_bank.png',.72,1.59,6,3.5);
box(s,6.9,1.95,5.53,1.42,'Mel và log','Gộp các bin bằng lọc tam giác. Log làm giảm chênh lệch giữa dải mạnh và yếu.');
box(s,6.9,3.59,5.53,1.55,'DCT-II và giữ 13 hệ số','Mỗi hệ số dùng cả 26 dải. 13 hệ số giữ phần biến thiên chậm hơn.');
txt(s,'Đối chứng DCT trên Train · Log-Mel 129/140 · DCT 26 127/140 · MFCC 13 124/140',.76,5.76,11.9,.5,{fontSize:16,bold:true,color:teal});

s=base(10,'Hai cách dùng cùng chuỗi và cùng HMM');
box(s,.76,1.72,5.75,2.74,'Forward · tổng mọi đường','αₜ(j) = bⱼ(xₜ) Σᵢ αₜ₋₁(i) aᵢⱼ\n\nĐiểm lớp là log của tổng α ở khung cuối. Code tính trong miền log.');
box(s,6.76,1.72,5.75,2.74,'Viterbi · lấy đường tốt nhất','δₜ(j) = bⱼ(xₜ) maxᵢ [δₜ₋₁(i) aᵢⱼ]\n\nLưu vị trí đạt max để truy ngược state.');
txt(s,'Forward cho điểm phân loại. Viterbi cho chuỗi state dùng trong hình.',.78,5.04,11.8,.54,{fontSize:21,bold:true,color:teal});
p.writeFile({fileName:path.join(root,'BT3_PRESENTATION.pptx')});
