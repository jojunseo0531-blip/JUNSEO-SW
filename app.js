// ==========================================
// Moodify - Application Logic & Music Data (65 Songs)
// ==========================================

const SONGS = [
  // K-POP BOY GROUPS & BANDS (50 Songs)
  {
    id: 1,
    title: "첫 만남은 계획대로 되지 않아",
    artist: "TWS (투어스)",
    tags: ["설렘", "행복", "출퇴근길"],
    cover: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&auto=format&fit=crop&q=80",
    story: "학기 첫날의 풋풋한 떨림과 상쾌한 만남을 담은 탄산수 같은 보이그룹 팝 트랙입니다. 밝은 미소와 에너지가 출퇴근길과 등하교 발걸음을 매우 가볍게 만듭니다.",
    lyrics: "아는 이름은 하나 없지만 / 첫 만남은 너무 어려워 계획대로 되는 게 없어서"
  },
  {
    id: 2,
    title: "내가 S면 너는 나의 N이 되어줘",
    artist: "TWS (투어스)",
    tags: ["설렘", "행복", "드라이브"],
    cover: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=300&auto=format&fit=crop&q=80",
    story: "MBTI의 S(감각)와 N(직관)처럼 정반대 성향의 두 사람이 서로의 매력에 끌리는 청량한 여름 댄스 트랙입니다. 청량한 하이틴 신스 사운드가 상쾌한 드라이브에 정말 잘 어울립니다.",
    lyrics: "내가 S면 너는 나의 N이 되어줘 / 자석처럼 서로를 당기게"
  },
  {
    id: 3,
    title: "마지막 축제",
    artist: "TWS (투어스)",
    tags: ["설렘", "슬픔", "출퇴근길"],
    cover: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300&auto=format&fit=crop&q=80",
    story: "청량한 드럼 비트 뒤에 졸업이나 졸업식 등 지나간 어린 날들의 아쉬움과 설렘을 아련하게 녹여낸 하이틴 서사 트랙입니다. 헤어짐의 슬픔이 상쾌하고 빠른 리듬으로 승화되었습니다.",
    lyrics: "이 마지막 축제가 끝나도 우린 여전히 빛날 테니까"
  },
  {
    id: 4,
    title: "Get A Guitar",
    artist: "RIIZE (라이즈)",
    tags: ["행복", "신날때", "드라이브"],
    cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&auto=format&fit=crop&q=80",
    story: "펑키한 일렉기타 리프가 중심이 되는 이지리스닝 댄스 팝입니다. 음악을 통해 꿈을 펼친다는 그룹의 정체성과 자유분방한 젊음의 긍정적인 에너지를 듬뿍 느낄 수 있는 대표 힐링 곡입니다.",
    lyrics: "Get a guitar / Play it like that, play it like this, boom boom"
  },
  {
    id: 5,
    title: "Love 119",
    artist: "RIIZE (라이즈)",
    tags: ["설렘", "슬픔", "새벽감성"],
    cover: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=300&auto=format&fit=crop&q=80",
    story: "감미로운 피아노 건반과 서정적인 멜로디가 매력적인 겨울 감성 비트입니다. 예기치 못한 첫사랑의 설렘과 애틋한 그리움을 몽환적으로 녹여내어 쓸쓸한 새벽에 듣기 탁월합니다.",
    lyrics: "내 심장에 비상이 걸려 119 / 네가 내 마음을 다 뺏어가 버렸어"
  },
  {
    id: 6,
    title: "Boom Boom Bass",
    artist: "RIIZE (라이즈)",
    tags: ["운동", "신날때", "드라이브"],
    cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&auto=format&fit=crop&q=80",
    story: "묵직한 베이스 라인과 그루비한 비트가 온몸을 들썩이게 만드는 디스코 풍의 댄스 곡입니다. 운동 텐션을 최고로 끌어올리거나 빵빵한 카오디오로 즐기는 드라이브에 추천합니다.",
    lyrics: "Boom boom bass, let it drop / 심장을 두드리는 비트를 느껴봐"
  },
  {
    id: 7,
    title: "Impossible",
    artist: "RIIZE (라이즈)",
    tags: ["신날때", "운동", "드라이브"],
    cover: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=300&auto=format&fit=crop&q=80",
    story: "역동적인 하우스 비트와 폭발적인 군무 댄스 리듬이 귀를 자극합니다. 불가능해 보이는 일도 함께 헤쳐나가면 무엇이든 가능하다는 활찬 희망의 질주 댄스 트랙입니다.",
    lyrics: "Without you, everything's impossible / 하지만 너와 있으면 기적이 일어나"
  },
  {
    id: 8,
    title: "Siren",
    artist: "RIIZE (라이즈)",
    tags: ["운동", "신날때"],
    cover: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=300&auto=format&fit=crop&q=80",
    story: "강렬하고 거친 올드스쿨 힙합 비트와 경고음(사이렌) 소리가 폭발적인 에너지를 뿜어냅니다. 초고강도 타바타 운동이나 엄청난 텐션을 원할 때 필수 트랙입니다.",
    lyrics: "We warnings, sirens / 멈추지 않는 우리들의 무대를 준비해"
  },
  {
    id: 9,
    title: "Way 4 Luv",
    artist: "PLAVE (플레이브)",
    tags: ["설렘", "드라이브", "행복"],
    cover: "https://images.unsplash.com/photo-1516575307990-8805096db5cd?w=300&auto=format&fit=crop&q=80",
    story: "서정적이면서도 청량한 밴드 팝 사운드에 사랑을 찾아 머나먼 여행을 떠나겠다는 진정성 가득한 우주적 스토리를 얹었습니다. 플레이브 특유의 아련하고 신나는 조화가 일품입니다.",
    lyrics: "찾아 헤맨 너란 길, Way for love / 난 언제나 너의 곁에 있을게"
  },
  {
    id: 10,
    title: "Pump Up The Volume!",
    artist: "PLAVE (플레이브)",
    tags: ["행복", "신날때", "출퇴근길"],
    cover: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&auto=format&fit=crop&q=80",
    story: "라디오 부스 콘셉트로 통통 튀는 레트로 신스 리듬과 휘파람 소리가 어우러진 신나는 고백송입니다. 상큼한 기분으로 아침 공기를 마시며 하루를 시작하기 안성맞춤입니다.",
    lyrics: "라디오를 크게 켜고 볼륨을 올려봐 / 내 마음을 너에게 전할 테니까"
  },
  {
    id: 11,
    title: "우리 영화",
    artist: "PLAVE (플레이브)",
    tags: ["슬픔", "새벽감성", "휴식"],
    cover: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=300&auto=format&fit=crop&q=80",
    story: "우리들의 수많은 이야기와 아름다운 청춘을 하나의 감성 영화로 그려낸 록 발라드 계열의 감동적인 곡입니다. 따뜻하고 위로받고 싶은 새벽, 불을 끄고 누워 듣기 좋습니다.",
    lyrics: "지나간 모든 아픔조차 우리 영화의 장면에 불과해 / 고마워 내 손을 잡아줘서"
  },
  {
    id: 12,
    title: "기다릴게",
    artist: "PLAVE (플레이브)",
    tags: ["슬픔", "설렘", "비오는날"],
    cover: "https://images.unsplash.com/photo-1484829301302-d4cf95786762?w=300&auto=format&fit=crop&q=80",
    story: "감성적이면서도 격정적인 기타 속주와 풍부한 보컬 화음이 조화를 이룹니다. 비가 내리는 창밖을 보며 사랑하는 사람을 끝까지 포기하지 않고 기다리겠다는 아련하고 웅장한 가요입니다.",
    lyrics: "세상이 우리를 갈라놓아도 / 난 여기서 항상 너를 기다릴게"
  },
  {
    id: 13,
    title: "음악의 신",
    artist: "SEVENTEEN (세븐틴)",
    tags: ["행복", "신날때", "출퇴근길"],
    cover: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=300&auto=format&fit=crop&q=80",
    story: "음악을 통해 온 세상이 하나가 될 수 있다는 경쾌하고 행복 가득한 페스티벌 펑크 팝송입니다. 듣자마자 몸이 리듬을 타게 되는 극상의 해피 보이스 찬가입니다.",
    lyrics: "세상에 음악의 신이 있다면 / 이건 당신께 보내는 찬사"
  },
  {
    id: 14,
    title: "MAESTRO",
    artist: "SEVENTEEN (세븐틴)",
    tags: ["집중", "운동", "신날때"],
    cover: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=300&auto=format&fit=crop&q=80",
    story: "우리가 세상을 지휘하는 마에스트로가 되어 새로운 비트를 만들어가자는 포부를 담았습니다. 고속 피아노 인트로와 정교한 전자 비트가 한층 정렬된 집중과 웅장한 아우라를 제공합니다.",
    lyrics: "지휘에 맞춰 움직여, 다 Maestro / 모든 소리를 지배해"
  },
  {
    id: 15,
    title: "손오공",
    artist: "SEVENTEEN (세븐틴)",
    tags: ["운동", "신날때"],
    cover: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=300&auto=format&fit=crop&q=80",
    story: "손오공처럼 험난한 고비를 이겨내며 성장하는 서사를 거대하고 속도감 넘치는 힙합 아프로비트로 표현했습니다. 고강도 서킷 트레이닝 및 홈트 등 한계를 깰 때 가장 파워풀합니다.",
    lyrics: "마치 된 것 같아 손오공 / 하늘을 날아올라 더 높이"
  },
  {
    id: 16,
    title: "아주 NICE",
    artist: "SEVENTEEN (세븐틴)",
    tags: ["행복", "신날때", "운동"],
    cover: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=300&auto=format&fit=crop&q=80",
    story: "첫 데이트를 시작하는 청춘의 터질 듯한 설렘과 신나는 에너지를 화려한 브라스 세션과 톡톡 튀는 비트로 고조시킨 세븐틴 대표 불멸의 명곡입니다. 러닝머신 쿨타임 부스터로 완벽합니다.",
    lyrics: "기분 좋은 아침이야 오늘 날씨 아주 NICE / 너와 함께하는 하루 기분 좋아"
  },
  {
    id: 17,
    title: "LOVE, MONEY, FAME",
    artist: "SEVENTEEN (세븐틴)",
    tags: ["휴식", "드라이브", "새벽감성"],
    cover: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=300&auto=format&fit=crop&q=80",
    story: "돈이나 명예보다 가장 중요한 것은 결국 소중한 사람에 대한 사랑이라는 감각적인 힙합 베이스 팝곡입니다. 그루비하면서도 너무 과하지 않은 분위기로 야간 주행 메이트로 제격입니다.",
    lyrics: "내가 원하는 건 오직 너의 사랑 / Love, money, fame 다 필요 없어"
  },
  {
    id: 18,
    title: "Chk Chk Boom",
    artist: "Stray Kids (스트레이 키즈)",
    tags: ["운동", "신날때"],
    cover: "https://images.unsplash.com/photo-1502904585520-fa45145f94b4?w=300&auto=format&fit=crop&q=80",
    story: "중독성 강한 라틴 힙합 비트와 스키즈 특유의 마라맛 랩이 귀를 흔드는 강한 트랙입니다. 과녁을 정확히 맞추는 총성(Chk Chk Boom)처럼 정밀한 에너지 전달로 강한 운동에 부스터를 달아줍니다.",
    lyrics: "Chk chk boom / 네 마음에 타격을 줄 테니 받아봐"
  },
  {
    id: 19,
    title: "특 (S-Class)",
    artist: "Stray Kids (스트레이 키즈)",
    tags: ["운동", "신날때"],
    cover: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&auto=format&fit=crop&q=80",
    story: "유일무이하고 특별한 자신들의 아우라를 개성적인 사운드 이펙트와 강력한 랩으로 버무렸습니다. 듣자마자 심장을 짜릿하게 만들며 헬스장에서 중량을 치기 좋은 곡입니다.",
    lyrics: "가장 튀는 별 중에서도 특별한 별, 그게 나니까"
  },
  {
    id: 20,
    title: "락 (LALALALA)",
    artist: "Stray Kids (스트레이 키즈)",
    tags: ["운동", "신날때"],
    cover: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300&auto=format&fit=crop&q=80",
    story: "어떤 힘겨운 상황에서도 인생은 즐기는 '락(樂)'이어야 한다는 록 힙합 하이브리드 트랙입니다. 고강도 운동 및 고된 몸짓으로 에너지를 마음껏 배출할 때 추천하는 메탈 힙합 송입니다.",
    lyrics: "그냥 즐겨 락, LALALALA / 세상의 소음에 지지 마"
  },
  {
    id: 21,
    title: "CASE 143",
    artist: "Stray Kids (스트레이 키즈)",
    tags: ["설렘", "행복", "신날때"],
    cover: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=300&auto=format&fit=crop&q=80",
    story: "첫사랑에 빠진 통제할 수 없는 소동 같은 마음을 암호인 '143(I Love You)'에 비유한 역동적인 댄스 비트입니다. 밝고 장난기 넘치면서도 파워풀한 스키즈식 러브 테마입니다.",
    lyrics: "사건 발생 143, 네 생각으로 가득 찼어 / 머릿속이 너로 복잡해"
  },
  {
    id: 22,
    title: "WISH",
    artist: "NCT WISH (엔시티 위시)",
    tags: ["행복", "설렘", "출퇴근길"],
    cover: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?w=300&auto=format&fit=crop&q=80",
    story: "희망과 꿈을 품고 날아오르는 미소년의 맑은 설렘을 담아낸 청량 미디움 팝 댄스곡입니다. 등하교 및 아침의 깨어남에 활기를 더합니다.",
    lyrics: "우리의 소원을 담아 날아봐 / 맑은 하늘 위로 WISH"
  },
  {
    id: 23,
    title: "Steady",
    artist: "NCT WISH (엔시티 위시)",
    tags: ["설렘", "행복", "출퇴근길"],
    cover: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=300&auto=format&fit=crop&q=80",
    story: "우리의 만남을 기적으로 삼아 한걸음씩 'Steady(꾸준히)' 나아가자는 사랑스러운 멜로디의 팝 비트입니다. 상쾌하면서도 편안한 보컬이 돋보여 가볍게 산책하거나 대중교통 이용 시 듣기 좋습니다.",
    lyrics: "Steady, 이대로만 사랑하면 돼 / 맑은 햇살처럼 영원히"
  },
  {
    id: 24,
    title: "Songbird",
    artist: "NCT WISH (엔시티 위시)",
    tags: ["행복", "신날때", "출퇴근길"],
    cover: "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=300&auto=format&fit=crop&q=80",
    story: "기분 좋은 파랑새가 되어 온 동네에 긍정적인 행운을 실어 나르겠다는 빠른 템포의 신나는 트랙입니다. 출근 버스 안에서 굳은 잠을 깨우고 활력을 충전하기 안성맞춤입니다.",
    lyrics: "Lucky Songbird, 행운을 빌어줄게 / 힘차게 날개짓을 해봐"
  },
  {
    id: 25,
    title: "Nice Guy",
    artist: "BOYNEXTDOOR (보이넥스트도어)",
    tags: ["행복", "신날때", "출퇴근길"],
    cover: "https://images.unsplash.com/photo-1506015391300-4802dc74de2e?w=300&auto=format&fit=crop&q=80",
    story: "세상 모든 사람들이 자신을 좋아하게 만들 수 있다는 장난기 섞인 자신감을 그루비한 펑키 리듬으로 담아냈습니다. 보이넥스트도어 고유의 친근한 동네 친구 무드가 아침 기분을 전환시킵니다.",
    lyrics: "지나가는 사람 모두 날 쳐다봐 / 나 꽤나 Nice Guy잖아?"
  },
  {
    id: 26,
    title: "Earth, Wind & Fire",
    artist: "BOYNEXTDOOR (보이넥스트도어)",
    tags: ["운동", "신날때"],
    cover: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=300&auto=format&fit=crop&q=80",
    story: "사랑을 우주 만물(흙, 바람, 불)처럼 마음대로 통제할 수 없다는 고민을 빠른 속사포 템포와 폭발적인 댄스 비트에 얹은 트랙입니다. 하이템포 트레드밀 질주 시 강력 추천합니다.",
    lyrics: "너는 왜 내 맘을 흔들어놔 / Earth, wind and fire처럼 복잡해"
  },
  {
    id: 27,
    title: "One and Only",
    artist: "BOYNEXTDOOR (보이넥스트도어)",
    tags: ["설렘", "행복", "출퇴근길"],
    cover: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=300&auto=format&fit=crop&q=80",
    story: "문 앞에서 좋아하는 이성을 기다리며 두근거리는 소년의 꾸밈없는 모습을 담은 경쾌한 힙합 베이스 트랙입니다. 귀여운 노랫소리가 풋풋한 등굣길의 상쾌함과 매우 흡사합니다.",
    lyrics: "내가 입은 옷 중 가장 어울리는 옷은 / 바로 너라는 선물"
  },
  {
    id: 28,
    title: "In Bloom",
    artist: "ZEROBASEONE (제로베이스원)",
    tags: ["설렘", "행복", "출퇴근길"],
    cover: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=300&auto=format&fit=crop&q=80",
    story: "결말이 예정된 꽃일지라도 바로 이 순간 너를 위해 가장 뜨겁게 피어나겠다는 눈부신 청춘 러브송입니다. 80년대 드럼 신스 사운드가 가슴을 벅차게 만들어 등교/출근 비트로 훌륭합니다.",
    lyrics: "가장 눈부신 꽃을 꺾어 너에게 줄래 / 영원히 널 위해 피어날게"
  },
  {
    id: 29,
    title: "Feel the Pop",
    artist: "ZEROBASEONE (제로베이스원)",
    tags: ["행복", "신날때", "드라이브"],
    cover: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=300&auto=format&fit=crop&q=80",
    story: "지루하고 우울한 고민들을 전부 팝콘처럼 톡톡(Pop) 터뜨려 날려버리자는 청량 타격 댄스송입니다. 여름철 시원하게 고속도로를 달리며 볼륨을 키워 듣기 좋은 하이 텐션 송입니다.",
    lyrics: "Feel the pop, 톡 터지는 기분 / 모든 걱정은 이 비트 위에 던져버려"
  },
  {
    id: 30,
    title: "Sweat",
    artist: "ZEROBASEONE (제로베이스원)",
    tags: ["운동", "신날때"],
    cover: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=300&auto=format&fit=crop&q=80",
    story: "뜨거운 여름 아래 함께 땀 흘리며 리듬을 타는 흥분감을 일렉트로닉 댄스 하우스 음악으로 녹였습니다. 고강도 스피닝이나 에어로빅 운동 시 동기부여가 최고조에 달합니다.",
    lyrics: "We sweat, 뜨거운 태양 아래 / 멈추지 않는 우리들의 무도회"
  },
  {
    id: 31,
    title: "Sugar Rush Ride",
    artist: "TOMORROW X TOGETHER",
    tags: ["신날때", "새벽감성"],
    cover: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300&auto=format&fit=crop&q=80",
    story: "달콤하면서도 치명적인 유혹에 빠져 무아지경을 느끼는 모습을 펑키 기타와 휘파람, 강렬한 휘슬 라인으로 표현했습니다. 몽환적인 새벽, 깊고 매력적인 텐션을 선사합니다.",
    lyrics: "Gimme gimme more, 그 달콤한 유혹 속에 / 날 데려다줘 Sugar Rush Ride"
  },
  {
    id: 32,
    title: "Deja Vu",
    artist: "TOMORROW X TOGETHER",
    tags: ["슬픔", "새벽감성", "비오는날"],
    cover: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=300&auto=format&fit=crop&q=80",
    story: "비 내리는 황량한 들판에서 이미 정해진 운명적인 재회를 갈망하는 소년들의 눈부신 약속의 서사를 담은 이모 록 장르입니다. 비 오는 새벽녘 감정선을 자극하기 충분합니다.",
    lyrics: "마치 데자뷔처럼 다시 만나게 될 운명 / 약속해 꼭 네 곁에 있을게"
  },
  {
    id: 33,
    title: "Over The Moon",
    artist: "TOMORROW X TOGETHER",
    tags: ["설렘", "휴식", "행복"],
    cover: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=300&auto=format&fit=crop&q=80",
    story: "너무 행복해서 달을 넘어 우주를 유영하는 듯한 감정을 미디움 팝 알앤비 사운드로 차분하고 달콤하게 그려냈습니다. 사랑에 깊이 빠져 평화롭게 침대에 누운 순간의 힐링 곡입니다.",
    lyrics: "Over the moon, 달빛 너머로 함께 날아가 / 꿈만 같은 이 행복 속에"
  },
  {
    id: 34,
    title: "Bite Me",
    artist: "ENHYPEN (엔하이픈)",
    tags: ["집중", "새벽감성"],
    cover: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=300&auto=format&fit=crop&q=80",
    story: "치명적인 피의 서사를 매혹적인 고딕 팝 리듬으로 완성한 다크 앤 트렌디 댄스곡입니다. 중독적인 베이스 리프와 절제된 톤이 심층적인 몰입(독서, 코딩 등) 및 차가운 새벽 감성에 어울립니다.",
    lyrics: "Come here and bite me / 내 피를 채워 널 영원히 기억하도록"
  },
  {
    id: 35,
    title: "Sweet Venom",
    artist: "ENHYPEN (엔하이픈)",
    tags: ["신날때", "드라이브"],
    cover: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=300&auto=format&fit=crop&q=80",
    story: "달콤한 독이 온몸에 퍼지는 듯한 매혹을 펑키하고 감각적인 베이스 팝으로 노래했습니다. 밤 도로의 불빛을 맞으며 시원하게 그루브를 탈 때 제격입니다.",
    lyrics: "Sweet venom, 내 온몸을 채운 달콤한 독 / 멈출 수 없어 널 향한 중독"
  },
  {
    id: 36,
    title: "XO (Only If You Say Yes)",
    artist: "ENHYPEN (엔하이픈)",
    tags: ["설렘", "행복", "휴식"],
    cover: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=300&auto=format&fit=crop&q=80",
    story: "허락(Yes)을 구하는 귀여운 소년의 수줍은 고백을 밝고 리드미컬한 신스 리프로 담아낸 부드러운 하트 트랙입니다. 편안한 침대나 소파 위에서 포근하게 듣기 최고입니다.",
    lyrics: "XO, Only if you say yes / 너만 허락해 주면 뭐든 다 할게"
  },
  {
    id: 37,
    title: "When I'm With You",
    artist: "NCT DREAM (엔시티 드림)",
    tags: ["설렘", "행복", "출퇴근길"],
    cover: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=300&auto=format&fit=crop&q=80",
    story: "너와 함께 있는 모든 곳이 내 최고의 파라다이스라는 메시지를 산뜻하고 달콤하게 뱉는 하우스 댄스 팝입니다. 상큼한 보이스가 아침 지루함을 상쾌하게 정화합니다.",
    lyrics: "When I'm with you, 온 세상이 분홍빛으로 물들어"
  },
  {
    id: 38,
    title: "Candy",
    artist: "NCT DREAM (엔시티 드림)",
    tags: ["행복", "신날때", "출퇴근길"],
    cover: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=300&auto=format&fit=crop&q=80",
    story: "H.O.T.의 전설적인 캔디를 엔시티 드림만의 상큼 청량하고 통통 튀는 보컬 하모니로 완벽히 재해석했습니다. 흥겨운 전주는 출퇴근길 아침 우울함을 한 번에 날려 줍니다.",
    lyrics: "단지 널 사랑해 이렇게 말했지 / 이제껏 준비했던 많은 말을 뒤로한 채"
  },
  {
    id: 39,
    title: "Smoothie",
    artist: "NCT DREAM (엔시티 드림)",
    tags: ["운동", "신날때"],
    cover: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&auto=format&fit=crop&q=80",
    story: "나를 향한 세상의 부정적인 편견들을 전부 스무디처럼 갈아서 삼켜 버리겠다는 힙합 트랙입니다. 묵직하고 가라앉는 미디엄 비트와 드럼 타격이 스쿼트 중량을 칠 때 부스터가 됩니다.",
    lyrics: "Smoothie, 갈아 삼켜 버려 / 나의 비트를 비웃는 너의 소리까지"
  },
  {
    id: 40,
    title: "Fact Check",
    artist: "NCT 127 (엔시티 127)",
    tags: ["운동", "신날때"],
    cover: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=300&auto=format&fit=crop&q=80",
    story: "스스로가 가진 거대한 무대 아우라를 직접 확인(Fact Check)해 보라는 넘치는 위용을 담은 아프로비트 하이브리드 트랙입니다. 가슴 터지는 고강도 하체 운동 세션에 추천합니다.",
    lyrics: "Fact check, 날 봐 봐 확인해 / 비교 불가한 클래스"
  },
  {
    id: 41,
    title: "Walk",
    artist: "NCT 127 (엔시티 127)",
    tags: ["드라이브", "신날때", "출퇴근길"],
    cover: "https://images.unsplash.com/photo-1506015391300-4802dc74de2e?w=300&auto=format&fit=crop&q=80",
    story: "그루브 넘치는 올드스쿨 힙합 드럼 리듬에 얹어진 자연스러운 랩이 가을/겨울철 발걸음을 옮길 때 특유의 스웨그를 만듭니다. 차창 밖 시티 뷰를 보며 힙하게 듣기 좋습니다.",
    lyrics: "걷자 삐딱하게 내 마음대로 / 이 길을 따라 Walk, walk"
  },
  {
    id: 42,
    title: "녹아내려요",
    artist: "DAY6 (데이식스)",
    tags: ["슬픔", "비오는날", "새벽감성"],
    cover: "https://images.unsplash.com/photo-1484829301302-d4cf95786762?w=300&auto=format&fit=crop&q=80",
    story: "얼어붙어 있던 마음이 소중한 그대의 따스한 눈빛 한 번에 눈 녹듯 녹아내리는 감동을 웅장한 록 밴드 보컬과 드럼으로 터트립니다. 우울하고 비 오는 날 마음의 긴장을 풀어줍니다.",
    lyrics: "네 눈빛이 닿으면 나 다 녹아내려요 / 차가웠던 내 하루에 온기를 주네요"
  },
  {
    id: 43,
    title: "Welcome to the Show",
    artist: "DAY6 (데이식스)",
    tags: ["행복", "신날때", "운동"],
    cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&auto=format&fit=crop&q=80",
    story: "인생이라는 거대한 쇼 무대에 선 연인들과 청춘을 향한 힘찬 축복의 송가입니다. 벅차오르는 기타 빌드업과 합창 섹션이 러닝 시 엄청난 쾌감과 승리욕을 안겨 줍니다.",
    lyrics: "이 무대의 주인공인 너를 향한 찬가 / Welcome to the show!"
  },
  {
    id: 44,
    title: "Happy",
    artist: "DAY6 (데이식스)",
    tags: ["슬픔", "행복", "새벽감성"],
    cover: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=300&auto=format&fit=crop&q=80",
    story: "과연 나라는 사람도 진짜 아무 생각 없이 행복(Happy)해질 수 있을까 하는 솔직한 자아성찰의 쓸쓸함을 경쾌하고 활찬 드럼 록 리듬과 대비시킨 역설의 아름다움을 지닌 명곡입니다.",
    lyrics: "나도 행복해질 수 있을까 / 언제쯤이면 내 맘에 봄날이 올까"
  },
  {
    id: 45,
    title: "한 페이지가 될 수 있게",
    artist: "DAY6 (데이식스)",
    tags: ["행복", "신날때", "드라이브"],
    cover: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=300&auto=format&fit=crop&q=80",
    story: "지나간 날들의 아픔을 딛고 앞으로의 빛나는 페이지를 함께 써 내려가자는 다짐의 상쾌한 청춘 밴드 곡입니다. 고속도로 주행 시 다 같이 목청껏 지르기 가장 좋습니다.",
    lyrics: "아름다운 청춘의 한 장을 함께 써 내려가자 / 아주 예쁜 기억으로 채워줄게"
  },
  {
    id: 46,
    title: "예뻤어",
    artist: "DAY6 (데이식스)",
    tags: ["슬픔", "비오는날", "새벽감성"],
    cover: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=300&auto=format&fit=crop&q=80",
    story: "지나간 연인과의 추억들을 뒤돌아보며 '그냥 모든 순간이 참 예뻤다'고 덤덤히 고백하는 절절한 감성 발라드 록입니다. 비 내리는 창밖 버스 창문 너머 아련함을 채워 줍니다.",
    lyrics: "예뻤어, 날 바라봐 주던 그 모든 눈빛들이 / 내게 주던 사랑이 전부 다"
  },
  {
    id: 47,
    title: "Dynamite",
    artist: "BTS (방탄소년단)",
    tags: ["행복", "신날때"],
    cover: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300&auto=format&fit=crop&q=80",
    story: "전 세계를 희망과 활력으로 물들인 경쾌한 디스코 팝 곡입니다. 코로나19로 힘든 시기를 겪는 대중에게 활력을 불어넣고자 하는 멤버들의 진솔한 마음이 담겨 있습니다.",
    lyrics: "Shining through the city with a little funk and soul / So light it up like dynamite, woah"
  },
  {
    id: 48,
    title: "Butter",
    artist: "BTS (방탄소년단)",
    tags: ["행복", "운동"],
    cover: "https://images.unsplash.com/photo-1502904585520-fa45145f94b4?w=300&auto=format&fit=crop&q=80",
    story: "도입부의 묵직한 신스 베이스라인이 단번에 귀를 사로잡는 청량한 댄스 팝 곡입니다. 흥겨운 비트에 맞춰 신나게 러닝이나 스트레칭을 할 때 페이스를 유지하는 힘이 됩니다.",
    lyrics: "Smooth like butter, like a criminal undercover / Gon' pop like trouble breaking into your heart like that"
  },
  {
    id: 49,
    title: "봄날 (Spring Day)",
    artist: "BTS (방탄소년단)",
    tags: ["슬픔", "휴식", "비오는날"],
    cover: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=300&auto=format&fit=crop&q=80",
    story: "그리운 친구들과의 재회를 기다리는 따뜻한 메시지를 담은 대중적인 얼터너티브 힙합 곡입니다. 곡 전체를 지배하는 고요하면서도 아련한 신디사이저 리프가 마음을 편하게 가라앉힙니다.",
    lyrics: "보고 싶다 이렇게 말하니까 더 보고 싶다 / 너희 사진을 보고 있어도 보고 싶다"
  },
  {
    id: 50,
    title: "Life Goes On",
    artist: "BTS (방탄소년단)",
    tags: ["휴식", "새벽감성"],
    cover: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=300&auto=format&fit=crop&q=80",
    story: "예기치 못한 상황 속에서도 삶은 멈추지 않고 계속 흘러간다는 위로와 회복의 메시지를 담백한 어쿠스틱 리프에 실어 보낸 릴렉스 트랙입니다. 편안한 충전을 유도합니다.",
    lyrics: "Like an echo in the forest, 하루가 돌아오겠지 / 아무 일도 없단 듯이 Life goes on"
  },

  // COZY INSTRUMENTALS & POP CLASSICS (15 Songs)
  {
    id: 51,
    title: "Lo-Fi Study Beats",
    artist: "Lofi Girl",
    tags: ["공부", "집중"],
    cover: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&auto=format&fit=crop&q=80",
    story: "전 세계 학생들과 개발자들의 영원한 동반자, 로파이 걸 채널의 시그니처 앰비언트 비트입니다. 적당한 백색소음과 심박수와 일치하는 편안한 템포가 두뇌의 인지력을 향상시킵니다.",
    lyrics: "(가사 없는 연주곡 - 편안한 로파이 비트가 집중력을 보조합니다)"
  },
  {
    id: 52,
    title: "River Flows In You",
    artist: "이루마",
    tags: ["공부", "집중", "휴식"],
    cover: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=300&auto=format&fit=crop&q=80",
    story: "이루마의 대표적인 뉴에이지 피아노곡으로, 마음을 어루만져 주는 따뜻하고 유려한 멜로디 선율이 일품입니다. 집중력이 필요한 시험기간이나 책을 읽을 때 배경음으로 탁월합니다.",
    lyrics: "(가사 없는 피아노 연주곡 - 강물이 흐르듯 부드러운 선율이 마음에 스며듭니다)"
  },
  {
    id: 53,
    title: "Gymnopédie No.1",
    artist: "Erik Satie",
    tags: ["공부", "집중", "휴식"],
    cover: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=300&auto=format&fit=crop&q=80",
    story: "에릭 사티가 작곡한 기묘하고 평화로운 분위기의 클래식 피아노 소품입니다. 불필요한 긴장을 낮추고 차분한 몰입을 가능케 하는 미니멀한 구성이 특징입니다.",
    lyrics: "(가사 없는 클래식 피아노곡 - 정적인 선율이 무거운 생각들을 덜어냅니다)"
  },
  {
    id: 54,
    title: "Deep Focus Lofi",
    artist: "Ambient Lab",
    tags: ["집중", "공부"],
    cover: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=300&auto=format&fit=crop&q=80",
    story: "부드럽고 둥글둥글한 비트와 은은하게 울리는 피아노 건반 소리가 코딩이나 설계, 독서 등의 장시간 몰입 업무 시 잡념을 분산시키고 집중을 보조하는 인스트루멘탈 엠비언트 비트입니다.",
    lyrics: "(가사 없는 연주곡 - 심층 집중 상태를 도와주는 편안한 루프 비트)"
  },
  {
    id: 55,
    title: "Canon in D (Piano Cover)",
    artist: "Pachelbel",
    tags: ["집중", "공부"],
    cover: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=300&auto=format&fit=crop&q=80",
    story: "파헬벨의 위대한 명곡인 캐논을 피아노 단독 편곡으로 연주해 안정된 박자감을 느끼게 해 줍니다. 수학 계산이나 논리적 사고 시 두뇌에 정밀한 집중 공간을 창출합니다.",
    lyrics: "(가사 없는 피아노곡 - 대칭적인 선율 구조가 논리적 집중력을 배가시킵니다)"
  },
  {
    id: 56,
    title: "Midnight City Ambient",
    artist: "Sleepy Town",
    tags: ["집중", "휴식", "비오는날"],
    cover: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=300&auto=format&fit=crop&q=80",
    story: "도심의 창밖으로 떨어지는 고즈넉한 빗소리와 부드러운 신디사이저 패드가 어우러져, 완벽히 고립된 나만의 작업 영역을 느낄 수 있도록 설계된 몰입형 엠비언트입니다.",
    lyrics: "(가사 없는 빗소리 엠비언트 - 내면의 소리에 집중할 수 있는 차분한 소음입니다)"
  },
  {
    id: 57,
    title: "Space Journey",
    artist: "Synthwave Pilot",
    tags: ["집중", "공부"],
    cover: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=300&auto=format&fit=crop&q=80",
    story: "은하수 사이를 조용히 여행하는 우주 비행사처럼, 잔잔하고 웅장하게 퍼지는 전자 음향(Synth Pad)이 귀를 포근하게 덮어주어 불필요한 시선과 생각을 가둬 몰입감을 고양합니다.",
    lyrics: "(가사 없는 신스 패드 연주곡 - 우주의 공명처럼 맑게 집중을 지탱합니다)"
  },
  {
    id: 58,
    title: "밤편지",
    artist: "아이유 (IU)",
    tags: ["휴식", "새벽감성", "비오는날"],
    cover: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=300&auto=format&fit=crop&q=80",
    story: "어두운 밤, 사랑하는 사람의 잠자리가 평온하길 바라며 조심스럽게 띄우는 편지 같은 노래입니다. 아이유의 맑고 고요한 목소리가 깊은 심리적 안정감과 소박한 행복을 느끼게 합니다.",
    lyrics: "이 밤 그날의 반딧불을 당신의 창 가까이 보낼게요 / 음 사랑한다는 말이에요"
  },
  {
    id: 59,
    title: "Strawberry Moon",
    artist: "아이유 (IU)",
    tags: ["휴식", "설렘", "행복"],
    cover: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=300&auto=format&fit=crop&q=80",
    story: "포근하고 몽환적인 핑크빛 딸기 달(Strawberry Moon)이 뜬 밤하늘 아래서 즐기는 꿈결 같은 휴식과 낭만을 형상화한 곡입니다. 긴 하루의 끝자락을 달콤하게 어루만져 줍니다.",
    lyrics: "달이 익어가니 서둘러 젊은 피를 마셔라 / 삶이 어떻게 더 완벽해, ooh 우리 둘의 strawberry moon"
  },
  {
    id: 60,
    title: "에필로그 (Epilogue)",
    artist: "아이유 (IU)",
    tags: ["휴식", "집중", "새벽감성"],
    cover: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=300&auto=format&fit=crop&q=80",
    story: "질문의 끝에 다다라 소박하고 차분하게 마음을 고백하듯 흘러나오는 피아노 소품 위에 얹어지는 보컬이 매력적입니다. 일과를 끝낸 성찰적 집중 및 일지 작성 시 곁들이기 좋은 차분한 곡입니다.",
    lyrics: "나를 알게 되어서 기뻤는지 / 나를 사랑해서 좋았었는지"
  },
  {
    id: 61,
    title: "모든 날, 모든 순간",
    artist: "폴킴",
    tags: ["휴식", "슬픔", "비오는날"],
    cover: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=300&auto=format&fit=crop&q=80",
    story: "기적처럼 만난 소중한 사랑이 삶의 고단함 속에서 유일한 위로가 되어준 것에 대한 고마움과, 그에 얽힌 아프고 아련한 추억들을 진정성 있는 미성으로 읊어낸 감성 발라드입니다.",
    lyrics: "갈 수 없는 나라에 홀로 버려진 것처럼 / 언제나 나를 믿어준 너에게 감사해"
  },
  {
    id: 62,
    title: "밤하늘의 별을 (2020)",
    artist: "경서",
    tags: ["설렘", "행복"],
    cover: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&auto=format&fit=crop&q=80",
    story: "2010년 엄청난 인기를 끌었던 미니홈피 대표 고백 송 양정승의 원곡을 경서 특유의 맑고 풋풋한 목소리로 세련되게 재해석했습니다. 고백을 앞둔 두근거리는 설렘을 담고 있습니다.",
    lyrics: "밤하늘의 별을 따서 너에게 줄래 / 너는 내게 가장 귀한 사람이니까"
  },
  {
    id: 63,
    title: "여행",
    artist: "볼빨간사춘기",
    tags: ["행복", "드라이브", "신날때"],
    cover: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=300&auto=format&fit=crop&q=80",
    story: "꽉 막힌 일상을 벗어나 여권 가방을 메고 드넓은 공항으로 떠나는 길의 설렘을 톡톡 튀는 일렉기타 리프로 시원하게 질주하는 청량 드라이브 팝의 대표주자입니다.",
    lyrics: "저 오늘 떠나요 공항으로 / 핸드폰 꺼놔요 제발 날 찾지 말아줘"
  },
  {
    id: 64,
    title: "아로하 (Aloha)",
    artist: "조정석",
    tags: ["행복", "드라이브", "휴식"],
    cover: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=300&auto=format&fit=crop&q=80",
    story: "드라마 '슬기로운 의사생활' OST로 수록되어 쿨의 명곡을 사랑스럽게 리메이크했습니다. 햇살이 내리쬐는 낮 시간의 평화롭고 달콤한 드라이브에 더없이 어울리는 밝은 미소 가득한 미디엄 템포 곡입니다.",
    lyrics: "어두운 불빛 아래 촛불 하나 / 와인 잔에 담긴 약속 하나"
  },
  {
    id: 65,
    title: "Happy",
    artist: "Pharrell Williams",
    tags: ["행복", "신날때"],
    cover: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300&auto=format&fit=crop&q=80",
    story: "영화 '슈퍼배드 2'의 OST로 수록되어 전 세계적인 메가 히트를 기록한 곡입니다. 어떤 난관이 있어도 행복을 잃지 말자는 메시지를 박수 소리와 밝은 소울 비트로 유쾌하게 풀어냈습니다.",
    lyrics: "Because I'm happy / Clap along if you feel like a room without a roof"
  }
];

// 2. STATE MANAGEMENT
let selectedMoods = [];
let libraryIds = [];
let toastTimeout = null;

// 3. INITIALIZATION ON PAGE LOAD
document.addEventListener("DOMContentLoaded", () => {
  const savedLibrary = localStorage.getItem("moodify_library");
  if (savedLibrary) {
    try {
      libraryIds = JSON.parse(savedLibrary);
    } catch (e) {
      console.error("Failed to parse library from LocalStorage:", e);
      libraryIds = [];
    }
  }
  
  updateLibraryBadge();
  
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
    }
  });
  
  showSection("home");
});

// 4. NAVIGATION SECTION CONTROL
function showSection(sectionId) {
  const navHome = document.getElementById("nav-home");
  const navLibrary = document.getElementById("nav-library");
  
  if (sectionId === "home") {
    navHome.classList.add("active");
    navLibrary.classList.remove("active");
    
    document.getElementById("section-home").classList.add("active");
    document.getElementById("section-library").classList.remove("active");
  } else if (sectionId === "library") {
    navHome.classList.remove("active");
    navLibrary.classList.add("active");
    
    document.getElementById("section-home").classList.remove("active");
    document.getElementById("section-library").classList.add("active");
    
    renderLibrary();
  }
  
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// 5. USER MOOD CARD SELECTION (Step 1)
function toggleMood(cardElement) {
  const mood = cardElement.getAttribute("data-mood");
  
  if (cardElement.classList.contains("active")) {
    cardElement.classList.remove("active");
    selectedMoods = selectedMoods.filter(m => m !== mood);
  } else {
    cardElement.classList.add("active");
    selectedMoods.push(mood);
  }
  
  if (selectedMoods.length > 0) {
    document.getElementById("alert-msg").classList.remove("show");
  }
}

// 6. RECOMMENDATION CUBIC FILTERING (Step 2)
function getRecommendations() {
  const alertMsg = document.getElementById("alert-msg");
  const btnRecommend = document.getElementById("btn-recommend");
  const resultsSection = document.getElementById("results-section");
  const songListContainer = document.getElementById("song-list");
  const resultsCount = document.getElementById("results-count");
  const vinylElement = document.getElementById("hero-vinyl");
  
  if (selectedMoods.length === 0) {
    alertMsg.classList.add("show");
    
    btnRecommend.style.animation = "none";
    setTimeout(() => {
      btnRecommend.style.animation = "bounce 0.4s ease";
    }, 10);
    return;
  }
  
  alertMsg.classList.remove("show");
  
  const btnText = btnRecommend.querySelector(".btn-text");
  const btnLoader = btnRecommend.querySelector(".btn-loader");
  
  btnRecommend.disabled = true;
  btnText.style.display = "none";
  btnLoader.style.display = "inline-flex";
  
  if (vinylElement) {
    vinylElement.style.animation = "spin 2s linear infinite";
  }
  
  setTimeout(() => {
    btnRecommend.disabled = false;
    btnText.style.display = "inline";
    btnLoader.style.display = "none";
    if (vinylElement) {
      vinylElement.style.animation = "spin 12s linear infinite";
    }
    
    let matchedSongs = SONGS.filter(song => {
      return song.tags.some(tag => selectedMoods.includes(tag));
    });
    
    matchedSongs.sort((a, b) => {
      const matchCountA = a.tags.filter(t => selectedMoods.includes(t)).length;
      const matchCountB = b.tags.filter(t => selectedMoods.includes(t)).length;
      if (matchCountA !== matchCountB) {
        return matchCountB - matchCountA;
      }
      return a.id - b.id;
    });
    
    resultsCount.textContent = `총 ${matchedSongs.length}곡 매칭됨`;
    
    if (matchedSongs.length === 0) {
      songListContainer.innerHTML = `
        <div style="text-align: center; padding: 40px; color: var(--text-muted); font-weight: 500;">
          어라? 매칭되는 곡이 없어요. 다른 태그를 선택해 보세요! 🎵
        </div>
      `;
    } else {
      songListContainer.innerHTML = matchedSongs.map(song => renderSongCard(song, 'recommend')).join('');
    }
    
    resultsSection.style.display = "block";
    
    setTimeout(() => {
      resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
    
  }, 1000);
}

function renderSongCard(song, type) {
  const isAdded = libraryIds.includes(song.id);
  const actionButton = type === 'recommend' 
    ? `<button class="btn-action btn-add ${isAdded ? 'in-library' : ''}" onclick="toggleLibrary(${song.id})" title="${isAdded ? '보관함에서 제거' : '보관함에 추가'}">♥</button>`
    : `<button class="btn-action btn-delete" onclick="removeFromLibrary(${song.id})" title="보관함에서 삭제">✕</button>`;
    
  return `
    <div class="song-card" data-id="${song.id}">
      <div class="song-info-wrap">
        <div class="song-cover-wrap">
          <img src="${song.cover}" alt="${song.title} 앨범 커버" class="song-cover" loading="lazy" />
        </div>
        <div class="song-details">
          <div class="song-meta">
            <span class="song-artist">${song.artist}</span>
            <div class="song-tags">
              ${song.tags.map(t => `<span class="song-tag">${t}</span>`).join('')}
            </div>
          </div>
          <div class="song-title-row">
            <h3 class="song-title">${song.title}</h3>
          </div>
        </div>
      </div>
      <div class="song-actions">
        <button class="btn-action btn-story" onclick="openStory(${song.id})" title="비하인드 스토리">?</button>
        ${actionButton}
      </div>
    </div>
  `;
}

// 7. MY LIBRARY STORAGE & CRUD (Step 3)
function updateLibraryBadge() {
  const badge = document.getElementById("library-badge");
  if (badge) {
    badge.textContent = libraryIds.length;
    badge.style.transform = "scale(1.3)";
    setTimeout(() => {
      badge.style.transform = "scale(1)";
    }, 200);
  }
}

function saveLibraryToStorage() {
  localStorage.setItem("moodify_library", JSON.stringify(libraryIds));
  updateLibraryBadge();
}

function toggleLibrary(songId) {
  const index = libraryIds.indexOf(songId);
  const song = SONGS.find(s => s.id === songId);
  
  if (index > -1) {
    libraryIds.splice(index, 1);
    showToast(`💔 '${song.title}' 보관함에서 삭제되었습니다.`);
  } else {
    libraryIds.push(songId);
    showToast(`💖 '${song.title}' 내 보관함에 담겼습니다!`);
  }
  
  saveLibraryToStorage();
  updateSongCardStates();
}

function removeFromLibrary(songId) {
  const song = SONGS.find(s => s.id === songId);
  libraryIds = libraryIds.filter(id => id !== songId);
  
  showToast(`💔 '${song ? song.title : '곡'}' 보관함에서 삭제되었습니다.`);
  saveLibraryToStorage();
  renderLibrary();
}

function clearLibrary() {
  if (libraryIds.length === 0) {
    showToast("🧹 이미 보관함이 비어있습니다.");
    return;
  }
  
  if (confirm("정말로 내 보관함의 모든 음악을 지우시겠습니까?")) {
    libraryIds = [];
    saveLibraryToStorage();
    renderLibrary();
    showToast("🧹 보관함의 모든 음악이 삭제되었습니다.");
  }
}

function renderLibrary() {
  const libraryListContainer = document.getElementById("library-list");
  const libraryEmpty = document.getElementById("library-empty");
  const btnClear = document.getElementById("btn-clear");
  
  const savedSongs = SONGS.filter(song => libraryIds.includes(song.id));
  
  if (savedSongs.length === 0) {
    libraryEmpty.classList.add("show");
    libraryListContainer.innerHTML = "";
    if (btnClear) btnClear.style.display = "none";
  } else {
    libraryEmpty.classList.remove("show");
    libraryListContainer.innerHTML = savedSongs.map(song => renderSongCard(song, 'library')).join('');
    if (btnClear) btnClear.style.display = "block";
  }
}

function updateSongCardStates() {
  const recommendList = document.getElementById("song-list");
  if (!recommendList) return;
  
  const songCards = recommendList.querySelectorAll(".song-card");
  songCards.forEach(card => {
    const songId = parseInt(card.getAttribute("data-id"));
    const btnAdd = card.querySelector(".btn-add");
    
    if (btnAdd) {
      const isAdded = libraryIds.includes(songId);
      if (isAdded) {
        btnAdd.classList.add("in-library");
        btnAdd.title = "보관함에서 제거";
      } else {
        btnAdd.classList.remove("in-library");
        btnAdd.title = "보관함에 추가";
      }
    }
  });
}

// 8. BEHIND STORY MODAL POPUP (Step 4)
function openStory(songId) {
  const song = SONGS.find(s => s.id === songId);
  if (!song) return;
  
  document.getElementById("modal-art").innerHTML = `<img src="${song.cover}" alt="${song.title} 앨범 커버" />`;
  document.getElementById("modal-tag").textContent = song.tags.map(t => `#${t}`).join(' ');
  document.getElementById("modal-title").textContent = song.title;
  document.getElementById("modal-artist").textContent = song.artist;
  document.getElementById("modal-story").textContent = song.story;
  document.getElementById("modal-lyrics").textContent = song.lyrics;
  
  const overlay = document.getElementById("modal-overlay");
  overlay.classList.add("show");
  
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const overlay = document.getElementById("modal-overlay");
  if (overlay) {
    overlay.classList.remove("show");
  }
  document.body.style.overflow = "";
}

// 9. TOAST MANAGER
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  
  toast.textContent = message;
  toast.classList.add("show");
  
  if (toastTimeout) {
    clearTimeout(toastTimeout);
  }
  
  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}
