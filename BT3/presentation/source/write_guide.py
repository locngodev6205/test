from pathlib import Path
from guide_sections import sections
root=Path(__file__).resolve().parents[1]
out=['# Hướng dẫn thuyết trình và bảo vệ BT3',
     'Phần chính 8 slide, ngân sách 5 phút 03 giây. Hai slide phụ lục dùng khi phản biện. Thời lượng là dự kiến và bao gồm thao tác chỉ hình, chuyển slide.']
for i,(title,sec,goal,talk,parts,interpret,qas,refs,check) in enumerate(sections,1):
    image=f'previews/slide-{i:02}.png'
    out.extend((f'## {i:02} – {title}',f'![Slide {i:02}]({image})',
                f'[Trang {i} của PDF](BT3_PRESENTATION.pdf#page={i}) · [Preview]({image})',
                '### Mục đích',goal,'### Lời thuyết trình'+(f' · {sec} giây' if sec else ' · khi được hỏi'),
                talk,'### Giải thích từng thành phần',parts,'### Phân tích thực nghiệm',interpret,
                '### Câu hỏi phản biện trực tiếp'))
    for q,a in qas:
        short,_,details=a.partition('. ')
        out.extend([f'**{q}**',f'**Trả lời nhanh.** {short.rstrip(".")}.',
                    f'**Giải thích.** {details or "Đối chiếu mã và bảng bên dưới để xác định giá trị cụ thể."}'])
    out.extend(('### Nguồn minh chứng',refs,'### Checklist tự kiểm tra',
                '\n'.join(f'- [ ] {x}' for x in check.split('|'))))
(root/'BT3_PRESENTATION_GUIDE.md').write_text('\n\n'.join(out)+'\n')
print(sum(x[1] for x in sections),sum(len(x[3].split()) for x in sections[:8]))
