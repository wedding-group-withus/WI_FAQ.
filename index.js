/* ==========================================================================
   WEDDING GROUP WITHUS ANYANG - CLIENT INTERACTION ENGINE
   Features: Dual Mode, Chosung Search, Synonyms, Smooth RSVP, Floating Menu
   ========================================================================== */

// 1. Premium FAQ Data Store
const faqData = {
  guest: [
    {
      id: "g1",
      category: "교통/주차",
      question: "지하철로 찾아오려면 어떻게 해야 하나요?",
      answer: "1호선 <strong>명학역 1번 출구</strong>에서 나와 직진 방향으로 도보 약 2~5분 거리(약 200m)에 위치하고 있습니다. 역세권 단독 건물 베뉴로서 출구에서부터 안내 표지판과 유도 안내선이 배치되어 있어 하객 분들이 헤매지 않고 매우 편리하게 찾으실 수 있습니다.<br><br><a href='https://map.naver.com/p/directions/3zfRhT,2AEs06,%EB%AA%85%ED%95%99%EC%97%AD(%EC%84%B1%EA%B2%B0%EB%8C%80%ED%95%99%EA%B5%90)1%EB%B2%88%EC%B6%9C%EA%B5%AC,21404926,PLACE_POI/3zfORk,2AEpzT,%EC%9B%A8%EB%94%A9%EA%B7%B8%EB%A3%B9%EC%9C%84%EB%8D%94%EC%8A%A4%20%EC%95%88%EC%96%91,34585318,PLACE_POI/-/walk?c=17.00,0,0,0,dh' target='_blank' class='inline-naver-map-btn'><i class='fa-solid fa-map-location-dot'></i> 명학역 1번 출구에서 위더스 도보 길찾기</a>",
      keywords: ["지하철", "대중교통", "명학역", "명학", "출구", "오시는길", "지하철역", "도보", "거리", "ㅈㅎㅊ", "ㅁㅎㅇ", "ㅇㅅㄱ", "1번", "1번출구", "명학역 1번출구", "지하철위치", "명학역위치"]
    },
    {
      id: "g2",
      category: "교통/주차",
      question: "자차로 올 때 주차 공간과 주차 요금은 어떻게 되나요?",
      answer: "웨딩그룹 위더스 안양점은 <strong>내·외부 주차 공간을 포함하여 최대 1,000대 규모의 대형 주차장</strong>을 보유하고 있습니다. 하객 분들의 편안한 주차를 위해 <strong>2시간 무료 주차</strong> 혜택을 제공합니다. <strong>본관 내부 주차장은 2시간 무료 자동 할인</strong>이 제공되나, <strong>외부 주차장 이용 시에는 1층 로비 및 안내데스크에 마련된 태블릿을 이용하여 직접 사전등록</strong>을 진행해 주셔야 2시간 무료 혜택을 받으실 수 있습니다. 무료 시간 이후에는 10분당 소정의 요금이 부과될 수 있으니 참고해 주시기 바랍니다.",
      keywords: ["주차", "주차장", "주차요금", "무료주차", "시간", "자차", "자동차", "대수", "천대", "1000대", "태블릿", "사전등록", "ㅈㅊ", "ㅈㅊㅈ", "ㅁㄹㅈㅊ", "주차비용", "주차비", "주차금액", "주차결제", "주차요금/시간", "주차자리", "주차공간", "주차대수", "주차요금시간", "무료주차시간"]
    },
    {
      id: "g3",
      category: "연회/식사",
      question: "식사를 하는 피로연장(연회장)은 몇 층인가요?",
      answer: "하객 분들의 혼잡을 최소화하고 격조 높은 식사 분위기를 유지하기 위해 예식 시간 및 예약 홀에 따라 지정 연회장이 <strong>8F , 6F</strong> 중 배정됩니다. 예식 당일 1F 로비의 LED 전광판 및 엘리베이터 앞 안내 요원을 통해 신랑신부님의 성함과 매칭된 연회장을 확인하신 후 품격 있는 연회를 즐겨주시기 바랍니다.",
      keywords: ["식사", "연회장", "피로연장", "피로연", "층수", "연회", "뷔페", "밥", "식당", "8층", "6층", "ㅅㅅ", "ㅇㅎㅈ", "ㅍㄹㅇㅈ", "ㅂㅍ", "연회장 위치", "연회장위치", "피로연장위치", "식사위치", "뷔페위치", "뷔페층", "연회장층", "피로연장층", "피로연위치", "식당위치"]
    },
    {
      id: "g4",
      category: "연회/식사",
      question: "뷔페 이용 시간과 메뉴 퀄리티는 어떻게 되나요?",
      answer: "식사는 해당 예식 시간 기준 30분 전부터 입장이 가능하며, 총 2시간 동안 품격 있고 여유롭게 만찬을 즐기실 수 있습니다. 엄선된 170여 가지의 최고급 제철 요리로 구성된 프리미엄 뷔페가 제공되며, 즉석에서 엄선해 드리는 라이브 키친 코너가 강점입니다. (혼주 분들을 위한 별도의 품격 있는 식사 공간도 내부에 마련되어 있습니다.)",
      keywords: ["뷔페", "식사시간", "메뉴", "음식", "이용시간", "식사", "명장", "밥", "ㅂㅍ", "ㅅㅅ", "ㅇㅅ", "뷔페 이용시간", "뷔페이용시간", "뷔페시간", "식사시간표"]
    },
    {
      id: "g5",
      category: "기타/시설",
      question: "축의금 봉투 배치를 어디에 되어 있고, ATM기는 건물 내에 있나요?",
      answer: "하객 분들을 위한 축의금 봉투와 펜은 각 홀 로비 중앙 of 방명록 테이블에 여유롭게 배치되어 있습니다. 또한 급히 현금을 출금하셔야 하는 하객 분들을 위해 <strong>건물 1층, 6층, 9층 로비</strong>에 금융 자동화기기(ATM)가 편리하게 완비되어 운영 중입니다.",
      keywords: ["ATM", "돈", "출금", "현금", "봉투", "축의금", "축의금봉투", "은행", "에이티엠", "1층", "6층", "9층", "ㅂㅌ", "ㅊㅇㄱ", "ATM기 위치", "ATM기위치", "atm", "atm기위치", "atm위치", "축의금봉투위치", "봉투위치", "돈봉투"]
    }
  ],
  couple: [
    {
      id: "c1",
      category: "웨딩홀",
      question: "위더스 안양의 '단독 건물 베뉴'의 특별한 장점은 무엇인가요?",
      answer: "<strong>가장 완벽한 하루를 위해, 건물이 스스로 무대가 되기로 했습니다.</strong><br><br>웨딩그룹 위더스 안양점은 복잡한 상가 한편이나 일반 오피스가 혼재된 빌딩에서 촉박한 시간 속에 쫓기듯 올리는 결혼식이 아닌, <strong>오직 두 사람의 시작만을 위해 지하부터 옥상까지 세밀하게 설계된 국내 최대 규모의 '웨딩 전용 단독 랜드마크 빌딩'</strong>입니다.<br><br>이 압도적인 타이틀 뒤에는 예식 당일 외부 유입 고객을 완벽히 차단하여 최고의 프라이빗함을 선사하고, 두 사람의 긴장을 기분 좋은 설렘으로 바꾸며, 축하하러 오신 하객분들의 발걸음에도 남다른 격조와 품격을 더하겠다는 위더스만의 집요한 약속이 깃들어 있습니다. 동선 또한 하객과 혼주 모두에게 완벽히 최적화되어 스트레스 없는 가장 쾌적한 예식을 보장합니다.<br><br>시간이 흘러도 변하지 않을 깊은 감동, 새로운 인생의 첫 페이지를 여는 그 찬란한 순간에 언제나 Wedding Group WITHUS가 품격 있게 함께하겠습니다.",
      keywords: ["단독건물", "단독홀", "베뉴", "건물", "웨딩홀", "장점", "특징", "단독", "ㄷㄷㄱㅁ", "ㅂㄴ", "단독베뉴", "단독건물베뉴", "위더스장점", "단독홀장점", "단독건물장점"]
    },
    {
      id: "c2",
      category: "웨딩홀",
      question: "6층 벨라홀과 9층 메리엘홀의 컨셉과 차이점이 궁금합니다.",
      answer: "위더스 안양은 어두운 호텔식 연출의 상반된 매력을 지닌 두 개의 홀이 있습니다.<br><br><strong>🌿 6F 벨라홀 :</strong> 반짝이는 은하수 잔조명과 민들레 홀씨 크리스탈 조명이 어우러진 '그리너리 가든 로맨틱 웨딩' 분위기입니다. 아기자기하면서도 눈부시게 화려합니다.<br><strong>🏰 9F 메리엘홀 :</strong> 높은 층고와 웅장한 대형 클래식 샹들리에가 주는 압도적 스케일의 '대저택 컨벤션 호텔식 웨딩' 분위기입니다. 9층 야외 하늘정원 테라스와 바로 연결되어 하객 분들의 쉼터로도 최적입니다.",
      keywords: ["벨라홀", "메리엘홀", "홀차이", "홀컨셉", "샹들리에", "층고", "하늘정원", "분위기", "6층", "9층", "ㅂㄹㅎ", "ㅁㄹㅇㅎ", "ㅊㄱ", "예식홀비교", "웨딩홀비교", "벨라홀메리엘홀", "웨딩홀컨셉", "예식홀차이", "웨딩홀차이"]
    },
    {
      id: "c3",
      category: "예약/견적",
      question: "예식 간격은 어떻게 되며 하루에 몇 팀이나 진행하나요?",
      answer: "타 웨딩홀의 번잡한 1시간 예식과 차별화하여, 위더스 안양점은 <strong>70분 간격의 한층 여유로운 분리 예식</strong>으로 세심하게 운영됩니다. 홀별로 교차 배치하여 로비 및 엘리베이터의 혼잡을 대폭 완화하였으며, 신랑신부님뿐만 아니라 축하해 주시는 모든 하객 분들이 오롯이 예식의 주인공에게만 집중할 수 있는 쾌적한 예식 환경을 보장합니다.",
      keywords: ["예식간격", "시간", "간격", "타임", "예식시간", "분리예식", "몇분", "ㅇㅅㄱㄱ", "ㅂㄹㅇㅅ", "예식시간간격", "식간격", "예식타임", "하루예식팀"]
    },
    {
      id: "c4",
      category: "예약/견적",
      question: "최소 보증 인원과 대관료 및 식대 견적 확인은 어떻게 하나요?",
      answer: "예식 보증 인원은 홀(벨라홀/메리엘홀) 및 예식 시즌, 골든타임 요일에 따라 차등적으로 적용(일반적으로 200~300명선)됩니다. 대관료와 식대는 프로모션 패키지 혜택과 잔여 타임 특별 할인이 적용되면 대폭 절감되므로, 정확한 맞춤 견적은 하단의 <strong><a href='https://www.withusay.co.kr/reservation/wedding/' target='_blank' style='color:#B89A5F;text-decoration:underline;font-weight:700;'>[공식 예약상담 신청]</a> 또는 예약센터(031-468-6600)</strong>로 문의 시 가장 매력적인 가격으로 컨설팅해 드립니다.",
      keywords: ["식대", "대관료", "가격", "보증인원", "최소보증인원", "견적", "할인", "프로모션", "비용", "ㅅㄷ", "ㄷㄱㄹ", "ㄱㅈ", "ㅂㅇ", "대관료식대", "대관비용", "식사요금", "예식비용", "견적확인", "상담견적", "결제", "금액", "요금"]
    },
    {
      id: "c5",
      category: "기타/상담",
      question: "신부대기실 및 혼주 메이크업실 등 부대시설 동선은 편리한가요?",
      answer: "신부님의 최고의 날을 위해 <strong>신부대기실은 예식홀과 동일한 층에 배치</strong>되어 동선 낭비를 없앴으며, 신부님 전용 화장실과 프라이빗 락커가 완비되어 있습니다. 혼주 메이크업실, 품격 있는 테일러 드레스실, 전통 고증을 살린 폐백실이 모두 단독 건물 내에 유기적으로 배치되어 있어 예식 당일 이동 동선상 번잡함이 전혀 없이 완벽히 케어 받으실 수 있습니다.",
      keywords: ["동선", "신부대기실", "메이크업", "메이크업실", "부대시설", "드레스실", "폐백실", "혼주", "ㄷㅅ", "ㅅㅂㄷㄱㅅ", "ㅁㅇㅋㅇ", "이동동선", "신부대기실위치", "메이크업실위치", "부대시설동선", "폐백실위치", "드레스실위치"]
    },
    {
      id: "c6",
      category: "기타/상담",
      question: "계약 변경 및 취소/환불 규정은 어떻게 운영되나요?",
      answer: "위더스 안양은 공정거래위원회 표준 약관에 근거하여 <strong>가장 투명하고 공정한 계약 변경 및 취소 정책</strong>을 운영하고 있습니다. 예식일 기준 150일 전 취소 시 계약금 100% 전액 환불 혜택을 제공하며, 천재지변이나 부득이한 연기 필요 시 전문 예약 매니저와의 1:1 전담 컨설팅을 통해 합리적인 조정을 도와드려 신랑신부님의 불이익을 원천 차단하고 있습니다.",
      keywords: ["계약취소", "환불", "취소규정", "계약금", "연기", "취소", "약관", "규정", "ㄱㅇㅊㅅ", "ㅎㅂ", "ㅊㅅ", "계약취소규정", "환불규정", "계약금환불", "예약취소", "예약환불"]
    },
    {
      id: "c7",
      category: "기타/상담",
      question: "신랑신부 및 혼주 전용 개인 락커룸은 어디에 있고 어떻게 사용하나요?",
      answer: "<strong>신랑신부 전용락카룸과 양가부모님 개인락카룸은 건물 6층 메이크업실 맞은편 쪽</strong>에 편리하게 위치하고 있습니다. 예식 당일 혼잡함 없이 소중한 귀중품을 안전하게 보관하실 수 있도록 비밀번호 설정식 최신 개인 락커로 안전하게 운영되며, 메이크업실 바로 맞은편에 배치되어 환복 및 소지품 이동 동선상 번잡함이 전혀 없이 완벽히 케어 받으실 수 있습니다.",
      keywords: ["개인락카사용방법", "개인락카", "락카", "락커", "락커룸", "물품보관", "6층", "메이크업실", "보관함", "사물함", "락카 사용방법", "ㄹㅋㄹ", "ㄱㅇㄹㅋ", "개인락카룸", "물품보관소", "락카사용방법", "혼주락커룸", "신랑신부락커룸"]
    }
  ]
};

// 2. Global State Variables
let currentMode = "guest"; // 'guest' or 'couple'
let currentCategory = "전체";
let searchQuery = "";

// 3. UI Elements Mapping
const elements = {
  btnGuest: document.getElementById("btn-guest"),
  btnCouple: document.getElementById("btn-couple"),
  faqSearch: document.getElementById("faq-search"),
  clearSearch: document.getElementById("clear-search"),
  searchChips: document.getElementById("search-chips"),
  categoryTabs: document.getElementById("category-tabs"),
  faqList: document.getElementById("faq-list"),
  noResults: document.getElementById("no-results"),
  conciergeMenu: document.getElementById("concierge-menu"),
  conciergeTrigger: document.getElementById("concierge-trigger"),
  rsvpModal: document.getElementById("rsvp-modal"),
  rsvpForm: document.getElementById("rsvp-form"),
  toastContainer: document.getElementById("toast-container"),
  aiAssistantContainer: document.getElementById("ai-assistant-container")
};

// 4. Korean Chosung Extracting Algorithm (Pure JS)
function getChosung(str) {
  const cho = ["ㄱ","ㄲ","ㄴ","ㄷ","ㄸ","ㄹ","ㅁ","ㅂ","ㅃ","ㅅ","ㅆ","ㅇ","ㅈ","ㅉ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ"];
  let result = "";
  for (let i = 0; i < str.length; i++) {
    let code = str.charCodeAt(i) - 44032;
    if (code > -1 && code < 11172) {
      result += cho[Math.floor(code / 588)];
    } else {
      result += str.charAt(i);
    }
  }
  return result.toLowerCase();
}

// 5. Intelligent Synonym Mapping Dictionary
const synonymMap = {
  "밥": ["식사", "뷔페", "피로연장", "연회장", "음식", "메뉴"],
  "식구": ["하객", "혼주"],
  "지하철역": ["지하철", "명학역", "명학"],
  "차": ["주차", "주차장", "주차요금", "무료주차", "자차", "주차비", "주차비용"],
  "주차": ["주차장", "주차요금", "무료주차", "자차", "주차비", "주차비용", "주차자리", "주차공간"],
  "비용": ["요금", "결제", "금액", "식대", "대관료", "가격", "견적", "할인", "주차비", "주차요금", "주차비용"],
  "요금": ["비용", "결제", "금액", "식대", "대관료", "가격", "견적", "할인", "주차비", "주차요금", "주차비용"],
  "금액": ["비용", "요금", "결제", "가격", "견적", "식대", "대관료"],
  "결제": ["비용", "요금", "금액", "가격", "견적"],
  "홀": ["벨라홀", "메리엘홀", "단독건물", "웨딩홀"],
  "돈": ["ATM", "출금", "현금", "축의금"]
};

// Expand search query with synonyms
function expandKeywordsWithSynonyms(query) {
  let expanded = [query];
  for (const [key, values] of Object.entries(synonymMap)) {
    if (query.includes(key) || key.includes(query)) {
      expanded.push(...values);
    }
  }
  return expanded;
}

// 6. Dynamic Recommendation Chips Generation
const chipSuggestions = {
  guest: ["#명학역 1번출구", "#무료주차 2시간", "#1000대 초대형주차", "#연회장 위치", "#뷔페 이용시간", "#ATM기 위치"],
  couple: ["#안양 단독베뉴", "#벨라홀 vs 메리엘홀", "#70분 여유로운 예식", "#대관료 및 식대", "#동선 안내", "#개인락카사용방법"]
};

function renderSearchChips() {
  elements.searchChips.innerHTML = "";
  const chips = chipSuggestions[currentMode];
  chips.forEach(chipText => {
    const button = document.createElement("button");
    button.className = "chip";
    button.textContent = chipText;
    button.onclick = () => {
      currentCategory = "전체";
      renderCategoryTabs();
      elements.faqSearch.value = chipText.replace("#", "");
      handleSearch();
      elements.faqSearch.focus();
      triggerAiAssistant(); // Trigger AI analysis instantly upon click
    };
    elements.searchChips.appendChild(button);
  });
}

// 7. Category Navigation Rendering
function renderCategoryTabs() {
  const currentData = faqData[currentMode];
  const categories = ["전체", ...new Set(currentData.map(item => item.category))];
  
  elements.categoryTabs.innerHTML = "";
  categories.forEach(cat => {
    const button = document.createElement("button");
    button.className = `category-tab ${currentCategory === cat ? 'active' : ''}`;
    button.textContent = cat;
    button.onclick = () => {
      currentCategory = cat;
      renderCategoryTabs(); // Re-render to update active styling
      filterAndRenderFaqs();
    };
    elements.categoryTabs.appendChild(button);
  });
}

// 8. Core Filter and Render FAQs Algorithm
function filterAndRenderFaqs() {
  const currentData = faqData[currentMode];
  const searchText = searchQuery.trim().toLowerCase();
  const searchChosung = getChosung(searchText);
  
  // 1) 한국어 형태소 복합 합성어 분해 엔진 (Compound Word Splitter for List Filter)
  const coreKeywords = [
    "주차", "비용", "요금", "뷔페", "식사", "시간", "위치", "웨딩홀", 
    "피로연", "연회장", "락카", "락커", "봉투", "축의금", "atm", 
    "지하철", "명학역", "대관료", "식대", "가격", "결제", "금액", "환불",
    "주차비", "주차장"
  ];
  
  let searchWords = searchText.split(/\s+/).filter(w => w.length > 0);
  
  // 띄어쓰기 없이 붙여 쓴 합성어 분해 스캔
  coreKeywords.forEach(ckw => {
    if (searchText.includes(ckw) && !searchWords.includes(ckw)) {
      searchWords.push(ckw);
    }
  });

  // Stop word filter
  const stopWords = ["은", "는", "이", "가", "을", "를", "에", "에서", "의", "로", "으로", "어떻게", "있나요", "어디", "요"];
  const refinedWords = searchWords.filter(w => !stopWords.includes(w));

  // Expand keywords with synonyms
  let expandedQueries = [];
  refinedWords.forEach(word => {
    expandedQueries.push(word);
    for (const [key, values] of Object.entries(synonymMap)) {
      if (word.includes(key) || key.includes(word)) {
        expandedQueries.push(...values);
      }
    }
  });
  expandedQueries = [...new Set(expandedQueries)];

  const filtered = currentData.filter(item => {
    // Category match
    const categoryMatch = currentCategory === "전체" || item.category === currentCategory;
    if (!categoryMatch) return false;

    // Search query match
    if (!searchText) return true;

    // Check directly in Q & A & Keywords (Chosung & String Match)
    const qText = item.question.toLowerCase();
    const qChosung = getChosung(qText);
    const aText = item.answer.toLowerCase();
    
    // 1) Match direct Chosung (ㅈㅊ -> 주차)
    if (searchChosung && qChosung.includes(searchChosung)) return true;

    // 2) Match exact string
    if (qText.includes(searchText) || aText.includes(searchText)) return true;

    // 3) Match keywords or synonyms
    const keywordMatch = item.keywords.some(kw => {
      const kwLower = kw.toLowerCase();
      const kwChosung = getChosung(kwLower);
      
      // Match keyword string or chosung
      if (kwLower.includes(searchText) || (searchChosung && kwChosung.includes(searchChosung))) return true;
      
      // Match expanded synonyms
      return expandedQueries.some(eq => kwLower.includes(eq.toLowerCase()));
    });

    return keywordMatch;
  });

  // Render HTML structure
  elements.faqList.innerHTML = "";
  
  if (filtered.length === 0) {
    elements.noResults.style.display = "block";
    elements.faqList.style.display = "none";
  } else {
    elements.noResults.style.display = "none";
    elements.faqList.style.display = "flex";
 
    filtered.forEach((item, index) => {
      const faqItemDiv = document.createElement("div");
      faqItemDiv.className = "faq-item";
      faqItemDiv.id = `faq-item-${item.id}`;

      // Highlight matching keyword
      let highlightedQuestion = item.question;
      if (searchText) {
        // Simple search highlighting
        const escSearch = searchText.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
        const reg = new RegExp(`(${escSearch})`, 'gi');
        highlightedQuestion = item.question.replace(reg, `<span class="highlight-text">$1</span>`);
      }

      faqItemDiv.innerHTML = `
        <button class="faq-question-btn" onclick="toggleAccordion('${item.id}')">
          <div class="faq-q-text">
            <span class="q-badge">Q.</span>
            <span class="faq-q-content">${highlightedQuestion}</span>
          </div>
          <div class="faq-icon-wrapper">
            <i class="fa-solid fa-chevron-down"></i>
          </div>
        </button>
        <div class="faq-answer-container">
          <div class="faq-answer">
            <div class="faq-answer-inner">
              ${item.answer}
            </div>
          </div>
        </div>
      `;
      elements.faqList.appendChild(faqItemDiv);
    });
  }
}

// 9. Accordion Control Logic
window.toggleAccordion = function(id) {
  const clickedItem = document.getElementById(`faq-item-${id}`);
  const allItems = document.querySelectorAll(".faq-item");
  
  allItems.forEach(item => {
    if (item.id === `faq-item-${id}`) {
      item.classList.toggle("open");
    } else {
      item.classList.remove("open"); // Close others (Premium focus UX)
    }
  });
};

// 10. Mode Switch Logic (Guests vs Couples)
window.switchMode = function(mode) {
  if (currentMode === mode) return;

  currentMode = mode;
  currentCategory = "전체";
  
  // Animation transitions
  elements.faqList.style.opacity = 0;
  setTimeout(() => {
    if (mode === "guest") {
      elements.btnGuest.classList.add("active");
      elements.btnCouple.classList.remove("active");
    } else {
      elements.btnGuest.classList.remove("active");
      elements.btnCouple.classList.add("active");
    }

    renderSearchChips();
    renderCategoryTabs();
    filterAndRenderFaqs();
    elements.faqList.style.opacity = 1;
  }, 150);
};

// 11. Live Search Logic
window.handleSearch = function() {
  searchQuery = elements.faqSearch.value;
  if (searchQuery.trim().length > 0) {
    elements.clearSearch.style.display = "block";
    // Auto open drawer when typing
    const drawer = document.getElementById("faq-drawer-content");
    const btn = document.getElementById("toggle-faq-list-btn");
    if (drawer.style.display === "none") {
      drawer.style.display = "block";
      btn.classList.add("active");
      drawer.style.opacity = "1";
      drawer.style.maxHeight = "3000px";
    }
  } else {
    elements.clearSearch.style.display = "none";
  }
  filterAndRenderFaqs();
};

window.clearSearch = function() {
  elements.faqSearch.value = "";
  searchQuery = "";
  elements.clearSearch.style.display = "none";
  filterAndRenderFaqs();
  elements.faqSearch.focus();
};

// 12. Digital Concierge Floating Menu Control
window.toggleConciergeMenu = function() {
  const container = document.querySelector(".floating-concierge");
  container.classList.toggle("active");
  
  // Icon rotation visual feedback (safe fallback since icon is removed)
  const icon = elements.conciergeTrigger.querySelector(".trigger-icon-ai");
  const aiIcon = icon || elements.conciergeTrigger.querySelector(".trigger-icon-ai");
  if (aiIcon) {
    if (container.classList.contains("active")) {
      aiIcon.style.transform = "rotate(360deg)";
      aiIcon.className = "fa-solid fa-xmark trigger-icon-ai";
    } else {
      aiIcon.style.transform = "rotate(0deg)";
      aiIcon.className = "fa-solid fa-wand-magic-sparkles trigger-icon-ai";
    }
  }
};

// Premium Toast Notification Function
window.showToast = function(message, type = "info") {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <i class="${type === 'success' ? 'fa-solid fa-circle-check' : 'fa-solid fa-info-circle'}"></i>
    <span>${message}</span>
  `;
  
  elements.toastContainer.appendChild(toast);
  
  // Play enter animation
  setTimeout(() => toast.classList.add("active"), 10);
  
  // Remove toast after 3 seconds
  setTimeout(() => {
    toast.classList.remove("active");
    setTimeout(() => toast.remove(), 400);
  }, 3000);
};

// Copy FAQ Link Action
window.shareFaqLink = function() {
  const dummy = document.createElement("input");
  const text = window.location.href;
  
  document.body.appendChild(dummy);
  dummy.value = text;
  dummy.select();
  document.execCommand("copy");
  document.body.removeChild(dummy);
  
  showToast("프리미엄 컨시어지 링크가 클리보드에 복사되었습니다.", "success");
  toggleConciergeMenu();
};

// Pre-configure Naver Map Directional Target (Fixed Typo to '그룹')
function setupNaverMapLink() {
  // Destination: Wedding Group Withus Anyang search on Naver Map
  const link = "https://map.naver.com/p/directions/3zfRhT,2AEs06,%EB%AA%85%ED%95%99%EC%97%AD(%EC%84%B1%EA%B2%B0%EB%8C%80%ED%95%99%EA%B5%90)1%EB%B2%88%EC%B6%9C%EA%B5%AC,21404926,PLACE_POI/3zfORk,2AEpzT,%EC%9B%A8%EB%94%A9%EA%B7%B8%EB%A3%B9%EC%9C%84%EB%8D%94%EC%8A%A4%20%EC%95%88%EC%96%91,34585318,PLACE_POI/-/walk?c=17.00,0,0,0,dh";
  document.getElementById("naver-map-btn").href = link;
}

// 12. PC & Mobile Responsive Phone Call Action (Premium VIP UX)
window.handlePhoneAction = function(e) {
  // Check if mobile (device width <= 768px or dynamic touch pointer support)
  const isMobile = window.innerWidth <= 768 || window.matchMedia("(pointer: coarse)").matches;
  
  if (!isMobile) {
    // If PC/Desktop: prevent default dial action and show luxury alert card
    e.preventDefault();
    
    showToast("📞 위더스 안양 고객상담실: 031-468-6600", "info");
    
    setTimeout(() => {
      alert(`[웨딩그룹 위더스 안양 - 고객상담실 안내]\n\n대표번호: 031-468-6600\n운영시간: 화~일 09:30 ~ 19:00 (매주 월요일 전사 휴무로 상담 불가)\n\n※ 모바일 기기(스마트폰)에서 접속 시 터치 한 번으로 바로 상담실 전화 연결이 가능합니다.`);
    }, 100);
  }
  // If Mobile: natural default link routing will trigger phone call prompt
};

// 13. RSVP Consulting Modal Control
window.openRsvpModal = function() {
  elements.rsvpModal.classList.add("active");
  toggleConciergeMenu();
  document.body.style.overflow = "hidden"; // Prevent background scroll
};

window.closeRsvpModal = function() {
  elements.rsvpModal.classList.remove("active");
  document.body.style.overflow = "auto";
};

window.closeRsvpModalOnOverlay = function(e) {
  if (e.target === elements.rsvpModal) {
    closeRsvpModal();
  }
};

window.submitRsvpForm = function(e) {
  e.preventDefault();
  
  const name = document.getElementById("rsvp-name").value;
  const phone = document.getElementById("rsvp-phone").value;
  const date = document.getElementById("rsvp-date").value;
  const hall = document.getElementById("rsvp-hall").selectedOptions[0].text;
  
  const submitBtn = elements.rsvpForm.querySelector(".rsvp-submit-btn");
  const originalHtml = submitBtn.innerHTML;
  
  // Luxury Spinner/Progress Feedback
  submitBtn.disabled = true;
  submitBtn.innerHTML = `
    <i class="fa-solid fa-circle-notch fa-spin"></i>
    <span>신청서를 전송하는 중...</span>
  `;
  
  setTimeout(() => {
    // Show success dialog
    submitBtn.innerHTML = originalHtml;
    submitBtn.disabled = false;
    closeRsvpModal();
    
    // Clear Form
    elements.rsvpForm.reset();
    
    // Trigger Success Premium Toast
    showToast(`${name} 고객님의 고품격 맞춤 상담 예약이 성공적으로 접수되었습니다.`, "success");
    
    // Secondary information dialog
    setTimeout(() => {
      alert(`[웨딩그룹 위더스 안양 - 상담 신청 확인]\n\n신청자: ${name}님\n연락처: ${phone}\n희망 예식: ${date ? date : '미정'} (${hall})\n\n최고의 예식 전문가가 24시간 이내에 직접 전화를 통해 친절히 프리미엄 견적 안내 및 스케줄 확정을 도와드리겠습니다. 감사합니다.`);
    }, 400);
  }, 1500);
};

// 14. FAQ Drawer Toggle Logic
window.toggleFaqList = function() {
  const drawer = document.getElementById("faq-drawer-content");
  const btn = document.getElementById("toggle-faq-list-btn");
  const arrow = btn.querySelector(".toggle-arrow");
  
  if (drawer.style.display === "none") {
    drawer.style.display = "block";
    btn.classList.add("active");
    drawer.style.opacity = "0";
    drawer.style.maxHeight = "0px";
    setTimeout(() => {
      drawer.style.transition = "all 0.5s ease-in-out";
      drawer.style.opacity = "1";
      drawer.style.maxHeight = "3000px";
    }, 10);
  } else {
    drawer.style.opacity = "0";
    drawer.style.maxHeight = "0px";
    setTimeout(() => {
      drawer.style.display = "none";
      btn.classList.remove("active");
    }, 500);
  }
};

// 15. Initialization Engine
function init() {
  renderSearchChips();
  renderCategoryTabs();
  filterAndRenderFaqs();
  setupNaverMapLink();
  
  // Bind search input enter key for AI analysis
  elements.faqSearch.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      triggerAiAssistant();
    }
  });
  
  // Smoothly fade in body
  document.body.style.opacity = 0;
  document.body.style.transition = "opacity 0.6s ease-in-out";
  setTimeout(() => {
    document.body.style.opacity = 1;
  }, 50);
}

// 16. Premium AI Digital Concierge Core Engine
let aiTypingTimeout = null;

window.triggerAiAssistant = function() {
  const query = elements.faqSearch.value.trim();
  
  if (!query) {
    showToast("💡 질문을 입력창에 작성하신 후 AI 분석을 진행해 주세요.", "info");
    elements.faqSearch.focus();
    return;
  }
  
  // Clear existing typing process
  if (aiTypingTimeout) {
    clearTimeout(aiTypingTimeout);
  }
  
  const container = elements.aiAssistantContainer;
  container.style.display = "block";
  
  // Render loading skeleton
  container.innerHTML = `
    <div class="ai-response-card">
      <div class="ai-header">
        <div class="ai-avatar">
          <i class="fa-solid fa-wand-magic-sparkles animate-sparkle"></i>
        </div>
        <div class="ai-title-group">
          <h4>위더스 안양 AI 컨시어지</h4>
          <span>Analyzing intent...</span>
        </div>
      </div>
      <div class="ai-body">
        <div class="ai-typing-loader">
          <i class="fa-solid fa-circle-notch fa-spin"></i>
          <span>하객/신랑신부님의 질문 의도를 분석 중입니다</span>
          <div class="typing-bubbles">
            <span class="typing-bubble"></span>
            <span class="typing-bubble"></span>
            <span class="typing-bubble"></span>
          </div>
        </div>
      </div>
    </div>
  `;
  
  // Add smooth visual scroll focus
  container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  
  // Delay 900ms to mimic high-performance real-time neural computation
  setTimeout(() => {
    const aiResult = askWithusAI(query);
    renderAiResponse(aiResult);
  }, 900);
};

// Pure Local Semantic Similarity & Weight Matcher (Hybrid NLU Synthesis)
function askWithusAI(query) {
  const cleanQuery = query.toLowerCase()
    .replace(/[?!\.\,]/g, "")
    .trim();
    
  // NLU 융합 처리 A) 복합 도착 시간 질문 (예: "몇시간 도착?", "도착 시간", "예식전 도착")
  if (cleanQuery.includes("도착") || cleanQuery.includes("몇시간") || (cleanQuery.includes("예식") && cleanQuery.includes("시간"))) {
    return {
      success: true,
      split: true,
      content: {
        guest: `✉️ <strong>하객 방문 가이드</strong><br>하객분들께서는 예식 시작 시간 기준 <strong>30분 ~ 1시간 전</strong>에 도착하시는 것을 가장 권장합니다.<br><br>위더스 안양은 70분 간격의 여유로운 식 간격을 제공하므로 조금 일찍 도착하셔서 1층 로비의 LED 전광판을 통해 배정된 피로연장(8F 또는 6F)을 확인하시면 동선 이동이 한결 수월합니다. 자차로 오신 하객분들께서는 <strong>2시간 무료 주차</strong> 혜택을 이용하실 수 있습니다.`,
        couple: `🤵 <strong>신랑신부 및 대기 혼주 가이드</strong><br>예비 신랑신부님과 양가 혼주분들께서는 사전 동선 조율 및 본식 예행연습을 위해 <strong>최소 예식 개시 3시간 전</strong>까지 건물 6층 메이크업실/락카룸으로 도착해 주시기 바랍니다.<br><br>도착 즉시 전담 컨시어지의 안내에 따라 비밀번호 설정식 개인 락커룸에 귀중품을 보관하시고, 피팅 및 양가 메이크업이 시간대별로 차질 없이 진행되도록 밀착 에스코트해 드리겠습니다.`
      }
    };
  }

  // NLU 융합 처리 B) 위치/오시는길 통합 길찾기 연동 (예: "위치", "오시는길", "네비", "주소")
  if (cleanQuery.includes("위치") || cleanQuery.includes("오시는길") || cleanQuery.includes("길찾기") || cleanQuery.includes("주소") || cleanQuery.includes("네비")) {
    const naverWalk = "https://map.naver.com/p/directions/3zfRhT,2AEs06,%EB%AA%85%ED%95%99%EC%97%AD(%EC%84%B1%EA%B2%B0%EB%8C%80%ED%95%99%EA%B5%90)1%EB%B2%88%EC%B6%9C%EA%B5%AC,21404926,PLACE_POI/3zfORk,2AEpzT,%EC%9B%A8%EB%94%A9%EA%B7%B8%EB%A3%B9%EC%9C%84%EB%8D%94%EC%8A%A4%20%EC%95%88%EC%96%91,34585318,PLACE_POI/-/walk?c=17.00,0,0,0,dh";
    const naverPlace = "https://map.naver.com/p/entry/place/34585318?c=15.00,0,0,0,dh";
    const kakaoMap = "https://map.kakao.com/?map_type=TYPE_MAP&q=%EC%9B%A8%EB%94%A9%EA%B7%B8%EB%A3%B9%EC%9C%84%EB%8D%94%EC%8A%A4+%EC%95%88%EC%96%91&urlLevel=3";
    
    return {
      success: true,
      multi: false,
      faqId: "g1", // 스크롤 타겟으로 지하철 Q 설정
      question: "위치 및 오시는 길",
      content: `📍 <strong>위더스 안양점 공식 주소</strong><br>경기도 안양시 만안구 안양로 104 (명학역 1번 출구 도보 2~5분)<br><br>💡 <strong>교통수단별 공식 길찾기 서비스 연동</strong><br>이용하시는 지도 서비스의 버튼을 클릭하시면 위더스 안양점이 자동 검색된 화면으로 이동합니다.<br><br>
      <a href="${naverWalk}" target="_blank" class="inline-naver-map-btn" style="margin-top: 8px;"><i class="fa-solid fa-map-location-dot"></i> 네이버 도보 길찾기 (명학역 출구 연동)</a>
      <a href="${naverPlace}" target="_blank" class="inline-naver-map-btn" style="margin-top: 8px; background: linear-gradient(135deg, rgba(46, 204, 113, 0.15) 0%, rgba(90, 26, 34, 0.05) 100%);"><i class="fa-solid fa-store"></i> 네이버 플레이스 (위더스 안양 상세정보)</a>
      <a href="${kakaoMap}" target="_blank" class="inline-naver-map-btn" style="margin-top: 8px; background: linear-gradient(135deg, rgba(254, 229, 0, 0.15) 0%, rgba(90, 26, 34, 0.05) 100%);"><i class="fa-solid fa-map"></i> 카카오맵 길찾기</a>`
    };
  }
    
  // 1) 한국어 형태소 복합 합성어 분해 엔진 (Compound Word Splitter)
  const coreKeywords = [
    "주차", "비용", "요금", "뷔페", "식사", "시간", "위치", "웨딩홀", 
    "피로연", "연회장", "락카", "락커", "봉투", "축의금", "atm", 
    "지하철", "명학역", "대관료", "식대", "가격", "결제", "금액", "환불",
    "주차비", "주차장"
  ];
  
  let searchWords = cleanQuery.split(/\s+/).filter(w => w.length > 0);
  
  // 띄어쓰기 없이 붙여 쓴 합성어 내의 핵심 명사를 분리 스캔하여 검색 단어 배열에 추가 주입
  coreKeywords.forEach(ckw => {
    if (cleanQuery.includes(ckw) && !searchWords.includes(ckw)) {
      searchWords.push(ckw);
    }
  });

  const chosungQuery = getChosung(cleanQuery);
  
  const currentFaqs = faqData[currentMode];
  const faqWithScores = [];
  
  // Stop word filter (Korean particles)
  const stopWords = ["은", "는", "이", "가", "을", "를", "에", "에서", "의", "로", "으로", "어떻게", "있나요", "어디", "요"];
  const refinedWords = searchWords.filter(w => !stopWords.includes(w));

  // NLU 동의어 확장 (Intelligent Synonym Extension in NLU Core)
  let expandedWords = [];
  refinedWords.forEach(word => {
    expandedWords.push({ word, isOriginal: true });
    // 동의어 사전 매칭 매치 시 동의어도 주입
    for (const [key, values] of Object.entries(synonymMap)) {
      if (word.includes(key) || key.includes(word)) {
        values.forEach(val => {
          if (!expandedWords.some(item => item.word === val)) {
            expandedWords.push({ word: val, isOriginal: false });
          }
        });
      }
    }
  });

  currentFaqs.forEach(faq => {
    let score = 0;
    const qText = faq.question.toLowerCase();
    const qChosung = getChosung(qText);
    const aText = faq.answer.toLowerCase().replace(/<\/?[^>]+(>|$)/g, ""); // Strip HTML
    
    // 1) Direct full query matching
    if (cleanQuery.length > 1 && qText.includes(cleanQuery)) {
      score += 55; // 45 -> 55 가중치 상향
    }
    
    // 2) Chosung query matching
    if (chosungQuery.length > 1 && qChosung.includes(chosungQuery)) {
      score += 30; // 25 -> 30
    }
    
    // 3) Expanded Word weighted scoring
    expandedWords.forEach(({ word, isOriginal }) => {
      const weightMultiplier = isOriginal ? 1.0 : 0.6; // 원본 입력어에 더 높은 가중치

      // Question Match (15 pts)
      if (qText.includes(word)) score += 20 * weightMultiplier;
      
      // Keywords Match (Keyword vectors)
      faq.keywords.forEach(kw => {
        const kwLower = kw.toLowerCase();
        if (kwLower === word) {
          score += 30 * weightMultiplier; // Exact Match
        } else if (kwLower.includes(word) || word.includes(kwLower)) {
          score += 15 * weightMultiplier;
        }
      });
      
      // Answer Match (5 pts)
      if (aText.includes(word)) score += 8 * weightMultiplier;
    });
    
    if (score >= 12) { // 12점 이상 유효 후보군 등록
      faqWithScores.push({ faq, score });
    }
  });
  
  // Sort by score descending
  faqWithScores.sort((a, b) => b.score - a.score);
  
  // 1) 여러 개의 의도가 매칭된 경우 (하이브리드 복합 답변 융합 - 2개 이상)
  if (faqWithScores.length >= 2) {
    let summary = "";
    
    if (currentMode === "guest") {
      summary = `하객님! 문의하신 복합적인 의도(위치 및 예식 정보 등)를 파악하여 **위더스 안양의 복합 종합 안내**를 AI 컨시어지가 한 번에 풀어서 요약해 드립니다.<br><br>`;
    } else {
      summary = `신랑신부님! 문의하신 복합적인 위치 및 예약 정보를 파악하여 **위더스 안양의 맞춤형 종합 안내**를 AI 컨시어지가 한 번에 풀어서 요약해 드립니다.<br><br>`;
    }
    
    // 최대 3개 항목까지 융합하여 요약 단락 작성
    faqWithScores.slice(0, 3).forEach((item, index) => {
      const faq = item.faq;
      const cleanAnswer = faq.answer; // Keep anchors active
      
      summary += `📍 <strong>${faq.question}</strong><br>👉 ${cleanAnswer}<br><br>`;
    });
    
    // 공통 마감 문구 보장
    summary += `<br>📞 그 밖의 문의사항은 <strong>예약 상담실(031-468-6600)</strong>로 연락 주시면 정성을 다해 상세히 안내해 드리겠습니다.`;
    
    return {
      success: true,
      multi: true,
      matches: faqWithScores.slice(0, 3).map(item => ({ id: item.faq.id, question: item.faq.question })),
      content: summary
    };
  } 
  // 2) 단일 의도만 강력하게 매칭된 경우 (1개 매칭)
  else if (faqWithScores.length === 1) {
    const bestMatch = faqWithScores[0].faq;
    let summary = "";
    const cleanAnswer = bestMatch.answer; // Keep anchors active
    
    if (currentMode === "guest") {
      summary = `하객님, 문의하신 <strong>[${bestMatch.question}]</strong>에 대해 위더스 AI가 핵심을 정중히 요약해 드립니다.<br><br>💡 ${cleanAnswer}`;
    } else {
      summary = `예비 신랑신부님, 준비 중이신 <strong>[${bestMatch.question}]</strong>에 관한 위더스 안양점의 공식 안내 요약입니다.<br><br>💎 ${cleanAnswer}`;
    }
    
    // 공통 마감 문구 보장
    summary += `<br><br>📞 그 밖의 문의사항은 <strong>예약 상담실(031-468-6600)</strong>로 연락 바랍니다.`;
    
    return {
      success: true,
      multi: false,
      faqId: bestMatch.id,
      question: bestMatch.question,
      content: summary
    };
  } 
  // 3) 매칭 결과가 전혀 없는 경우 (폴백)
  else {
    const fallbackMsg = `죄송합니다. 저는 <strong>위더스 안양점 안내 전담 AI 비서</strong>로서 입력하신 내용에 대한 정확한 답변을 찾지 못했습니다.<br><br>저는 위더스 안양의 <strong>주차 요금/시간, 명학역 오시는 길, 연회 뷔페 이용시간, 축의금 ATM 시설 위치, 신랑신부 및 양가혼주 전용 개인 락커룸 사용 방법, 시그니처 6층/9층 웨딩홀 정보</strong>에 한해 복합적인 답변을 드릴 수 있습니다. 연관 핵심어를 다시 입력해 보시는 것은 어떨까요?<br><br>📞 그 밖의 문의사항은 <strong>예약 상담실(031-468-6600)</strong>로 연락 주시면 정성을 다해 상세히 안내해 드리겠습니다.`;
    
    return {
      success: false,
      content: fallbackMsg
    };
  }
}

// Typing Response Renderer with Glassmorphism Wrapper
function renderAiResponse(result) {
  const container = elements.aiAssistantContainer;
  
  let buttonsHtml = "";
  if (result.success) {
    if (result.multi) {
      // 다중 매칭 단추 가로 배열 생성
      result.matches.forEach(match => {
        const shortQ = match.question.replace(/\?$/, "").replace("있나요", "").replace("궁금합니다", "").trim();
        buttonsHtml += `
          <button class="ai-detail-btn" onclick="focusAndOpenFaq('${match.id}')">
            <i class="fa-solid fa-magnifying-glass-plus"></i>
            <span>[🔎 ${shortQ} 원문확인]</span>
          </button>
        `;
      });
    } else {
      // 단일 매칭 단추 생성
      buttonsHtml = `
        <button class="ai-detail-btn" onclick="focusAndOpenFaq('${result.faqId}')">
          <i class="fa-solid fa-magnifying-glass-plus"></i>
          <span>[🔎 관련 FAQ 상세 원문 확인하기]</span>
        </button>
      `;
      
      // c2 (벨라홀 vs 메리엘홀 비교) 문항 매칭 시 홈페이지 공식 상세 갤러리 링크 박스 가로 추가 연동
      if (result.faqId === "c2") {
        buttonsHtml += `
          <a href="https://www.withusay.co.kr/wedding/bella/" target="_blank" class="ai-detail-btn" style="background: rgba(184, 154, 95, 0.08); border-color: rgba(184, 154, 95, 0.35);">
            <i class="fa-solid fa-leaf" style="color: #2E5A27;"></i>
            <span>[🏰 6F 벨라홀 공식 홈페이지 가기]</span>
          </a>
          <a href="https://www.withusay.co.kr/wedding/meriel/" target="_blank" class="ai-detail-btn" style="background: rgba(90, 26, 34, 0.08); border-color: rgba(90, 26, 34, 0.35);">
            <i class="fa-solid fa-crown" style="color: var(--color-gold-royal);"></i>
            <span>[🏰 9F 메리엘홀 공식 홈페이지 가기]</span>
          </a>
        `;
      }
    }
  } else {
    // 폴백 단추 생성
    buttonsHtml = `
      <a href="https://www.withusay.co.kr/reservation/wedding/" target="_blank" class="ai-detail-btn">
        <i class="fa-solid fa-calendar-check"></i>
        <span>[📅 공식 상담실 예약 신청하기]</span>
      </a>
    `;
  }
  
  if (result.split) {
    const tabsHtml = `
      <div class="ai-split-container">
        <div class="ai-split-tabs">
          <button class="ai-tab-btn active" onclick="switchAiTab('couple')">🤵 신랑신부 가이드</button>
          <button class="ai-tab-btn" onclick="switchAiTab('guest')">✉️ 하객 방문 가이드</button>
        </div>
        <div class="ai-tab-content-wrapper">
          <div id="ai-panel-couple" class="ai-tab-panel active"></div>
          <div id="ai-panel-guest" class="ai-tab-panel"></div>
        </div>
      </div>
    `;
    container.innerHTML = `
      <div class="ai-response-card">
        <div class="ai-header">
          <div class="ai-avatar">
            <i class="fa-solid fa-wand-magic-sparkles"></i>
          </div>
          <div class="ai-title-group">
            <h4>위더스 안양 AI 컨시어지</h4>
            <span>Real-time Split Response</span>
          </div>
        </div>
        <div class="ai-body">
          ${tabsHtml}
        </div>
        <div class="ai-action-area" id="ai-typing-action" style="opacity: 0; transition: opacity 0.5s ease-in-out;">
          ${buttonsHtml}
        </div>
      </div>
    `;
    
    const panelCouple = document.getElementById("ai-panel-couple");
    const panelGuest = document.getElementById("ai-panel-guest");
    const actionElement = document.getElementById("ai-typing-action");
    
    // Type couple panel first, then type guest panel silently
    typeHtmlContent(panelCouple, result.content.couple, () => {
      typeHtmlContent(panelGuest, result.content.guest, () => {
        actionElement.style.opacity = "1";
      });
    });
    
    window.switchAiTab = function(tabName) {
      const btnCouple = document.querySelector(".ai-split-tabs .ai-tab-btn:nth-child(1)");
      const btnGuest = document.querySelector(".ai-split-tabs .ai-tab-btn:nth-child(2)");
      const panelC = document.getElementById("ai-panel-couple");
      const panelG = document.getElementById("ai-panel-guest");
      
      if (tabName === 'couple') {
        btnCouple.classList.add("active");
        btnGuest.classList.remove("active");
        panelC.classList.add("active");
        panelG.classList.remove("active");
      } else {
        btnCouple.classList.remove("active");
        btnGuest.classList.add("active");
        panelC.classList.remove("active");
        panelG.classList.add("active");
      }
    };
  } else {
    container.innerHTML = `
      <div class="ai-response-card">
        <div class="ai-header">
          <div class="ai-avatar">
            <i class="fa-solid fa-wand-magic-sparkles"></i>
          </div>
          <div class="ai-title-group">
            <h4>위더스 안양 AI 컨시어지</h4>
            <span>Real-time Intelligent Response</span>
          </div>
        </div>
        <div class="ai-body" id="ai-typing-body"></div>
        <div class="ai-action-area" id="ai-typing-action" style="opacity: 0; transition: opacity 0.5s ease-in-out;">
          ${buttonsHtml}
        </div>
      </div>
    `;
    
    const targetElement = document.getElementById("ai-typing-body");
    const actionElement = document.getElementById("ai-typing-action");
    
    typeHtmlContent(targetElement, result.content, () => {
      actionElement.style.opacity = "1";
    });
  }
}

// Sophisticated HTML Tag-safe Typing Effect Engine
function typeHtmlContent(element, fullHtml, callback) {
  let currentIdx = 0;
  let parsedContent = [];
  
  // Parse HTML tags (including full <a> blocks to prevent typing breakage) and simple text tokens
  const regex = /(<a\b[^>]*>.*?<\/a>|<[^>]+>|[^<]+)/g;
  let match;
  while ((match = regex.exec(fullHtml)) !== null) {
    const token = match[0];
    if (token.startsWith("<")) {
      parsedContent.push({ type: "tag", content: token });
    } else {
      // Split text token into single characters
      for (let char of token) {
        parsedContent.push({ type: "char", content: char });
      }
    }
  }
  
  function typeNext() {
    if (currentIdx < parsedContent.length) {
      const currentToken = parsedContent[currentIdx];
      
      if (currentToken.type === "tag") {
        element.innerHTML += currentToken.content;
        currentIdx++;
        typeNext(); // Tags are printed instantly to avoid layout breakage
      } else {
        element.innerHTML += currentToken.content;
        currentIdx++;
        // Char typing delay (12ms interval for sleek typing speed)
        aiTypingTimeout = setTimeout(typeNext, 12);
      }
    } else {
      if (callback) callback();
    }
  }
  
  typeNext();
}

// Seamless Focus and Accordion Trigger Link
window.focusAndOpenFaq = function(faqId) {
  // 1) Find where target FAQ belongs
  let targetFaq = faqData.guest.find(f => f.id === faqId);
  if (!targetFaq) {
    targetFaq = faqData.couple.find(f => f.id === faqId);
    if (targetFaq && currentMode !== "couple") {
      switchMode("couple");
    }
  } else {
    if (currentMode !== "guest") {
      switchMode("guest");
    }
  }
  
  if (!targetFaq) return;
  
  // Auto open FAQ drawer if closed
  const drawer = document.getElementById("faq-drawer-content");
  const btn = document.getElementById("toggle-faq-list-btn");
  if (drawer.style.display === "none") {
    drawer.style.display = "block";
    btn.classList.add("active");
    drawer.style.opacity = "1";
    drawer.style.maxHeight = "3000px";
  }
  
  // 2) Override category tab filter to view the target FAQ
  currentCategory = "전체";
  renderCategoryTabs();
  filterAndRenderFaqs();
  
  // 3) Open accordion with smooth transition
  setTimeout(() => {
    const faqItemDiv = document.getElementById(`faq-item-${faqId}`);
    if (faqItemDiv) {
      // Close others and open target
      const allItems = document.querySelectorAll(".faq-item");
      allItems.forEach(item => item.classList.remove("open"));
      
      faqItemDiv.classList.add("open");
      
      // Smoothly focus/scroll window center
      faqItemDiv.scrollIntoView({ behavior: "smooth", block: "center" });
      
      // Secondary toast alert
      showToast("✨ 연관된 FAQ 원문 위치로 화면이 스크롤되어 아코디언이 자동으로 오픈되었습니다.", "success");
    }
  }, 300);
};

// Start application
document.addEventListener("DOMContentLoaded", init);
