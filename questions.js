// 자체 제작 문항입니다. 정식으로 타당화된 빅파이브 검사가 아닙니다.
// trait: O 개방성, C 성실성, E 외향성, A 우호성, N 신경성
// reverse: true 이면 역채점(6 - 응답값)
const QUESTIONS = [
  { trait: "O", reverse: false, text: "처음 보는 장르의 책이나 영화도 궁금해서 찾아보는 편이다." },
  { trait: "C", reverse: false, text: "과제나 준비물은 마감 전에 미리 챙겨 둔다." },
  { trait: "E", reverse: false, text: "처음 만난 친구에게 먼저 말을 거는 편이다." },
  { trait: "A", reverse: false, text: "친구가 곤란해 보이면 내 일을 잠시 미루고 돕는다." },
  { trait: "N", reverse: false, text: "발표나 시험을 앞두면 걱정이 쉽게 커진다." },
  { trait: "O", reverse: false, text: "수업에서 들은 내용을 두고 '만약에'를 상상해 보곤 한다." },
  { trait: "C", reverse: true,  text: "계획을 세워도 흐지부지되는 경우가 많다." },
  { trait: "E", reverse: true,  text: "쉬는 시간에는 여럿이 어울리기보다 혼자 조용히 있는 것이 좋다." },
  { trait: "A", reverse: true,  text: "의견이 다르면 상대의 기분보다 내 말이 맞다는 것을 보여 주는 게 먼저다." },
  { trait: "N", reverse: true,  text: "실수를 해도 금방 털어 버리는 편이다." },
  { trait: "O", reverse: true,  text: "시나 그림 같은 작품을 보고 오래 생각하는 일은 거의 없다." },
  { trait: "C", reverse: false, text: "맡은 역할은 귀찮아도 끝까지 해낸다." },
  { trait: "E", reverse: false, text: "여럿이 모인 자리에 가면 기운이 나는 편이다." },
  { trait: "A", reverse: false, text: "다른 사람의 사정을 먼저 이해해 보려고 한다." },
  { trait: "N", reverse: false, text: "별일 아닌 일에도 기분이 자주 오르내린다." },
  { trait: "O", reverse: false, text: "늘 하던 방식보다 새로운 방법을 시도해 보는 것을 즐긴다." },
  { trait: "C", reverse: true,  text: "책상이나 가방 속이 뒤죽박죽이어도 그냥 두는 편이다." },
  { trait: "E", reverse: false, text: "조별 활동에서 앞에 나서서 이야기하는 역할이 편하다." },
  { trait: "A", reverse: true,  text: "남의 부탁이나 고민에는 별로 관심이 가지 않는다." },
  { trait: "N", reverse: true,  text: "급한 상황에서도 비교적 차분함을 유지한다." },
  { trait: "O", reverse: true,  text: "낯선 생각보다는 익숙하고 검증된 것이 훨씬 좋다." },
  { trait: "C", reverse: false, text: "공부하거나 일할 때 순서를 정해 놓고 진행한다." },
  { trait: "E", reverse: true,  text: "모임에서는 주로 듣기만 하고 말수가 적은 편이다." },
  { trait: "A", reverse: false, text: "팀에서 갈등이 생기면 서로 양보할 방법을 찾는다." },
  { trait: "N", reverse: false, text: "지나간 일을 떠올리며 마음이 불편해질 때가 많다." }
];
