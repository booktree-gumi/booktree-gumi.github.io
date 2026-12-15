// ─────────────────────────────────────────────
// 학원 소식 게시판 (책나무 산동독서논술학원 홈페이지)
// 맨 위에 쓴 글이 홈페이지에서도 맨 위에 나옵니다. 새 글은 맨 위에 넣으세요.
//
//  cat   : '공지' | '수상' | '이벤트' | '특강'   ← 게시판 칸 이름
//  date  : '2026.12' 처럼. 모르면 비워 두기('')
//  title : 제목
//  sum   : 목록에 보이는 한 줄
//  img   : 큰 그림(눌렀을 때) · thumb : 목록용 작은 그림 (없으면 책솔이)
//  body  : 눌렀을 때 보이는 글 (HTML 가능)
//  link  : 버튼 [글자, 주소]  · pin : true 면 맨 위 고정
// ─────────────────────────────────────────────
window.POSTS = [
  {
    cat: '특강', pin: true, date: '2026.12',
    title: '2027 겨울방학 몰입독서 특강 접수',
    sum: '1. 11.(월) ~ 2. 26.(금) 7주 · 원하는 날짜를 골라 신청 · 선착순',
    thumb: 'img/chaeksoli_yay.png',
    body: `<p>겨울방학 동안 수준별 맞춤독서와 1:1 북토킹, 독후활동·글쓰기로 독서량과 집중력을 높이는 특강입니다.</p>
<dl class="kv"><dt>기간</dt><dd>2027. 1. 11.(월) ~ 2. 26.(금) 평일, 7주</dd>
<dt>시간</dt><dd>1부 10:30 · 2부 11:30 시작</dd>
<dt>반</dt><dd>A반 60분 (초등·중등) · B반 80분 (초5 이상)</dd>
<dt>수업</dt><dd>맞춤독서·북토킹·글쓰기 · 비문학 · 시사독해 · 어휘<br>중등은 문학·세계사·비문학을 더합니다.</dd>
<dt>횟수</dt><dd>8회 · 12회 · 15회 중 선택<br>교육비는 학원으로 문의해 주세요.</dd></dl>`,
    link: ['달력에서 날짜 골라 신청', 'https://booktree-gumi.github.io/winter/']
  },
  {
    cat: '수상', date: '2026.12',
    title: '2026 책나무 우수지점 선정 · 4년 연속',
    sum: '2023 · 2024 · 2025 · 2026, 4년 연속 책나무 우수지점으로 선정되었습니다',
    img: 'img/award-4years.jpg', thumb: 'img/awards-plaques.jpg',
    body: `<p>책나무 산동독서논술학원이 2026년 책나무 우수지점으로 선정되었습니다. 2023년부터 4년 연속입니다.</p>
<img src="img/awards-plaques.jpg" alt="책나무 우수지점 명패 2023·2024·2026 우수지점, 2025 장려상, GOLD TREE, PLATINUM TREE">
<img src="img/award-2026-list.jpg" alt="2026 책나무 우수지점 발표 — 구미 확장단지점">
<dl class="kv"><dt>2023</dt><dd>우수지점</dd>
<dt>2024</dt><dd>우수지점</dd>
<dt>2025</dt><dd>우수지점 · 장려상</dd>
<dt>2026</dt><dd>우수지점</dd></dl>
<p>매일 책을 끝까지 읽고 생각을 글로 써 온 아이들, 믿고 맡겨 주신 학부모님 덕분입니다. 감사합니다.</p>
<p>상장은 받는 대로 사진으로 다시 올려 드리겠습니다.</p>`
  },
  {
    cat: '공지', date: '2026.12',
    title: '12월 공지사항',
    sum: '수업 11. 30 ~ 12. 28 · 25일 성탄절 휴원 · 29~31일 학원 방학',
    img: 'img/news/2026-12-notice.jpg', thumb: 'img/news/2026-12-notice-s.jpg'
  },
  {
    cat: '공지', date: '',
    title: '결석도 보강도 이제 버튼 하나로',
    sum: '결석·보강·시간 변경을 휴대폰으로 바로 신청하세요',
    thumb: 'img/chaeksoli_write.png',
    body: `<p>결석·보강·시간 변경은 신청 페이지에서 날짜와 시간을 골라 바로 접수하실 수 있어요. 접수되면 알림톡으로 결과를 알려 드립니다.</p>
<p>보강은 한 달에 2번까지 신청하실 수 있고, 더 필요하시면 학원으로 연락 주세요.</p>
<p>카카오톡 채널 「책나무 산동독서논술학원」에서도 신청하실 수 있습니다.</p>`,
    link: ['보강 · 결석 신청하기', 'https://booktree-gumi.github.io/sinchung/']
  },
  {
    cat: '이벤트', date: '2026.12',
    title: '12월 문학 독서골든벨',
    sum: '학년별 전래·고전 문학 지정도서를 읽고 골든벨 퀴즈에 도전합니다.',
    thumb: 'img/chaeksoli_q.png',
    body: `<p>학년별 전래·고전 문학 지정도서를 읽고, 인물의 마음과 행동, 작품에 담긴 의미를 살펴봅니다. 독서골든벨 퀴즈로 작품 이해도를 점검하고, 같은 책으로 문학 독서감상문까지 써 봅니다.</p>`
  },
  {
    cat: '이벤트', date: '2026.12',
    title: '2026년 나의 독서 이야기',
    sum: '내가 뽑은 올해의 책 BEST 3 · 친구에게 추천하고 싶은 책',
    thumb: 'img/chaeksoli_write.png',
    body: `<p>한 해 동안 읽은 책을 돌아보며 기억에 남는 책을 고르고, 고른 이유와 나의 독서 경험을 글로 씁니다.</p>`
  },
  {
    cat: '수상', date: '',
    title: '제3회 전국 책나무 독서 감상문 대회 6명 수상',
    sum: '최우수상 1 · 우수상 2 · 장려상 3',
    img: 'img/award-essay-winners.jpg', thumb: 'img/award-essay-winners.jpg',
    body: `<p>끝까지 글을 써 내려간 모든 학생들에게 박수를 보냅니다.</p><img src="img/award-essay-card.jpg" alt="제3회 책나무 독서 감상문 대회 6명 수상"><img src="img/award-essay-prizes.jpg" alt="제3회 책나무 독서 감상문 대회 상장과 장학금"><ul class="winners"><li><span>최우수상 · 중1</span><b>박○윤</b></li><li><span>우수상 · 초4</span><b>배○율</b></li><li><span>우수상 · 초3</span><b>길○우</b></li><li><span>장려상 · 초5</span><b>송○우</b></li><li><span>장려상 · 초4</span><b>심○하</b></li><li><span>장려상 · 초3</span><b>윤○온</b></li></ul>`
  },
  {
    cat: '수상', date: '',
    title: '제23회 YES24 어린이 독후감 대회 4명 수상',
    sum: '전국 9,455편 중 동상 1 · 장려상 3',
    img: 'img/award-yes24-stage.jpg', thumb: 'img/award-yes24-stage.jpg',
    body: `<p>전국에서 응모한 9,455편 가운데 단 65명만 받은 동상을 초2 이○윤 학생이 받았습니다. 11월 28일 국립중앙도서관 시상식에 다녀왔고, 독후감 「진정한 우정을 나눈 두꺼비와 올빼미」는 도서관에 전시되었습니다. 장려상도 3명이 함께 받았어요.</p>
<img src="img/award-yes24-exhibit.jpg" alt="『화요일의 두꺼비』 독후감 국립중앙도서관 전시">
<img src="img/award-yes24-medals.jpg" alt="YES24 어린이 독후감 대회 장려상 3명 상장과 메달">
<img src="img/award-yes24.jpg" alt="YES24 어린이 독후감 대회 동상 1명·장려상 3명">`
  },
  {
    cat: '수상', date: '',
    title: '제3회 산동읍 사랑 글짓기 대회 수상',
    sum: '국회의원상 3명을 비롯해 여러 학생이 상을 받았습니다',
    img: 'img/award-sandong.jpg', thumb: 'img/award-sandong.jpg',
    body: `<p>산동읍 사랑 글짓기 대회에서 책나무 학생들이 국회의원상 3명을 비롯해 여러 상을 받았습니다. 진심으로 축하합니다!</p>`,
    link: ['인스타그램에서 보기', 'https://www.instagram.com/booktree_gumi/']
  },
  {
    cat: '수상', date: '2026',
    title: '구미인덕중 글사랑 백일장 수상',
    sum: '중학교 1학년 학생이 교내 글사랑 백일장에서 상을 받았습니다',
    thumb: 'img/chaeksoli_write.png',
    link: ['인스타그램에서 보기', 'https://www.instagram.com/booktree_gumi/']
  },
  {
    cat: '이벤트', date: '',
    title: '책나무 어휘골든벨',
    sum: '어휘골든벨 주간 · 최우수상 · 우수상 · 장려상 · 발전상',
    thumb: 'img/chaeksoli_q.png',
    body: `<p>책과 함께 쌓아 온 낱말 실력을 겨루는 어휘골든벨 주간을 열었습니다. 최우수상·우수상·장려상·발전상을 받은 학생들, 그리고 끝까지 도전한 모든 학생을 축하합니다.</p>`,
    link: ['인스타그램에서 보기', 'https://www.instagram.com/booktree_gumi/']
  },
  {
    cat: '이벤트', date: '2026.10',
    title: '한글날 수업',
    sum: '훈민정음 서문부터 독립선언서까지 따라 쓰며 읽기',
    thumb: 'img/chaeksoli_write.png',
    body: `<p>한글날을 맞아 훈민정음 서문부터 독립선언서까지, 우리 글의 역사가 담긴 글을 읽고 바르게 따라 써 보았습니다.</p>`,
    link: ['인스타그램에서 보기', 'https://www.instagram.com/booktree_gumi/']
  },
  {
    cat: '수상', date: '',
    title: '4년 연속 책나무 우수지점',
    sum: '2023 · 2024 우수지점 · GOLD TREE · PLATINUM TREE',
    img: 'img/awards-plaques.jpg', thumb: 'img/awards-plaques.jpg',
    body: `<p style="margin-top:12px">2023년·2024년 우수지점에 이어 GOLD TREE, PLATINUM TREE 우수지점까지 4년 연속 책나무 우수지점으로 뽑혔습니다. 2025년에는 장려상도 받았어요.</p>
<img src="img/awards-cert.jpg" alt="우수지점장·우수지도자상 상장" style="border-radius:14px">`
  },
  {
    cat: '수상', date: '2026',
    title: '2026 1학기 책나무 리더들',
    sum: '학급 회장·부회장, 전교 임원이 된 책나무 아이들',
    img: 'img/leaders-1.jpg', thumb: 'img/leaders-1.jpg',
    body: `<img src="img/leaders-2.jpg" alt="임명장이 걸린 학원 벽면" style="margin-top:10px;border-radius:14px">`
  }
];
