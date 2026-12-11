import json
from pathlib import Path
p=Path('.')
m=json.loads((p/'source/manifest.json').read_text())
url='https://github.com/locngodev6205/test/blob/da30dc7be194c576409ee3b53e4c63bd3b6309b2/BT4/'
sections=['dataset','preprocessing','feature_extraction','hmm_model','hmm_model','recognition','training','evaluation','recognition','recognition','evaluation']
qs=['Vì sao giữ nguyên speaker trong fold?','Hai ngưỡng khác nhau ở đâu?','Tại sao 257 bin?','Pha khởi tạo khác đường Viterbi thế nào?','Tại sao ellipse đổi sau M-step?','Vì sao argmax dùng Forward?','Tại sao 9 state thắng khi đồng điểm?','Mẫu số mỗi cột speaker là bao nhiêu?','12 cặp đảo có phải 12 WAV đúng?','Mock và Test chính thức khác gì?','Với WAV lỗi, mẫu số Accuracy là gì?']
guide=['# Hướng dẫn trình bày BT4','',f'Thời gian nội dung chính {sum(x["seconds"] for x in m)} giây. Các ghi chú dưới đây dùng để chuẩn bị bảo vệ.']
mapping=['# Nguồn hình theo trang','']
audit=['# Kiểm tra bộ slide BT4','']
for i,x in enumerate(m):
    page=i+(8 if i<11 else 12)
    title=x['title']; context=x['sub']; note=x['note']
    mod=sections[i] if i<len(sections) else ('feature_extraction' if i<15 else 'recognition' if i>=19 else 'hmm_model')
    guide += ['', f'## {page:02d} · {title}', '',f'![Trang {page}](previews/slide-{page:02d}.png)','',
      f'**Mục đích** {context}.','',f'**Giải thích và thông điệp** {note}','',
      '**Câu hỏi phản biện** '+(qs[i] if i<len(qs) else 'Chỉ vào đại lượng trên hình. Nó được tính ở bước nào và cho phép kết luận đến đâu?'),'',
      f'**Mã triển khai** [{mod}.py]({url}src/{mod}.py) · [Hướng dẫn kỹ thuật]({url}presentation_assets/TECHNICAL_EXPLANATION.md)']
    sources=x['assets'] or ['presentation_assets/ASSET_INDEX.md']
    mapping += [f'## {page:02d} · {title}','']
    for a in sources:
        line=f'- [{a}]({url+a})'
        guide.append(line);mapping.append(line)
    if i<9: guide += ['',f'**Chuyển ý** Tiếp theo là “{m[i+1]["title"]}”.']
    audit.append(f'- {page:02d} · {title} · {context}.')
for name,data in [('BT4_PRESENTATION_GUIDE.md',guide),('ASSET_MAPPING.md',mapping),('SLIDE_CONTENT_AUDIT.md',audit)]:
    Path(name).write_text('\n'.join(data)+'\n')
