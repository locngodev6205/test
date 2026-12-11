from pathlib import Path
P=Path('.')
slides=[]
for block in (P/'source/story.txt').read_text().strip().split('\n~\n'):
    h, speech=block.split('\n',1)
    title,dur,sub,src=h.split('|')
    slides.append((title,int(dur),sub,src,speech))
defense=[x.split('|') for x in (P/'source/defense.txt').read_text().strip().splitlines()]
assert len(slides)==len(defense)==21
base='https://github.com/locngodev6205/test/blob/21a134152ba93d24feb73a680e802208141ad8a1/'
seconds=sum(r[1] for r in slides)
lines=['# Hướng dẫn trình bày và bảo vệ BT3–BT4','',f'15 slide trình bày · {seconds//60} phút {seconds%60} giây. Một trang Test để cập nhật và năm slide phụ lục.','',
       '## Mục lục','']
audit=['# Kiểm tra nội dung slide','','BT3 dùng 25/10 ms và BT4 dùng S9_G1 từ repo trung gian commit 21a1341. Repo chính tại 1108965 vẫn có BT4 S7_G2. Slide 14 và 21 ghi riêng nguồn phân tích S7_G2 fold 2.','','| Slide | Đối chiếu | Nguồn kỳ vọng |','|---|---|---|']
for i,row in enumerate(slides,1):
    lines.append(f'{i}. {row[0]}')
for i,((name,sec,sub,src,speech),(components,analysis,q,a,proof)) in enumerate(zip(slides,defense),1):
    lines += ['',f'## {i:02d} · {name}','', '### A. Thông tin slide','',
              f'![Preview slide {i:02d}](previews/slide-{i:02d}.png)','',f'- Mục đích: {sub}.',
              f'- Thời lượng: {sec} giây.' if sec else '- Ngoài phần trình bày chính.','',
              '### B. Lời thuyết trình','',speech,'','### C. Giải thích từng thành phần','',components,'',
              '### D. Phân tích và giới hạn','',analysis,'','### E. Câu hỏi phản biện','',f'**{q}**','',a,
              '','### F. Nguồn minh chứng','']
    lines += [f'- [{p}]({base+p})' for p in proof.split(';')]
    lines += ['', '### G. Checklist tự kiểm tra','',
              '- [ ] Tôi giải thích được tham số, ký hiệu, kích thước và mũi tên.',
              '- [ ] Tôi đọc được trục, đơn vị và nguồn thực nghiệm.',
              '- [ ] Tôi phân biệt được quan sát với giả thuyết và trả lời được câu phản biện.']
    audit.append(f'| {i:02d} · {name} | Cùng tiêu đề và thứ tự với mục A–G trong hướng dẫn | [{src}]({base+src}) |')
(P/'BT3_BT4_PRESENTATION_GUIDE.md').write_text('\n'.join(lines)+'\n')
(P/'SLIDE_CONTENT_AUDIT.md').write_text('\n'.join(audit)+'\n')
print(seconds,sum(len(r[4].split()) for r in slides if r[1]))
