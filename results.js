const TRAITS = {
  O: { name: "개방성", en: "Openness",
    high: "새로운 생각과 상상, 예술적 자극에 마음이 잘 열리는 편입니다.",
    mid: "새로움과 익숙함 사이에서 상황에 맞게 고르는 편입니다.",
    low: "익숙하고 구체적이며 검증된 것에서 편안함을 느끼는 편입니다." },
  C: { name: "성실성", en: "Conscientiousness",
    high: "계획을 세우고 맡은 일을 차근차근 마무리하는 편입니다.",
    mid: "중요한 일은 챙기되 때로는 여유를 두는 편입니다.",
    low: "정해진 틀보다 그때그때의 흐름에 맞춰 움직이는 편입니다." },
  E: { name: "외향성", en: "Extraversion",
    high: "사람들과 어울리며 에너지를 얻고 먼저 표현하는 편입니다.",
    mid: "함께하는 시간과 혼자만의 시간을 모두 필요로 하는 편입니다.",
    low: "조용한 환경에서 에너지를 채우고 신중하게 표현하는 편입니다." },
  A: { name: "우호성", en: "Agreeableness",
    high: "타인의 마음을 살피고 협력을 중요하게 여기는 편입니다.",
    mid: "배려하면서도 필요할 때는 자기 입장을 말하는 편입니다.",
    low: "분위기에 맞추기보다 솔직한 판단을 앞세우는 편입니다." },
  N: { name: "신경성", en: "Neuroticism",
    high: "감정의 움직임과 주변의 신호를 민감하게 느끼는 편입니다.",
    mid: "걱정할 때도 있지만 대체로 균형을 찾는 편입니다.",
    low: "긴장되는 상황에서도 비교적 평온함을 유지하는 편입니다." }
};

// parts: 점수 조합. "E" 는 그대로, "-E" 는 (100 - E)
const TYPES = {
  performer: { en: "THE PERFORMER", ko: "광대형", parts: ["E", "N"], rule: "외향성 + 신경성",
    desc: "사람들 속에서 활발하게 반응하면서도 분위기의 작은 변화를 섬세하게 느끼는 경향이 있습니다. 웃음으로 자리를 밝히는 동안 마음속에서는 여러 생각이 오갈 수 있습니다.",
    question: "사람들을 웃게 한 날, 당신의 진짜 기분은 어땠나요?" },
  observer: { en: "THE OBSERVER", ko: "관찰자형", parts: ["-E", "-N"], rule: "낮은 외향성 + 낮은 신경성",
    desc: "한 걸음 떨어져 차분하게 상황을 살피는 경향이 있습니다. 서두르지 않고 지켜본 뒤 필요한 때에 움직입니다.",
    question: "지켜보기만 했지만 사실은 건네고 싶었던 말이 있나요?" },
  harmonizer: { en: "THE HARMONIZER", ko: "조화 추구형", parts: ["A", "C"], rule: "우호성 + 성실성",
    desc: "관계의 균형을 살피고 맡은 몫을 챙기는 경향이 있습니다. 함께하는 자리가 매끄럽게 흘러가도록 조용히 힘을 보탭니다.",
    question: "모두를 위해 맞추는 동안 미뤄 둔 나의 바람은 무엇인가요?" },
  individualist: { en: "THE INDIVIDUALIST", ko: "독립형", parts: ["O", "-A"], rule: "개방성 + 낮은 우호성",
    desc: "자기만의 관점을 소중히 여기고 남과 다른 생각도 솔직하게 꺼내는 경향이 있습니다. 익숙한 답보다 스스로 납득한 답을 찾습니다.",
    question: "남들이 이해해 주지 않아도 지키고 싶은 나만의 기준은 무엇인가요?" },
  thinker: { en: "THE THINKER", ko: "사색형", parts: ["O", "-E"], rule: "개방성 + 낮은 외향성",
    desc: "조용히 생각을 깊게 이어 가며 상상과 의미에 관심을 두는 경향이 있습니다. 말보다 글이나 혼자만의 시간에서 마음이 선명해지기도 합니다.",
    question: "아직 누구에게도 말하지 않았지만 오래 품고 있는 생각이 있나요?" },
  explorer: { en: "THE EXPLORER", ko: "탐험가형", parts: ["O", "E"], rule: "개방성 + 외향성",
    desc: "새로운 경험과 사람에게 호기심을 갖고 먼저 다가가는 경향이 있습니다. 낯선 자리에서도 재미를 찾아냅니다.",
    question: "새로운 것을 좇는 동안, 다시 돌아가 머물고 싶은 곳은 어디인가요?" },
  planner: { en: "THE ARCHITECT", ko: "설계자형", parts: ["C", "-N"], rule: "성실성 + 낮은 신경성",
    desc: "차분하게 순서를 세우고 하나씩 해내는 경향이 있습니다. 급한 상황에서도 다음 할 일을 먼저 살핍니다.",
    question: "계획대로 되지 않은 날의 나에게 어떤 말을 건네고 싶나요?" },
  empath: { en: "THE EMPATH", ko: "공감형", parts: ["A", "N"], rule: "우호성 + 신경성",
    desc: "다른 사람의 표정과 기분을 세심하게 느끼고 마음을 쓰는 경향이 있습니다. 작은 말 한마디도 오래 기억합니다.",
    question: "남의 마음을 살피는 만큼 내 마음도 살피고 있나요?" },
  freespirit: { en: "THE FREE SPIRIT", ko: "자유인형", parts: ["-C", "E"], rule: "낮은 성실성 + 외향성",
    desc: "정해진 틀보다 지금의 흐름을 즐기며 사람들과 어울리는 경향이 있습니다. 뜻밖의 상황에도 가볍게 올라탑니다.",
    question: "아무 계획 없이도 꼭 지키고 싶은 것은 무엇인가요?" },
  adapter: { en: "THE ADAPTER", ko: "적응형", parts: [], rule: "어느 조합도 두드러지지 않음",
    desc: "특정 조합이 뚜렷하게 앞서기보다 상황에 따라 여러 모습을 꺼내 쓰는 경향이 있습니다. 자리마다 다른 얼굴도 모두 당신의 일부일 수 있습니다.",
    question: "여러 모습 가운데 가장 편안하게 느껴지는 나는 언제의 나인가요?" }
};

// 조합 점수가 이 값 이하이면 적응형
const ADAPTER_LIMIT = 55;

// answers: 문항 순서대로 1~5
function calculateScores(answers, questions) {
  const sum = { O: 0, C: 0, E: 0, A: 0, N: 0 };
  questions.forEach((q, i) => { sum[q.trait] += q.reverse ? 6 - answers[i] : answers[i]; });
  const scores = {};
  Object.keys(sum).forEach(k => { scores[k] = (sum[k] - 5) * 5; }); // 5~25점 → 0~100점
  return scores;
}

// 1) 조합 점수(두 값의 평균)가 가장 높은 유형 하나를 고른다.
// 2) 최고값이 ADAPTER_LIMIT 이하이면 적응형.
// 3) 동점이면 두 값 중 낮은 쪽이 더 높은 유형, 그래도 같으면 TYPES에 적힌 순서.
function classify(scores) {
  const value = p => p.startsWith("-") ? 100 - scores[p.slice(1)] : scores[p];
  const ranked = Object.keys(TYPES)
    .filter(key => TYPES[key].parts.length)
    .map(key => {
      const [a, b] = TYPES[key].parts.map(value);
      return { key, avg: (a + b) / 2, min: Math.min(a, b) };
    })
    .sort((x, y) => y.avg - x.avg || y.min - x.min);
  return ranked[0].avg <= ADAPTER_LIMIT ? "adapter" : ranked[0].key;
}

// 유형별로 떠올리게 하는 인물 (대중적 이미지와 작품 기준, 실제 검사 결과가 아님)
const PEOPLE = {
  performer: ["찰리 채플린", "박명수", "장도연"],
  observer: ["박완서", "봉준호", "손석희"],
  harmonizer: ["유재석", "세종대왕", "차태현"],
  individualist: ["윤여정", "나혜석", "지드래곤"],
  thinker: ["윤동주", "한강", "아이유"],
  explorer: ["한비야", "빠니보틀", "기안84"],
  planner: ["이순신", "김연아", "손흥민"],
  empath: ["오은영", "나태주", "박보영"],
  freespirit: ["노홍철", "이효리", "탁재훈"],
  adapter: ["김혜수", "황정민", "신동엽"]
};

// 유형별 『인간실격』 속 인물 (부스 체험용 해석)
const CHARACTERS = {
  performer: ["요조", "익살로 사람들과의 거리를 메우면서 속으로는 타인을 두려워합니다."],
  observer: ["다케이치", "모두가 웃을 때 요조의 익살이 연기임을 알아챕니다."],
  harmonizer: ["시즈코", "일하며 딸을 키우고 요조의 생활까지 챙깁니다."],
  individualist: ["요조의 아버지", "자기 기준이 뚜렷하고 존재감이 큰 인물입니다."],
  thinker: ["서문과 후기의 '나'", "사진과 수기를 들여다보며 한 사람에 대해 곱씹습니다."],
  explorer: ["호리키", "요조를 도쿄의 낯선 세계로 이끕니다."],
  planner: ["넙치(시부타)", "현실을 따지며 앞일을 계산합니다."],
  empath: ["쓰네코", "자신의 외로움 속에서 요조의 쓸쓸함에 곁을 내어 줍니다."],
  freespirit: ["요시코", "꾸밈없이 밝고 사람을 의심하지 않습니다."],
  adapter: ["교바시의 마담", "찾아온 요조를 있는 그대로 무심하게 받아 줍니다."]
};
