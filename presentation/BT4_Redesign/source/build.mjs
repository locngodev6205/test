import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
const {Presentation,PresentationFile}=await import(pathToFileURL(path.join(process.env.RUNTIME_NODE_MODULES,'@oai/artifact-tool/dist/artifact_tool.mjs')).href);
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=f=>fs.readFileSync(path.join(root,'source',f),'utf8');
const D=JSON.parse(read('data.json'));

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
const mapping=JSON.parse(read('map.json')), manifest=[];
let current;
function slide(title,sub,note,seconds=0){
 let s=ppt.slides.add();current={title,sub,note,seconds,assets:[]};manifest.push(current);
 img(s,'background',0,0,1280,720,true);t(s,seconds?'BT4 · NHẬN DẠNG TỪ RỜI RẠC':'BT4 · THAM CHIẾU',62,28,1100,23,{size:16,bold:true,color:teal});
 t(s,title,62,52,1155,54,{size:42,bold:true,color:blue});t(s,sub,64,105,1148,35,{size:21,color:gray});
 const n=manifest.length<=11?manifest.length+7:manifest.length+11;
 t(s,String(n).padStart(2,'0'),605,676,70,27,{size:17,color:white,align:'center'});return s;
}
function picture(s,id,x=62,y=151,w=1154,h=445){
 r(s,x,y,w,h);img(s,id,x+4,y+4,w-8,h-8);current.assets.push(mapping[id+'.png']);
}
function split(s,a,b){picture(s,a,62,156,570,435);picture(s,b,647,156,570,435);}
let s;
s=slide('52 từ, 20 người nói và 5 fold độc lập','20 × 52 = 1.040 WAV · 46.355 frame sau phân đoạn','Vào bài bằng một WAV thật. Mỗi fold giữ bốn người khác hẳn 16 người dùng fit. Tử số gộp từ dự đoán ngoài fold.',28);
cards(s,[['A07.wav','WAV mono PCM 16-bit'],['VC007','Mã lớp từ hậu tố 07'],['Kế','Tra nhãn TextLabels']],62,157,1156,87);
tbl(s,[['Fold','Validation · 4 speaker / 208 WAV','Train · 16 speaker / 832 WAV','Đúng'],['1','E J O T','A B C D F G H I K L M N P Q R S','179'],['2','D I N S','A B C E F G H J K L M O P Q R T','135'],['3','C H M R','A B D E F G I J K L N O P Q S T','181'],['4','B G L Q','A C D E F H I J K M N O P R S T','178'],['5','A F K P','B C D E G H I J L M N O Q R S T','194']],62,263,1156,49,[.55,1.65,2.05,.55],19);
foot(s,'Mỗi WAV có đúng một dự đoán ngoài fold → 867/1.040 · 52 nhãn tương ứng 52 HMM');
s=slide('Giữ toàn bộ diễn biến phát âm của từ','O37 · “Bài” · giữ đoạn liên tục giữa hai biên hoạt động','Chỉ hai đường ngưỡng riêng. Phần xanh là vùng giữ có đệm, tín hiệu cuối được chuẩn hóa theo RMS của chính vùng giữ.',31);
cards(s,[['WAV → bỏ DC','16 kHz · trừ mean'],['STE → ngưỡng','30 ms / hop 10 ms'],['Biên → đệm','mean(E)/2 · +100 ms mỗi đầu'],['RMS','Chuẩn hóa vùng giữ']],62,148,1156,90);
picture(s,'02_edges',62,252,710,341);side(s,[['1.140–1.510 ms','Hai biên trước mở rộng.'],['1.040–1.610 ms','Vùng giữ · 55 frame MFCC.'],['1% đỉnh STE','Cờ hậu kiểm · O37 vẫn có cờ.']],791,252,426,105);
s=slide('Biến đổi tín hiệu thành chuỗi T × 39','A07 · “Kế” · T = 48 · 16 kHz · hop 160 mẫu','Theo dõi chiều dữ liệu qua cả hai hàng. T luôn là số frame. Ghép ba block 13 chiều theo cột và giữ đúng thứ tự thời gian.',40);
cards(s,[['Frame → Hamming','T × 400 · chồng 240 mẫu'],['Padding → FFT','T × 512 · 112 mẫu 0'],['Power','T × 257 · bước 31,25 Hz'],['Mel → Log','T × 26 · Slaney']],62,149,1156,93);
cards(s,[['DCT-II → MFCC','T × 13 · giữ c0–c12'],['Delta → Delta-Delta','Hai block T × 13 · ±2 frame'],['Ghép đặc trưng','T × 39 = 48 × 39']],62,252,1156,90);
picture(s,'03_combined',62,351,1156,246);
s=slide('Khởi tạo 9 pha ẩn từ chuỗi MFCC','VC007 · “Kế” · 20 WAV khi refit, 16 WAV mỗi fold fit','Mỗi WAV chia chín đoạn liên tiếp bằng array_split. Gom cùng số pha từ nhiều speaker vào pool. Pha khởi tạo, posterior và Viterbi là ba đối tượng khác nhau.',33);
picture(s,'04_phase_split',62,152,750,425);
side(s,[['112 · 111 · 106','S1–S3 · số frame gom'],['103 · 101 · 99','S4–S6 · số frame gom'],['99 · 95 · 95','S7–S9 · số frame gom']],831,162,386,118);
foot(s,'Mỗi pool Nₛ × 39 → mean và variance diagonal. Left-to-right · S1 bắt đầu, S9 hấp thụ.');
s=slide('EM học lại Gaussian và xác suất chuyển','VC007 · snapshot vòng 0, 11, 21 · cùng miền c1–c2','Chỉ vào thay đổi ellipse. E-step dùng forward–backward để ước lượng trách nhiệm mềm. M-step cập nhật transition, mean và variance có prior. Monitor dùng tolerance và trần vòng.',33);
cards(s,[['Khởi tạo','π, A, μ, σ²'],['E-step','Posterior mềm theo frame'],['M-step','Cập nhật tham số có prior'],['Dừng / lặp','Tolerance 0,05 · trần 45']],62,150,1156,91);
picture(s,'07_snapshots',62,252,730,346);picture(s,'07_likelihood',806,252,411,346);
s=slide('52 HMM chấm cùng một chuỗi quan sát','E01 · “Chủ” · 47 × 39 · Mock fold 1, speaker E vắng mặt khi fit','Forward cộng xác suất các đường; Viterbi truy đường tốt nhất để giải thích. Đọc top ba trên cùng WAV và nhấn mạnh argmax dùng Forward.',37);
cards(s,[['Phát xạ','T × 9 log mật độ'],['Forward','logsumexp theo đường'],['52 điểm','Mỗi HMM một điểm'],['Argmax','Chủ · −3.700,77']],62,147,1156,91);
picture(s,'08_trellis_E01',62,252,522,276);picture(s,'09_E01',600,252,617,276);
foot(s,'Top 2 Đầu −4.088,35 · Top 3 Trước −4.122,86 · margin 387,58');
s=slide('9 state đồng hạng cao nhất, ít tham số hơn','24 cấu hình · 3–10 state × 1–3 Gaussian/state · cùng 5 fold','Hai cấu hình cùng đúng 867 WAV. Khóa cấu hình ít tham số hơn, sau đó xem giới hạn EM cho thấy chênh một WAV.',28);
const grid=read('grid.csv').trim().split('\n').slice(1).map(l=>l.split(','));
const gz=(a,b)=>grid.find(r=>+r[0]===a&&+r[1]===b);
tbl(s,[['State','1 mix','2 mix','3 mix'],...Array.from({length:8},(_,j)=>[j+3,...[1,2,3].map(m=>percent(gz(j+3,m)[6]))])],62,148,605,47,[],19);
side(s,[['9 × 1 · 83,37%','36.920 tham số'],['10 × 1 · 83,37%','41.028 tham số'],['45 → 100 vòng · S9_G1','867 → 866 WAV đúng ngoài fold']],691,160,525,116);
s=slide('867/1.040 WAV được nhận dạng đúng ngoài fold','S9_G1 · 83,37% · 20 speaker, mỗi người 52 WAV','Đọc accuracy theo speaker rồi chỉ vào các ô nhầm lớn, mỗi ô là số WAV. Speaker I thấp nhất; kết quả cho thấy hiệu năng không đồng đều.',26);
split(s,'13_accuracy','focus');
foot(s,'Speaker I · 10/52 (19,23%) · Kế → Tiếp có 4 lỗi OOF');
s=slide('Speaker I: khác biệt âm học và lỗi tập trung','S9_G1: 10/52 · chẩn đoán Top-K và bỏ block dùng baseline S7_G2 fold 2','Trọng tâm phổ thấp hơn và hạng nhãn thật thay đổi. Khi bỏ từng block chỉ đếm đảo thứ tự nhãn thật và top-1 cũ. Chưa xác định nguyên nhân.',28);
picture(s,'13_spectral_centroid_hz',62,151,575,350);picture(s,'13_top_k',649,151,568,350);
t(s,'Median 732 Hz so với 971 Hz · 12 / 2 / 6 cặp đảo thứ tự trên 42 WAV sai',67,519,1148,51,{size:23,bold:true,color:teal});
foot(s,'Bỏ static / Delta / Delta-Delta là phép thử độ nhạy trên cặp điểm của mô hình đã fit.');
s=slide('Chốt S9_G1: giảm tham số, CV tăng nhẹ','52 HMM đã refit toàn Train · Test chính thức chờ dữ liệu giảng viên','Mô hình mới giảm 35,75 phần trăm tham số và tăng ba WAV đúng OOF. Speaker I không đổi. Mock phục vụ diễn tập CLI trước khi có dữ liệu thi.',26);
tbl(s,[['Chỉ số','S7_G2','S9_G1'],['OOF','83,08% · 864/1.040','83,37% · 867/1.040'],['Tham số','57.460','36.920'],['Mock fold 1','84,13%','86,06%'],['Speaker I','19,23%','19,23%']],62,170,1156,68,[1,1.3,1.3]);
foot(s,'Giảm 35,75% tham số · dùng bundle đã khóa cho Test tại buổi thi');
s=slide('Test chính thức · điền tại buổi thi','Chờ WAV và nhãn từ giảng viên','Điền số phát hiện, đọc được, chấm được và có nhãn. Mẫu số accuracy là số WAV chấm được có nhãn hợp lệ.');
tbl(s,[['Đại lượng','Kết quả'],['Phát hiện / đọc / chấm',''],['Nhãn hợp lệ / số đúng',''],['Accuracy / thời gian',''],['Nhận xét','']],64,170,680,68,[1.55,1],22);
r(s,768,170,447,340);t(s,'Confusion Matrix',785,182,409,37,{bold:true,color:blue});
const ap=[
['STE và đệm biên','O37 · hai ngưỡng, hai vai trò','Vạch đứt đứng là biên hoạt động. Cờ hậu kiểm sử dụng khung hoàn toàn ngoài vùng có STE ít nhất 1% đỉnh. Bốn cột là 538, 74, 23, 16; O37 vẫn bị gắn cờ.','02_edges','margin'],
['Framing, Hamming và rFFT','A07 · 400 mẫu/frame · hop 160 · overlap 240','Nhân Hamming trên 400 mẫu. 112 mẫu đệm cho rFFT 512 điểm; 257 bin từ 0 đến 8 kHz, bước 31,25 Hz. Padding làm dày lưới bin.','03_framing','03_power'],
['Mel Filter Bank và DCT-II','A07 · 257 bin → 26 dải → 13 hệ số tĩnh','Mel Slaney nhân power với ma trận 26 × 257. Trục lọc theo Hz, log theo dB. DCT-II trực chuẩn trên 26 giá trị Log-Mel, giữ c0–c12.','03_mel','03_dct'],
['Delta và Delta-Delta có thay số','A07 · c1 tại năm tâm frame · bước 10 ms','Delta ≈ 0,501; Delta-Delta ≈ −0,646. Mẫu số 10 là 2(1²+2²). Delta-Delta áp dụng cùng hồi quy lên chuỗi Delta; biên lặp frame cuối hoặc đầu.','03_delta','03_delta_delta'],
['Gaussian diagonal lúc khởi tạo','VC007 · pool của S1, S5 và S9','Điểm là observation Train. Dấu cộng là mean. Ellipse bán trục một SD theo c1–c2; covariance chéo bằng 0. Giá trị mean và variance có trên poster.','04_gaussians',null],
['Topology HMM và transition matrix','VC007 · 9 state · start ở S1','Hàng là state nguồn, cột là đích. Khởi tạo 0,65 / 0,35 và state cuối hấp thụ. So với xác suất đã fit bên phải.','05_transition','05_topology'],
['E-step và M-step','Posterior A07 dùng tham số cuối của VC007','Cột là frame, hàng là state, màu là gamma. Mỗi cột tổng 1. Pool khởi tạo dùng chia đều; posterior mềm dùng forward–backward. M-step có prior.','06_em_training_post','06_em_training_loop'],
['Mean, variance và transition qua 21 vòng','VC007 · S1, S5 và S9','Vòng 0 là khởi tạo. Ba đường màu theo state, vẽ mean c1, variance c1 và self-loop. Likelihood monitor đánh giá trước cập nhật của vòng.','07_parameter_tracks','07_likelihood'],
['Forward trellis của E01','Mock fold 1 · Chủ · log α trên bốn frame đầu','State chưa tới được để trống. logsumexp gộp đường tự lặp và tiến state. Tổng ở frame cuối được −3700,77 và trùng điểm lưu.','08_trellis_E01','08_scores_E01'],
['J02: nhãn thật Về, dự đoán Hủy','Mock fold 1 · 57 × 39 · margin 119,64','Hủy −4898,40; Về −5018,04. Trục score đã trừ max; Viterbi minh họa đường của HMM Hủy. Margin chưa được hiệu chuẩn xác suất.','08_scores_J02','09_J02'],
['Phân bố từ trong không gian c1–c2','S9_G1 · ellipse từ bundle refit toàn Train','Trái Kế/Tiếp có nhầm OOF. Phải Xóa/Thổ địa đạt 20/20 OOF. Ellipse 1σ, dấu cộng là mean. Hai chiều không đủ suy ra độ tách 39 chiều.','10_confused','10_correct'],
['Đối chứng topology và giới hạn EM','OOF dùng cùng 5 fold · hội tụ xem riêng trên toàn Train','Các đường theo số state và ba mức mixture. S9_G1 có 36.920 = 52 × (78 × 9 + 8) tham số. 45/100 vòng cho 867/866 đúng. 41/52 refit dừng ngưỡng ở 45; CV dừng ngưỡng 218/260.','grid','em'],
['Confusion Matrix đầy đủ','S9_G1 · 1.040 dự đoán ngoài fold','Hàng nhãn thật, cột dự đoán theo mã VC. Màu là số WAV. Đường chéo có 867 WAV. Dùng hình vector gốc để phóng to 52 nhãn.','cm',null],
['Speaker I: waveform và mức tín hiệu','Đối chiếu I51 với A51 · cùng nhãn U','Biên xanh từ VAD. Spectrogram chung thang dB, MFCC chung thang màu. RMS trong/ngoài là tỷ số theo biên VAD. Chưa có căn chỉnh thủ công để kết luận mất âm.','Iwave','13_region_to_edge_rms_db'],
['Speaker I: đích lỗi, variance và độ nhạy','Baseline S7_G2 · Fold 2 · 42 WAV sai','Mỗi điểm là một WAV sai. X là biên thật–top-1 cũ trên mỗi frame, y là biên sau khi bỏ block. Trên 0 là đảo thứ tự, không đồng nghĩa đúng top-1 mới.','13_prediction_targets','sensitivity'],
['Speaker I: tham số các HMM dự đoán nhiều','Baseline S7_G2 · Fold 2','So median variance, mixture weight và self-loop của Thổ địa, Trước và các lớp khác. Hộp mô tả phân bố tham số, chưa xác định cơ chế gây nhầm.','variance',null]
];
for(let [title,sub,note,a,b] of ap){
 s=slide(title,sub,note);
 a=a.replace('06_em_training_post','06_posterior').replace('06_em_training_loop','06_loop');
 if(b)b=b.replace('06_em_training_post','06_posterior').replace('06_em_training_loop','06_loop');
 if(b)split(s,a,b);else picture(s,a);
}
fs.writeFileSync(path.join(root,'source','manifest.json'),JSON.stringify(manifest,null,2));
await (await PresentationFile.exportPptx(ppt)).save(path.join(root,'BT4_EDITABLE_SOURCE.pptx'));
