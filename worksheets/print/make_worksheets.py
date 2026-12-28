import sys, os
from docx import Document
from docx.shared import Pt, Cm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_ROW_HEIGHT_RULE, WD_CELL_VERTICAL_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

OUT = sys.argv[1]
FONT = 'NanumGothic'
MONO = 'NanumGothicCoding'


def set_font(run, name=FONT, size=None, bold=None, color=None):
    run.font.name = name
    rpr = run._element.get_or_add_rPr()
    rfonts = rpr.find(qn('w:rFonts'))
    if rfonts is None:
        rfonts = OxmlElement('w:rFonts'); rpr.append(rfonts)
    for a in ('w:ascii', 'w:hAnsi', 'w:eastAsia', 'w:cs'):
        rfonts.set(qn(a), name)
    if size: run.font.size = Pt(size)
    if bold is not None: run.bold = bold
    if color: run.font.color.rgb = RGBColor.from_string(color)


def shade(cell, hexcolor):
    tcpr = cell._element.get_or_add_tcPr()
    shd = OxmlElement('w:shd'); shd.set(qn('w:val'), 'clear'); shd.set(qn('w:color'), 'auto'); shd.set(qn('w:fill'), hexcolor)
    tcpr.append(shd)


def borders(table, color='999999', inside=True, sz=6):
    tblpr = table._element.tblPr
    b = OxmlElement('w:tblBorders')
    edges = ['top', 'left', 'bottom', 'right'] + (['insideH', 'insideV'] if inside else [])
    for e in edges:
        el = OxmlElement(f'w:{e}'); el.set(qn('w:val'), 'single'); el.set(qn('w:sz'), str(sz)); el.set(qn('w:color'), color)
        b.append(el)
    tblpr.append(b)


def para(container, text='', size=9.5, bold=False, color=None, align=None, space_after=2, font=FONT):
    p = container.add_paragraph()
    p.paragraph_format.space_after = Pt(space_after)
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.line_spacing = 1.1
    if align: p.alignment = align
    if text:
        add_runs(p, text, size=size, bold=bold, color=color, font=font)
    return p


def add_runs(p, text, size=9.5, bold=False, color=None, font=FONT):
    # **bold** segments
    parts = text.split('**')
    for i, part in enumerate(parts):
        if not part: continue
        r = p.add_run(part)
        set_font(r, font, size, bold or (i % 2 == 1), color)


def first_para(cell):
    p = cell.paragraphs[0]
    p.paragraph_format.space_after = Pt(1); p.paragraph_format.space_before = Pt(0)
    return p


def section_bar(doc, num, title, sub, color):
    t = doc.add_table(rows=1, cols=1)
    c = t.rows[0].cells[0]; shade(c, color)
    p = first_para(c); p.paragraph_format.space_before = Pt(2)   # 글자 윗부분이 잘리지 않게
    add_runs(p, f'{num}  {title}', size=11, bold=True, color='FFFFFF')
    r = p.add_run(f'   {sub}'); set_font(r, FONT, 8.5, False, 'FFFFFF')
    spacer(doc, 2)


def spacer(doc, pts=3):
    p = doc.add_paragraph(); p.paragraph_format.space_after = Pt(0); p.paragraph_format.space_before = Pt(0)
    r = p.add_run(''); set_font(r, FONT, 1)
    p.paragraph_format.line_spacing = Pt(pts)


def write_box(doc, label, height_cm, lines=0, label_note=None):
    """A bordered box with a prompt on top and empty writing space (optionally ruled)."""
    rows = 1 + max(lines, 1)
    t = doc.add_table(rows=rows, cols=1); borders(t, 'AAAAAA', inside=False)
    c0 = t.rows[0].cells[0]
    p = first_para(c0); add_runs(p, label, size=9.5)
    if label_note:
        r = p.add_run('  ' + label_note); set_font(r, FONT, 8, False, '666666')
    each = height_cm / max(lines, 1)
    for i in range(1, rows):
        row = t.rows[i]; row.height = Cm(each); row.height_rule = WD_ROW_HEIGHT_RULE.EXACTLY
        if lines:
            tcpr = row.cells[0]._element.get_or_add_tcPr()
            tb = OxmlElement('w:tcBorders')
            el = OxmlElement('w:bottom'); el.set(qn('w:val'), 'dotted'); el.set(qn('w:sz'), '4'); el.set(qn('w:color'), 'BBBBBB')
            tb.append(el); tcpr.append(tb)
        set_font(row.cells[0].paragraphs[0].add_run(''), FONT, 2)
    spacer(doc, 3)
    return t


def code_box(doc, code):
    t = doc.add_table(rows=1, cols=1); borders(t, 'C9A227', inside=False)
    c = t.rows[0].cells[0]; shade(c, 'FFF8E1')
    lines = code.strip('\n').split('\n')
    p = first_para(c); p.paragraph_format.space_before = Pt(2)
    for i, line in enumerate(lines):
        if i: p = c.add_paragraph(); p.paragraph_format.space_after = Pt(0)
        p.paragraph_format.line_spacing = 1.0
        r = p.add_run(line if line else ' '); set_font(r, MONO, 8.5)
        rf = r._element.get_or_add_rPr().find(qn('w:rFonts'))
        rf.set(qn('w:ascii'), 'Courier New'); rf.set(qn('w:hAnsi'), 'Courier New')  # '=='가 한 글자로 합쳐 보이지 않게
    spacer(doc, 3)


def two_col(doc, left, right, height_cm):
    t = doc.add_table(rows=2, cols=2); borders(t, 'AAAAAA')
    for j, (lab, note) in enumerate((left, right)):
        p = first_para(t.rows[0].cells[j]); add_runs(p, lab, size=9.5)
        if note:
            r = p.add_run('  ' + note); set_font(r, FONT, 8, False, '666666')
    t.rows[1].height = Cm(height_cm); t.rows[1].height_rule = WD_ROW_HEIGHT_RULE.EXACTLY
    spacer(doc, 3)


def check_line(doc, text):
    para(doc, text, size=9.5, space_after=3)


def grid(doc, widths, head, rows, height_cm, size=10):
    """표: 머리줄 + 적는 칸. rows의 각 줄은 미리 채울 글자 목록(빈칸은 '')."""
    t = doc.add_table(rows=1 + len(rows), cols=len(widths)); borders(t, 'AAAAAA'); t.autofit = False
    for i, line in enumerate([head] + rows):
        row = t.rows[i]
        if i:
            row.height = Cm(height_cm); row.height_rule = WD_ROW_HEIGHT_RULE.EXACTLY
        for j, w in enumerate(widths):
            c = row.cells[j]; c.width = Cm(w); c.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
            if i == 0: shade(c, 'F1F5F9')
            add_runs(first_para(c), line[j], size=size, bold=(i == 0))
    for j, w in enumerate(widths):
        t.columns[j].width = Cm(w)
    spacer(doc, 5)


def build_back_connect(doc):
    """6차시 뒷면: 엮기 표 + 실험 기록 + 인사이트 카드"""
    p = para(doc, '6차시 뒷면  쪼개고 · 엮고 · 의심하기', size=15, bold=True, color='1E3A8A', space_after=2)
    p.paragraph_format.page_break_before = True
    para(doc, '“함께 움직인다고 해서 원인은 아니다. 그럴듯할수록 먼저 시험한다.”', size=9.5, bold=True, color='0F766E', space_after=5)
    section_bar(doc, '5', '무엇으로 이을까?', '수업을 시작할 때 화면을 덮고 먼저 적어요 (10분)', 'BE185D')
    grid(doc, [4.2, 3.0, 5.4, 5.4], ['이을 자료', '이을 수 있나?', '열쇠 (같은 때 / 같은 곳)', '더 필요한 것'],
         [[a, 'O  /  X', '', ''] for a in ('기온 + 지하철', '인구 + 지하철', '인구 + 반려동물', '기온 + 반려동물')], 0.8)
    section_bar(doc, '6', '실험 기록', '예상을 먼저 적고 실행해요', '4338CA')
    grid(doc, [5.8, 3.6, 3.6, 5.0], ['활동', '내 예상', '결과 (숫자)', '“어?” 한 점'],
         [['지하철 회복: 전체 / 심야', '', '         /', ''], ['내가 고른 역: ____________', '', '         /', ''],
          ['구의 나이 × 지하철 시간', '', '', ''], ['기온 × 지하철 (그대로 비교)', '', '', ''], ['기온 × 지하철 (같은 달끼리)', '', '', '']], 0.9)
    write_box(doc, '마지막 두 줄은 데이터가 같은데 왜 결과가 달라졌을까?', 1.6, lines=2)
    section_bar(doc, '7', '나의 인사이트 카드', '가장 “어?” 했던 것 하나를 골라요', 'B45309')
    write_box(doc, '내가 발견한 것 + 근거가 된 숫자', 2.4, lines=3)
    write_box(doc, '다르게 설명할 수도 있는 이유', 1.6, lines=2)
    write_box(doc, '더 필요한 자료', 0.8, lines=1)
    write_box(doc, '짝의 반박 하나', 0.8, lines=1, label_note='내 확신:  ☆ ☆ ☆ ☆ ☆')


def build_back(doc, n, b):
    """뒷면: 변수 실험실 (3·4차시는 닮은꼴 찾기 포함)"""
    if b.get('connect'):
        return build_back_connect(doc)
    p = para(doc, f'{n}차시 뒷면  ' + ('닮은꼴 찾기 + 변수 실험실' if b.get('twin') else '변수 실험실'), size=15, bold=True, color='1E3A8A', space_after=2)
    p.paragraph_format.page_break_before = True
    para(doc, '“예상을 먼저 적고, 변수는 한 번에 하나만 바꾸고, 결론이 바뀌는 순간을 찾는다.”', size=9.5, bold=True, color='0F766E', space_after=5)
    tw = b.get('twin')
    if tw:
        section_bar(doc, '5', '닮은꼴 찾기', tw['sub'], 'BE185D')
        para(doc, '**손으로 먼저:** A = [10, 20, 40],  B = [100, 200, 400],  C = [40, 20, 10]을 각각 **가장 큰 값으로 나누어** 보세요.', size=10, space_after=3)
        para(doc, 'A → [ ____ , ____ , ____ ]     B → [ ____ , ____ , ____ ]     C → [ ____ , ____ , ____ ]     A와 닮은 쪽은 ( B / C )', size=10, space_after=6)
        para(doc, f'**내가 입력한 {tw["what"]}:** ____________________     **가장 닮았을 것 같은 곳(예상):** ____________________', size=10, space_after=5)
        grid(doc, [5.0, 8.5, 4.5], ['정규화 방법 (NORMALIZE)', f'가장 닮은 {tw["what"]}', '차이 점수'],
             [['최댓값으로 나누기', '', ''], ['전체 합으로 나누기', '', ''], ['정규화 안 함', '', '']], 0.85)
        write_box(doc, "'정규화 안 함'일 때, 컴퓨터는 무엇이 비슷한 곳을 찾은 걸까?", 0.9, lines=1)
        write_box(doc, tw['why'], 1.8, lines=2)
    section_bar(doc, '6' if tw else '5', '변수 실험실', b['title'], '4338CA')
    para(doc, f'**큰 질문: {b["q"]}**', size=10.5, space_after=3)
    para(doc, '바꿀 수 있는 변수:  ' + b['vars'], size=10, space_after=5)
    k = 4 if tw else 5
    grid(doc, [1.4, 4.6, 3.0, 4.0, 5.0], ['실험', '바꾼 변수 (하나만!)', '바꾼 값', '내 예상', '실제 결과'],
         [['1', '처음 값 그대로', '-', '', '']] + [[str(i), '', '', '', ''] for i in range(2, k + 1)], 1.0 if tw else 1.25)
    if tw:
        write_box(doc, '결론이 바뀐 순간과 그 이유', 2.4, lines=3)
    else:
        write_box(doc, '결론이 바뀐 순간은 언제인가요? (어떤 변수를 무엇에서 무엇으로 바꿨을 때)', 2.7, lines=3)
        write_box(doc, '왜 바뀌었을까요?', 2.7, lines=3)
        write_box(doc, b['think'], 3.6, lines=4)
        write_box(doc, '내 결론 한 문장', 1.8, lines=2, label_note='나는 (변수)를 (값)에서 (값)으로 바꿨더니 … 그래서 … 라고 생각한다.')


def build(n, title, data_line, think_q, think_hint, ask, code, predict_q, predict_note, verify_q, bonus, final_q, back):
    doc = Document()
    sec = doc.sections[0]
    sec.page_height = Cm(29.7); sec.page_width = Cm(21.0)
    sec.top_margin = sec.bottom_margin = Cm(1.2); sec.left_margin = sec.right_margin = Cm(1.5)
    st = doc.styles['Normal']; st.font.name = FONT; st.font.size = Pt(9.5)
    st.element.rPr.rFonts.set(qn('w:eastAsia'), FONT)

    # header
    t = doc.add_table(rows=1, cols=2)
    t.autofit = False
    c0, c1 = t.rows[0].cells
    t.columns[0].width = Cm(12.0); t.columns[1].width = Cm(6.0)
    c0.width = Cm(12.0); c1.width = Cm(6.0)
    p = first_para(c0); add_runs(p, f'{n}차시  생각 → 기록 → 검증', size=15, bold=True, color='1E3A8A')
    p2 = c0.add_paragraph(); p2.paragraph_format.space_after = Pt(0); add_runs(p2, title, size=10, color='334155')
    p = first_para(c1); p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    add_runs(p, '날짜: 2027년 1월 ____일', size=9.5)
    p = c1.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.RIGHT; p.paragraph_format.space_after = Pt(0)
    add_runs(p, '학번: ________  이름: __________', size=9.5)
    para(doc, '배화여고 겨울방학 데이터 특강 · ' + data_line, size=8, color='64748B', space_after=1)
    para(doc, '“AI가 답을 바로 주는 시대일수록, 내 생각을 먼저 적고 AI의 답은 내가 확인한다.”', size=9, bold=True, color='0F766E', space_after=4)

    # 1 think
    section_bar(doc, '1', '생각하기', '키보드와 화면을 덮고, 혼자 생각해서 적어요 (5분)', '2563EB')
    para(doc, think_q, size=9.5, space_after=2)
    write_box(doc, '내가 생각한 순서 (문제를 작은 단계로 쪼개기)', 3.3, lines=4, label_note=think_hint)

    # 2 write / predict
    section_bar(doc, '2', '기록하기', '친구가 제미나이에게 받은 코드를 읽고, 실행하기 전에 예측해요 (5분)', 'D97706')
    para(doc, f'친구가 제미나이(Gemini)에게 **“{ask}”**라고 물었더니 이런 코드를 받았어요.', size=9.5, space_after=2)
    code_box(doc, code)
    two_col(doc, (predict_q, predict_note), ('이 코드를  ( 믿는다 / 못 믿는다 )', '이유를 꼭 적기'), 2.1)

    # 3 verify
    section_bar(doc, '3', '검증하기', 'Colab에서 실행하고, 내 예측·내 코드와 비교해요 (10분)', '0D9488')
    two_col(doc, ('실행 결과 (제미나이 코드)', None), ('내가 구한 결과 / 다른 방법으로 구한 결과', None), 1.3)
    para(doc, verify_q, size=9.5, space_after=2)
    check_line(doc, '무엇으로 확인했나요?   □ 상식   □ 기준 문장   □ 손 계산   □ 다른 방법으로 계산   □ 데이터 직접 보기')
    check_line(doc, '내 판단:  제미나이의 결과는  ( 맞다 / 틀렸다 )')
    write_box(doc, '틀렸다면 문제인 줄과 고친 코드 / 맞다면 맞다고 판단한 근거', 2.2, lines=3)
    if bonus:
        para(doc, '➕ ' + bonus, size=8.5, color='475569', space_after=3)

    # 4 reflect
    section_bar(doc, '4', '오늘의 한 줄', '수업을 마치며 (3분)', '7C3AED')
    write_box(doc, final_q, 1.3, lines=2)
    write_box(doc, 'AI가 없어도 이제 내가 스스로 할 수 있게 된 것', 0.7, lines=1)

    build_back(doc, n, back)

    base = os.path.join(OUT, f'{n:02d}_생각기록검증_{n}차시')
    doc.save(base + '.docx')
    return base + '.docx'


SHEETS = [
    dict(n=1, title='데이터에게 질문하기 — 서울 기온에서 가장 더운 날 찾기',
         data_line='사용 데이터: 기상청 서울 일별 기온 3,642일 (2017-01-01 ~ 2026-12-21)',
         think_q='3,642일의 기온이 한 줄씩 들어올 때, **가장 더웠던 날과 그 기온**을 찾으려면 컴퓨터는 어떤 순서로 일해야 할까요? 기온 칸이 비어 있는 날은 어떻게 할까요?',
         think_hint='(포스트잇이 몇 장 필요한지, 처음엔 무엇을 적어 둘지)',
         ask='최근 10년 서울에서 가장 더웠던 날을 찾는 코드 짜 줘',
         code="""hottest_temp = '0'
for row in data:
    if row[-1] == '':          # 빈칸은 건너뛰기
        continue
    if row[-1] > hottest_temp:
        hottest_temp = row[-1]
        hottest_date = row[0]
print(hottest_date, hottest_temp)""",
         predict_q='출력될 날짜와 기온 예측', predict_note='(몇 월쯤일까?)',
         verify_q='제미나이가 고른 날짜는 몇 월인가요? 그 기온이 "10년 중 가장 더운 날"로 말이 되나요? 어느 줄이 문제일까요?',
         bonus='더 해 보기: 노트북의 카드 9(가장 추운 날)와 카드 2(폭염일수 33도 이상)도 같은 순서로 검증해 보세요.',
         final_q='AI 코드를 믿기 전에 내가 꼭 확인할 것 한 가지는?'),
    dict(n=2, title='숫자를 그림으로 번역하기 — 광복절 기온은 정말 꾸준히 올랐을까?',
         data_line='사용 데이터: 기상청 서울 일별 기온, 매년 8월 15일 10년치',
         think_q='누군가 "광복절 기온이 10년 동안 꾸준히 올랐다"고 말한다면, 그 말이 맞는지 확인하려면 **어떤 숫자와 어떤 그래프**가 필요할까요? y축은 어디서부터 그려야 공정할까요?',
         think_hint='(내가 그릴 그래프를 옆에 간단히 스케치해도 좋아요)',
         ask='광복절 서울 기온이 올랐는지 그래프로 보여 주고 결론도 말해 줘',
         code="""plt.plot(years, high, marker='o')
plt.ylim(23, 39)
plt.title('광복절 서울 최고기온, 10년 동안 꾸준히 상승!')
plt.show()
print('최근 10년 광복절 기온은 꾸준히 올랐습니다.')
print('지구온난화의 뚜렷한 증거입니다.')""",
         predict_q='이 그래프는 어떻게 보일까? (간단히 그리기)', predict_note='',
         verify_q='숫자를 직접 출력해 보세요. 전년보다 내려간 해는 몇 번인가요? y축을 0~40으로 바꾸면 인상이 어떻게 달라지나요? 하루 기온 10개로 "지구온난화의 증거"라고 말해도 될까요?',
         bonus='더 해 보기: 하루 대신 "8월 전체 평균 최고기온"을 연도별로 구해 다시 그려 보세요.',
         final_q='그래프를 볼 때 앞으로 내가 먼저 확인할 것 한 가지는?'),
    dict(n=3, title='공정하게 비교하는 법 — 사직동의 65세 이상 비율',
         data_line='사용 데이터: 행정안전부 주민등록 연령별 인구 (2026년 11월, 전국 3,922개 구역)',
         think_q='counts[0]에는 0세 인구, counts[1]에는 1세 인구 … counts[100]에는 100세 이상 인구가 들어 있어요. **65세 이상 인구**를 구하려면 몇 번 칸부터 더해야 할까요? 비율은 어떻게 구할까요?',
         think_hint='(인덱스 번호와 나이를 짝지어 적어 보기)',
         ask='종로구 사직동의 65세 이상 비율을 구해 줘',
         code="""full_name, total, counts = get_age_counts('종로구 사직동')
senior = sum(counts[64:])          # 65세 이상 인구
print(full_name, senior / total * 100, '%')""",
         predict_q='고령 비율 예측 (%)', predict_note='(에러가 날까, 안 날까?)',
         verify_q='에러 없이 실행됐다면 맞는 걸까요? counts[64]는 몇 살인지 print(header[2 + 64])로 확인해 보세요. 내가 만든 파이 차트의 고령 비율과 같나요?',
         bonus='더 해 보기: 노트북의 카드 4(전국 고령화율 TOP 5)는 실행하면 에러가 나요. 에러 메시지 마지막 줄을 읽고 원인을 찾아보세요.',
         final_q='에러가 나지 않는 오류를 찾으려면 무엇을 해야 할까?'),
    dict(n=4, title='12년 도시의 역사를 읽다 — 환승역을 하나로 합치기',
         data_line='사용 데이터: 서울 열린데이터광장 지하철 시간대별 승하차 (2026년 11월, 621개 역-호선)',
         think_q='시청역은 1호선과 2호선에 따로 기록되어 있어요. **역 이름별로 08시 하차 인원을 합치려면** 딕셔너리(dict)를 어떤 순서로 써야 할까요? 같은 역이 두 번째로 나오면 어떻게 해야 할까요?',
         think_hint='(처음 나온 역 / 이미 있는 역일 때 각각 할 일)',
         ask='환승역은 노선을 합쳐서 08시 하차 TOP 5를 구해 줘',
         code="""station = {}
for row in data_26:
    name = row[2]
    station[name] = int(row[12])     # 08시 하차 인원
top = sorted(station.items(), key=lambda x: x[1], reverse=True)
print(top[:5])""",
         predict_q='TOP 5에 나올 역 예측', predict_note='(가산디지털단지는 몇 위?)',
         verify_q='"합산 전" 1위였던 가산디지털단지는 어디로 갔나요? 시청(1·2호선)은 왜 없을까요? 합쳤다는데 숫자가 합산 전과 똑같은 역은 무엇을 뜻할까요?',
         bonus="더 해 보기: d = {}; d['a'] = 1; d['a'] = 2; print(d) 를 실행하고 결과를 위 코드와 연결해 보세요.",
         final_q='집계(합치기) 결과를 믿기 전에 비교해 볼 기준은?'),
    dict(n=5, title='나만의 PPDAC 프로젝트 — 2015년 지하철 이용객은 몇 명?',
         data_line='사용 데이터: 서울 지하철 월별 승하차 12년치 (2015-01 ~ 2026-11, 85,377행)',
         think_q='한 사람이 지하철을 한 번 타면 데이터에는 **승차와 하차에 각각 몇 번** 기록될까요? "이용객 수"를 정확하게 말하려면 어떤 열을 써야 하고, 단위는 "명"과 "회" 중 무엇이 맞을까요?',
         think_hint='(내가 오늘 학교에 온 길을 예로 들어 보기)',
         ask='2015년 서울 지하철 이용객이 몇 명인지 설명해 줘',
         code="""riders_2015 = df_sub[df_sub['연도'] == '2015']['총이용객'].sum()
print(riders_2015 / 1e8, '억 명이 이용했습니다.')
print('서울 시민 한 사람이 1년에',
      round(riders_2015 / 9_267_084), '번씩 탄 셈이에요!')""",
         predict_q='제미나이의 설명 중 의심되는 부분', predict_note='',
         verify_q='df_sub.head(3)으로 총승차·총하차·총이용객의 관계를 찾아보세요. 한 번 탄 사람은 몇 번 세어지나요? 서울 인구로 나누는 것은 공정할까요?',
         bonus='더 해 보기: 노트북의 카드 8 — "2026년 이용이 6% 줄었다"는 말도 2026년 데이터가 몇 월까지인지 확인하고 검증해 보세요.',
         final_q='5일 동안 AI에게 맡겨도 되는 일과 내가 끝까지 해야 하는 일은?'),
    dict(n=6, title='자료를 엮어 바라보기 — 합쳤는데 왜 줄었지?',
         data_line='사용 데이터: 행정안전부 인구(행정동 17개) + 종로구 반려동물 등록(법정동 83개)',
         think_q='종로구 **인구 자료**와 **반려동물 자료**를 합쳐 "인구 100명당 반려동물 수"를 구하려고 해요. 한 자료는 행정동, 다른 자료는 법정동으로 되어 있어요. 어떤 순서로 이어야 할까요? 잘 이어졌는지는 무엇을 세어 보면 알 수 있을까요?',
         think_hint='(같은 이름이면 같은 동네일까?)',
         ask='종로구 인구랑 반려동물 자료를 합쳐서 인구 100명당 반려동물 수를 구해 줘',
         code="""# people: 행정동 17개의 인구 / animals: 법정동 83개의 반려동물
merged = people.merge(animals, left_on='동', right_on='법정동명')
merged['100명당'] = merged['등록동물수(마리)'] / merged['인구'] * 100
merged = merged.sort_values('100명당')
print(merged[['동', '인구', '등록동물수(마리)', '100명당']])""",
         predict_q='몇 개 동네가 나올까?', predict_note='(17개? 83개? 다른 수?)',
         verify_q='합치기 전 반려동물은 11,562마리였어요. 합친 뒤에는 몇 마리인가요? 9천 명 넘게 사는 교남동에 반려동물이 3마리라는 결과가 말이 되나요?',
         bonus='더 해 보기: 우리 학교가 있는 필운동의 반려동물은 어느 행정동에 더해졌어야 할까요?',
         final_q='두 자료를 합친 뒤 내가 항상 확인할 것 한 가지는?'),
]

BACKS = {
    6: dict(connect=True),
    1: dict(title='폭염의 기준은 누가 정할까?', q="기준을 바꿔도 '더워졌다'는 결론은 그대로일까?",
            vars='COLUMN(어떤 기온) · LIMIT(기준 온도) · DIRECTION(이상/이하) · SPLIT_YEAR(최근의 시작)',
            think="뉴스에서 '폭염이 늘었다'고 할 때, 기사에 꼭 밝혀야 할 변수는 무엇일까요?"),
    2: dict(title='같은 데이터, 다른 이야기', q='무엇을 고르고 어떻게 그리느냐에 따라 이야기가 달라질까?',
            vars='MONTH(월) · DAY(일, 0은 그 달 평균) · COLUMN(어떤 기온) · Y_MIN, Y_MAX(세로축)',
            think="y축만 바꿨을 때 달라진 것과 달라지지 않은 것은 무엇인가요? 나라면 어떤 y축이 정직할까요?"),
    3: dict(title="어느 동네가 더 '젊은' 동네일까?", q='사람 수로 볼 때와 비율로 볼 때, 이기는 동네가 바뀔까?',
            vars='TOWN_A, TOWN_B(두 동네) · AGE_FROM, AGE_TO(나이대) · METHOD(사람 수/비율)',
            twin=dict(what='동네', sub='우리 동네와 나이 구조가 가장 닮은 동네는? (15분)', why='그래프에서 닮은 나이대와 다른 나이대는? 왜 닮았을까?')),
    4: dict(title="'가장 많이 성장한 역'은 하나일까?", q='기준 연도와 최소 이용객을 바꾸면 1위 역도 바뀔까?',
            vars='YEAR_FROM, YEAR_TO(비교할 해) · MIN_RIDERS(최소 이용객, 만 명) · RANK_BY(순위 기준)',
            twin=dict(what='역', sub='내 역과 하루 리듬이 가장 닮은 역은? (15분)', why='그래프에서 닮은 시간대와 다른 시간대는? 왜 닮았을까?')),
    5: dict(title="'반려동물 1등 동네'를 뽑는 기준", q='기준을 바꾸면 1등 동네도 바뀔까? 어떤 기준이 가장 공정할까?',
            vars='RANK_BY(순위 기준) · MIN_OWNERS(최소 소유자 수) · TOP_N(몇 등까지)',
            think='내 PPDAC 프로젝트에서는 어떤 변수를 바꿔 볼까요? 바꿔도 결론이 같을까요?'),
}

paths = [build(**s, back=BACKS[s['n']]) for s in SHEETS]
print('\n'.join(paths))
