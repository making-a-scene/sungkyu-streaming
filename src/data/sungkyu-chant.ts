// Write one lyric per line. An empty line separates verses.
// Open with << (sing), [[ (cheer), or {{ (sing along with the lead).
// Close with >>, ]], or }} to end the color before the end of the line.
const lyrics = ([text]: TemplateStringsArray): string[] =>
  text.slice(1, -1).split("\n");

const chantData = [
  {
    title: "60초",
    is_fanchat: true,
    is_chorus: true,
    aliases: ["60초", "육십초"],
    youtube_url: "https://youtu.be/LCn9TXyzZP8",
    chant: lyrics`
    종종 걸어오다 멈춰
    두리번대다가 너와 마주친 <<시선!>>
    황급히 고개를 돌려
    발 끝만 보다가 천천히 올려봐

    {{커지는 눈 조금씩 벌어지는 입술}}
    [[어나더미! 김성규!]]
    {{내 심장이 귓가를 울려}}

    {{60초면 충분한}} <<story>>
    {{내 맘으로 넌 들어왔어}}
    {{난 의심치 않아}}
    {{날 가져간걸}}
    {{짧지 않은 time}}
    <<넌 그런 사람>>
    {{내겐 충분한}} <<story>>
    {{이유 따위 난 필요 없어}}
    {{날 설레게 했고 널 찾게 했어}}
    {{처음의 그 time}}

    너의 목소리가 끊겨
    천천히 차올라 흘러 넘치는 <<눈물!>>
    가슴으로 너를 안고
    한참을 있다가 서서히 떼어내 [[육!십!초!]]

    {{멍한 눈빛 할 말을 잃은 내 두 입술}}
    [[또 다른 너! 김성규!]]
    {{니 한숨에 심장이 멈춰}}

    {{60초로 충분한}} <<story>>
    {{내 삶에서 넌 사라졌어}}
    {{널 잡지 않았어}}
    {{니 맘을 본 건}}
    {{짧지 않은 time}}
    <<넌 그런 사람>>
    {{네겐 충분한}} <<story>>
    {{선명하게 넌 전해졌어}}
    {{넌 아프다 했고 난 보내줬어}}
    {{마지막 그 time}}

    <<(내 두 개의 story)>> {{뜨겁고도}} <<(story)>>
    {{차가운 time}} <<(with U)>>
    {{둘 다 니가 준 기억들}}
    <<(내 두 개의 story)>> {{같은 시간 다른 너}}
    내 양 날의 기억

    60초면 충분한 <<story>>
    내 맘으로 넌 들어왔어
    {{난 의심치 않아}}
    {{날 가져간걸}}
    {{짧지 않은 time}}
    <<넌 그런 사람>>
    {{내겐 충분한}} <<story>>
    {{내 삶에서 넌 사라졌어}}
    {{널 잡지 않았어 니 맘을 본걸}}
    {{짧지 않은 time}}
`,
    releaseDate: "2012-11-19",
  },
  {
    title: "Shine",
    is_fanchat: false,
    aliases: ["샤인", "Shine"],
    youtube_url: "https://youtu.be/kEHd23cD4Ow",
    chant: lyrics`
    늘 항상 이 맘 때쯤엔
    니가 내게 했던 그 말이 떠올라
    언젠가 오랜 시간이 지나
    우리 함께가 아니더라도
    눈부실 정도로 아름다운
    지금 이 순간을 꼭 기억해줘
    모든게 희미해져 가도
    이 순간만큼은 꼭 잊지 말고 선명히

    {{나의 손을 꼭 잡고}}
    {{조용히 입을 맞추던}}
    {{너의 모습을 기억해}}
    {{I miss you oh yes I do}}

    {{나의 발등에 올라}}
    {{사랑을 속삭여주던}}
    {{너의 눈빛을 기억해}}
    {{I miss you oh I still do}}

    늘 항상 이 계절이 오면
    너와 나의 마지막 즈음이 떠올라
    모든게 멀어지고 또 그 어떤 것도
    돌이킬 수가 없었던
    눈부시게 빛나던 순간들엔
    어느새 어두운 그늘지고
    지켜질 수 없었던 약속들만
    힘없이 부서지고 있던 그때
    하지만 난

    {{나의 손을 꼭 잡고}}
    {{조용히 입을 맞추던}}
    {{너의 모습을 기억해}}
    {{I miss you oh yes I do}}

    {{나의 발등에 올라}}
    {{사랑을 속삭여주던}}
    {{너의 눈빛을 기억해}}
    {{I miss you oh I still do}}

    너의 목소리 너의 그 눈빛
    내게 와서 머물러주던 너의 손길
    그 어떤 것도 잊질 못해
    마치 손을 내밀면 닿을 듯 선명해

    너의 숨소리 너의 그 손짓
    나를 따뜻하게 감싸주던 그 손길
    그 어떤 것도 잊질 못해
    마치 손을 내밀면 닿을 듯 선명해

    (*2026부산록페스티벌 편곡 ver. 후렴 떼창)
    {{I miss you}}
    {{I miss you}}
    {{I miss you}}
    {{I miss you}}
    {{Oh I miss you}}

    {{I miss you}}
    {{I miss you}}
    {{I miss you}}
    {{Oh I miss you}}

    {{I miss you}}
    {{I miss you}}
    {{I miss you}}
    {{Oh I miss you}}

    {{I miss you}}
    {{I miss you}}
    {{I miss you}}
    {{Oh I miss you}}

    {{I miss you}}
    {{I miss you}}
    {{I miss you}}
    {{Oh I miss you}}
`,
    releaseDate: "2012-11-19",
  },
  {
    title: "너여야만 해",
    is_fanchat: false,
    aliases: ["너여야만 해", "너여야만해"],
    youtube_url: "https://youtu.be/_ZX1mQqg0TQ",
    chant: lyrics`
    I want you back
    난 네가 없으면
    가슴이 턱 막혀서 숨을 쉴 수가 없어
    I want you back
    네가 없는 내 모습
    상상해본 적 없고
    원해 본 적도 없어

    {{너여야만 해}}
    {{타오른 내 심장은}}
    {{아니면 안돼}}
    {{내 질문의 대답은}}
    갈색 머리부터
    하얀 발끝까지
    내 것이어야 해

    I want you back
    난 네가 없으면
    우두커니 멈춰서
    움직일 수가 없어
    I want you back
    네가 없는 내 모습
    맹세코 단 한번도
    생각해 본 적 없어

    {{너여야만 해}}
    {{타오른 내 심장은}}
    {{아니면 안돼}}
    {{내 질문의 대답은}}
    갈색 머리부터
    하얀 발끝까지
    내 것이어야 해

    모두 다 돌아서려 할 때마다
    얼어붙어 발걸음이
    외면하려 귀를 막아도
    계속 들려 그 목소리
    Cuz I belong to you
    And I wish you belong to me

    너여야만 해
    네가 아니면 안돼
    나의 순간부터
    영원까지 전부
    너이길 바래
    그러길 바래

    {{너여야만 해}}
    {{타오른 내 심장은}}
    {{네가 아니면 안돼}}
    {{내 질문의 대답은}}
    내 모든 기쁨도
    내 모든 슬픔도
    너이길 바래 그러길 바래

    너여야만 해

    {{I want you back}}
    {{Yes I want you back, girl}}

    {{I want you back}}
    {{Yes I want you back, girl}}

    {{I want you back}}
    {{Yes I want you back, girl}}
`,
    releaseDate: "2015-05-11",
  },
  {
    title: "Kontrol",
    is_fanchat: true,
    aliases: ["컨트롤", "Kontrol"],
    youtube_url: "https://youtu.be/-BdqWkkDFxs",
    chant: lyrics`
    아파하는 건 내가
    다 알아서 할 테니까 [[김성규!]]
    대신 이거 하나만 내게 약속해줘
    딱 하나만 약속해줘

    너의 그 자린 항상 늘 그대로일 테니까 [[김성규!]]
    혹시라도 내가 다시 그리워지면
    아무런 걱정하지 말고 다시 내게로 <<오 오 오>>

    돌아와줘 <<오 오 오>>
    하루하루 이렇게 <<오 오 오>>
    눈물로 하염없이
    너를 기다리는 나에게로 <<오 오 오>>
    돌아와줘 <<오 오 오>>
    끝이 없는 내 안에 <<오 오 오>>
    기다림 멈출 수 있는 건
    오직 그대밖에 없어

    기다리는 건 내가
    다 알아서 할 테니까 [[김성규!]]
    대신 이거 하나만 꼭 기억해줘
    딱 하나만 기억해줘

    내 어깨는 항상 널 위해 비워놓을 테니까 [[김성규!]]
    언제라도 내가 다시 필요해지면
    아무런 걱정하지 말고 다시 내게로 <<오 오 오>>

    {{돌아와줘}} <<오 오 오>>
    하루하루 이렇게 <<오 오 오>>
    눈물로 하염없이
    너를 기다리는 나에게로 <<오 오 오>>
    {{돌아와줘}} <<오 오 오>>
    {{끝이 없는 내 안에}} <<오 오 오>>
    {{기다림 멈출 수 있는 건}}
    {{오직 그대밖에 없어}}

    아무것도 묻지 않을게
    나 혼자 여기 이렇게
    남겨두고 왜 떠났었냐고
    왜 그랬었냐고
    그런 게 다 뭐가 중요해
    난 너만 곁에 있으면 돼
    정말이지 난 그거 하나면 돼 <<오 오 오>>

    돌아와줘 <<오 오 오>>
    하루하루 이렇게 <<오 오 오>>
    눈물로 하염없이
    너를 기다리는 나에게로 <<오 오 오>>
    돌아와줘 <<오 오 오>>
    끝이 없는 내 안의 <<오 오 오>>
    이 기다림을 멈출 수 있는 건
    오직 그대밖에 없어

    돌아와줘
    내겐 너밖에 없어

    하루하루 이렇게
    내 마음 속엔 늘 항상 너밖에 없어
    `,
    releaseDate: "2015-05-11",
  },
  {
    title: "Daydream",
    is_fanchat: false,
    aliases: ["데이드림", "Daydream"],
    youtube_url: "https://youtu.be/Gfcgf7Z1Yv0",
    chant: lyrics`
    나의 머릿속은 온통
    너에 대한 생각으로 가득해
    나의 마음속은 온통
    널 향한 그리움으로 가득해

    {{지금 당장이라도 널}}
    {{향해 달려가고 싶어}}
    {{나의 두 눈 속에 너를}}
    {{가득 담고 싶어}}
    {{지금 당장이라도 널}}
    {{향해 달려가고 싶어}}
    {{너의 그 입술에 나의}}
    {{입 맞추고 싶어}}

    할 수만 있다면
    내 전부를 주고 싶어
    할 수만 있다면
    내 모든 일상을 너로
    가득 채우고 싶어

    하루에도 수백 번씩
    너의 일상과 안부가 궁금해
    함께 듣던 음악들이 널
    향한 나의 그리움을 대신해

    지금 당장이라도 널
    향해 달려가고 싶어
    해가 지고 뜰 때까지
    옆에 있고 싶어
    한 계절에 피고지는
    꽃잎이 아른거리는
    사진 속의 그 거리를
    함께 걷고 싶어

    {{할 수만 있다면}}
    내 전부를 주고 싶어
    {{할 수만 있다면}}
    내 모든 일상을
    너로 가득 채우고 싶어

    할 수만 있다면
    널 위해 할 수 없는 게 없는데
    해선 안 될 것은
    쉽게 하던 난데 이건 잘 안돼
    할 수만 있다면
    두 발은 너를 향해 이미
    이 두 팔은 널 품 안에 이미
    그리움을 앞장서 눈 앞에 이미
    망설임의 순간은 다시 널 위해
    그리던 무한대 이미
    My heart is tellin’ me it’s easy
    내 몸이 나를 어려워해
    세상에서 가장 쉬운 일이
    사실 나에겐 늘 어려웠네

    {{You’re so far away}}

    {{할 수만 있다면}}
    (이미 널 향해)
    {{내 전부를 주고 싶어}}
    (But you’re so, so far away)
    {{할 수만 있다면}}
    (이미 널 내 품 안에)
    {{내 모든 일상을}}
    {{너로 가득 채우고 싶어}}

    지금 당장이라도
    널 향해 달려가고 싶어
    나의 두 눈 속에
    너를 가득 담고 싶어
    지금 당장이라도
    널 향해 달려가고 싶어
    너의 그 입술에
    나의 입 맞추고 싶어
    `,
    releaseDate: "2015-05-11",
  },
  {
    title: "답가",
    is_fanchat: false,
    aliases: ["답가"],
    youtube_url: "https://youtu.be/llf2EoAHyRs",
    chant: lyrics`
    왜 이렇게 항상 후회만
    늘 똑같은 실수를 반복하는지
    고맙다는 말 미안하단 말 하고 싶은데
    외롭다는 말 힘들다는 말 그런 말들만
    많은 게 변했고 또 변해가겠지만
    널 향한 이 맘은 잡아둘게
    그 누구보다 널 아껴주고
    네가 슬퍼지려 할 땐 그 땐 내가
    널 웃게 해줄게
    널 웃게 해줄게

    <<미안해하지 말아요>>
    <<네가 있어 난 너무 행복해>>
    <<사랑한단 말 지켜준단 말 하지 않아도 돼>>
    <<날 아끼는 맘 생각하는 맘 그걸로 충분해 >>
    <<시간은 흐르고 또 흘러가겠지만>>
    <<널 위한 이 맘은 잡아둘게>>
    <<그 누구보다 널 이해하고 >>
    <<네가 슬퍼지려 할 땐 그땐 내가>>
    <<널 웃게 해줄게>>
    <<널 웃게 해줄게>>
    `,
    releaseDate: "2015-05-11",
  },
  {
    title: "머물러줘",
    is_fanchat: false,
    youtube_url: "https://youtu.be/Q-wsp0ZXBi4",
    aliases: ["머물러줘", "머물러 줘"],
    chant: lyrics`
    언젠가부터 힘에 겨워질 때마다
    눈에 눈물이 맺힐 때마다
    난 너를 떠올려
    가끔씩 너를 잊어보는 건 어떨까
    그런 생각도 해보지만 난
    역시 너와 함께 있을 때가 좋아

    {{움직이지 마}}
    내 곁에 머물러줘
    {{돌아보지 마}}
    늘 나만 바라봐 줘
    나의 이 삶을 모든 시간을
    전부 너로 가득 채워줘

    언젠가부터 난 무척이나 흔들려
    자꾸 너를 원망하게 되고
    또 널 미워하게 돼
    가끔씩 너를 지워보는 건 어떨까
    그런 생각도 해보지만 난
    역시 너와 함께 있을 때가 좋아

    {{움직이지 마}}
    내 곁에 머물러줘
    {{돌아보지 마}}
    늘 나만 바라봐 줘
    나의 이 삶을 모든 시간을
    전부 너로 가득 채워줘

    {{세상 모두가}}
    날 비웃고 외면해도
    {{하늘이 모두}}
    무너져 내린대도
    넌 늘 내 곁에 항상 나의 옆에
    이 두 손을 꼭 잡아줘

    너를 처음 만난 날을 기억해
    세상 끝에 버려진 나에게
    따뜻한 손길을 건네주던 너를 아직도
    난 기억해

    {{움직이지 마}}
    내 곁에 머물러줘
    {{돌아보지 마}}
    늘 나만 바라봐 줘
    나의 이 삶을 모든 시간을
    전부 너로 가득 채워줘

    {{세상 모두가}}
    날 비웃고 외면해도
    {{하늘이 모두}}
    무너져 내린대도
    넌 늘 내 곁에 항상 나의 옆에
    이 두 손을 꼭 잡아줘
    내 손을 잡아줘

    <<I WANT YOU TO BE ALWAYS BY MY SIDE>> X 8
    `,
    releaseDate: "2018-02-26",
  },
  {
    title: "True Love",
    is_fanchat: false,
    aliases: ["트루럽", "트루러브"],
    youtube_url: "https://youtu.be/Yz7jm4XJ74E",
    chant: lyrics`
    솔직히
    사실대로 다 얘기할게
    처음 본 그날 그 순간부터 지금 이 순간까지
    한순간도 일분 일초도
    너를 사랑하지 않은 적 없어
    {{이름만 들어도 미소가 흐르고}}
    {{보기만 해도 심장이 터질듯해}}
    {{믿기 힘들겠지만 다 사실인 걸}}
    {{이 모든 게}}

    {{OH IT’S TRUE LOVE}}
    {{내 맘을 믿어줘}}
    {{YEAH IT’S TRUE LOVE}}
    {{이 맘을 받아줘}}
    {{TAKE MY LOVE LOVE LOVE}}
    {{계속 모른 척 감춰놓기엔}}
    {{널 향한 내 이 마음이 너무 커}}

    얘기한 김에
    조금 더 말해볼게
    네가 힘들 때마다 늘 습관처럼 항상 했던 말
    나 같은 친구가 있어서 정말 다행이라는 그 말
    {{사실 네가 그렇게 말할 때마다}}
    {{나는 점점 더 외로워진단 말이야}}
    {{내 마음은 그런 게 아니란 말이야}}
    {{이 모든 건}}

    {{OH IT’S TRUE LOVE}}
    {{내 맘을 믿어줘}}
    {{YEAH IT’S TRUE LOVE}}
    {{이 맘을 받아줘}}
    {{TAKE MY LOVE LOVE LOVE}}
    {{계속 모른 척 감춰놓기엔}}
    {{널 향한 내 이 마음이 너무 커}}

    너의 외로움이 나를 더 작아지게 해
    반쪽뿐인 나의 이 위로가
    온전히 널 안을 수 있게

    {{OH IT’S TRUE LOVE}}
    {{내 맘을 믿어줘}}
    {{YEAH IT’S TRUE LOVE}}
    {{이 맘을 받아줘}}
    {{TAKE MY LOVE LOVE LOVE}}
    {{계속 모른 척 감춰놓기엔}}
    {{널 향한 내 이 마음이 너무 커}}

    {{TRUE LOVE}}
    {{TRUE LOVE}}

    {{TAKE MY LOVE LOVE LOVE}}
    {{계속 모른 척 감춰놓기엔}}
    {{널 향한 내 이 마음이 너무 커}}
    `,
    releaseDate: "2018-02-26",
  },
  {
    title: "끌림",
    is_fanchat: true,
    aliases: ["끌림"],
    youtube_url: "https://youtu.be/qZGJPF63pFU",
    chant: lyrics`
    우리 분명 같은 하늘
    아래 살고 있는 거 맞지? [[맞지!]]
    마음만 먹으면 언제든지
    {{만나질 수 있는 거 맞지?}} [[맞지!]]

    사무치게 네가 그리워
    뜬눈으로 밤을 새워
    아침이 오는 그 소리에
    정신 차려 보면

    내 맘은 또 <<오 오 오>>
    너에게로 <<오 오 오>>
    달려가고 <<오 오 오>>
    있어

    {{우리 분명 같은 하늘}}
    {{아래 살고 있는 거 맞지?}} [[맞지!]]
    {{마음만 먹으면 언제든지}}
    {{만나질 수 있는 거 맞지?}} [[맞지!]]

    소름 끼칠 만큼 그리워
    나도 내가 왜 이러는지
    이유라도 좀 알고 싶어
    이런 와중에도

    내 맘은 또 <<오 오 오>>
    너에게로 <<오 오 오>>
    달려가고 <<오 오 오>>
    있어

    한순간도 <<오 오 오>>
    너에게서 <<오 오 오>>
    자유로워 <<오 오 오>>
    질 수가 없어
    그럴 수 없어

    내 마음은 또
    너에게로

    이 순간도 <<오 오 오>>
    너에게로 <<오 오 오>>
    달려가고 <<오 오 오>>
    있어

    단 일분도 <<오 오 오>>
    너에게서 <<오 오 오>>
    자유로워 <<오 오 오>>
    질 수가 없어
    그럴 수 없어
    `,
    releaseDate: "2018-02-26",
  },
  {
    title: "Sentimental",
    is_fanchat: false,
    aliases: ["센티멘탈", "Sentimental"],
    youtube_url: "https://youtu.be/qzhgOlv8LRQ",
    chant: lyrics`
    너를 첨 본 순간 그날 이후로
    머릿속이 뭔가 엄청 복잡해
    이러면 안 되는데
    아무것도 손에 잡히질 않고 어지러워
    이런 내 모습이 나도 낯설어
    하루 온종일 기다림의 연속
    {{아무 일도 없는데}}
    {{기분이 왔다 갔다}}
    센치하단 게 이런 건가 싶어
    {{오늘 하루는 어땠어?}}
    {{날씨가 꽤나 괜찮았어}}
    {{사람들이 다}}
    {{놀러 가고 싶다고}}
    {{그러더라}}
    나의 하루는 좀 그랬어
    온통 네 생각뿐이었고
    어딜 가도
    두리번거리기만
    하고 있을 뿐이었어
    특별히 약속 한 것도 아닌데
    하루 온종일 연락만 기다려
    이러면 안 되는데
    뭐를 해도 마음에 들어오질 않고 슬퍼
    이런 내 모습이 나도 낯설어
    석양만 봐도 눈물 날 것 같고
    아무 일도 없는데
    괜히 외로운 것 같고
    센치해진단 게 뭔지 알 듯해
    {{오늘 하루는 어땠어?}}
    {{날씨가 꽤나 괜찮았어}}
    {{사람들이 다}}
    {{놀러 가고 싶다고}}
    {{그러더라}}
    나의 하루는 좀 그랬어
    온통 네 생각뿐이었고
    어디를 가도
    두리번거리기만
    하고 있을 뿐이었어
    {{어딜 가도}} 그리움의 연속일 뿐
    {{난 어딜 가도}} 네 생각만 가득할 뿐
    오늘 하루는 어땠어?
    내가 보고 싶진 않았어?
    사람들이 다
    연애하고 싶다고
    그러더라
    나의 하루는 좀 그랬어
    온통 네 생각뿐이었고
    어딜 가도
    두리번거리기만
    하고 있을 뿐이었어
    {{어딜 가도}} 그리움의 연속일 뿐
    {{난 어딜 가도}} 네 생각만 가득할 뿐
    {{어딜 가도}} 그리움의 연속일 뿐
    {{난 어딜 가도}} 네 생각만 가득할 뿐
    `,
    releaseDate: "2018-02-26",
  },
  {
    title: "DIVIN'",
    is_fanchat: false,
    aliases: ["다이빈", "DIVIN"],
    youtube_url: "https://youtu.be/nNcEfqqr3uQ",
    chant: lyrics`
    헤엄치고 있어 어디론가
    가도 가도 끝이 안 보여
    모르겠어 보이지 않는 너의 생각
    네가 그려놓은 원 안에 나

    숨이 막힐 듯 차올라 턱 끝까지
    왜 가만히 보고 있어
    뜸 들이지 말고 그냥 날 구해줘
    이제는 손 내밀어줘

    {{허우적대고 있는 중}}
    {{너의 두 눈 속에서}}
    {{너란 바닷속으로 DIVIN' DIVIN'}} 
    {{발버둥을 치는 중}}
    {{빠져나오려 해봐도}}
    {{네게 깊게 더 깊게 DIVIN' DIVIN'}} 
    {{DIVIN'}}

    설레는 네 눈빛 긴장되는 분위기
    나만 느낀 거였나 봐
    {{모르겠어 잡히지 않는 네 맘}}
    {{갈 곳 잃어버린 채 SURFIN'}}

    이미 다 알고 있었어 처음부터
    널 피할 수 없다는 걸
    {{뜸 들이지 말고 그냥 날 구해줘}}
    {{이제는 내 옆에 와줘}}

    허우적대고 있는 중
    너의 두 눈 속에서
    너란 바닷속으로 {{DIVIN' DIVIN'}} 
    발버둥을 치는 중 
    빠져나오려 해봐도
    네게 깊게 더 깊게 {{DIVIN' DIVIN'}}
    {{DIVIN'}}

    {{네 그림 속에 난 대체 뭔데}}
    {{이제 나 떠날래}}
    이렇게 노력했지만 NO WAY
    너의 미소만 보면 다시 난

    {{허우적대고 있는 중}}
    {{너의 두 눈 속에서}}
    {{너란 바닷속으로 DIVIN' DIVIN'}}
    {{발버둥을 치는 중}}
    {{빠져나오려 해봐도}}
    {{네게 깊게 더 깊게 DIVIN' DIVIN'}}
    {{DIVIN'}}
    `,
    releaseDate: "2020-12-14",
  },
  {
    title: "Climax",
    is_fanchat: false,
    aliases: ["클막", "클라이막스"],
    youtube_url: "https://youtu.be/OoXqnXrJBjk",
    chant: lyrics`
    Turn Off The Lights 막이 내리고
    고요한 Time 숨을 고르네
    {{Oh 나}}
    <<Oh Now>>

    Turn On The Lights 막이 오르고
    또 다른 Time 변한 건 없지
    {{Oh 나}}
    <<I'm Down>>

    {{I Can See 끝없는 오해}}
    {{And I Can Feel 불안한 너}}
    {{Never Change 나 처음처럼}}
    {{아직 뜨겁고 난 여전히 반짝여}}
    {{I Don't Care 누가 뭐라건}}
    {{And I Don't Stop 여기 이 노래}}
    {{Up And Down Like 파도처럼}}
    {{아직 멀었어 내 노래에 Climax}}
    {{멈추지 않을게 날 빛내준 널 위해}}
    {{아직 멀었어 내 노래에 Climax}}

    불안해 가끔 하루하루가
    끝이 올까 봐 너 지칠까 봐
    그러다 어느 날 깨달았어
    {{다 의미 없단 걸}}
    바빴어 나 끝없이
    꿈을 꾸느라 Yeah Yeah
    우린 많은 걸 이미
    이뤘지 Oh 잊지 마
    {{시간은 빠르지만}}
    {{선명하게 우린 남을 테니까}}

    {{I Can See 끝없는 오해}}
    {{And I Can Feel 불안한 너}}
    {{Never Change 나 처음처럼}}
    {{아직 뜨겁고 난 여전히 반짝여}}
    {{I Don't Care 누가 뭐라건}}
    {{And I Don't Stop 여기 이 노래}}
    {{Up And Down Like 파도처럼}}
    {{아직 멀었어 내 노래에 Climax}}
    {{멈추지 않을게 날 빛내준 널 위해}}
    {{아직 멀었어 내 노래에 Climax}}
    {{난 여기 있어 처음 그때에 나처럼}}
    {{아직 멀었어 내 노래에 Climax}}
`,
    releaseDate: "2020-12-14",
  },
  {
    title: "HUSH",
    is_fanchat: false,
    aliases: ["허쉬", "HUSH"],
    youtube_url: "https://youtu.be/FoEKdWGLhTM",
    chant: lyrics`
    {{가끔 우릴 보면 말야}}
    {{쓸데없이 말이 많아}}
    {{표현엔 참 서툰데}}
    {{함께 있는 것만으로}}
    {{감당이 안 될 정도로}}
    {{넘칠 만큼 충분한데}}
    {{Oh Baby Hush Hush}}
    {{말하지 않아도 다}} <<(Hush Hush)>>
    {{느낄 수 있으니까}}
    {{그냥 내게로 와 내가}}
    {{꼭 안아 줄 테니까}}

    {{가끔 우릴 보면 말야}}
    {{모든 걸 다 설명하려}}
    {{노력하는 것 같아}}
    {{사실 이게 그렇잖아}}
    {{서로가 눈빛만 봐도}}
    {{전부 다 알 수 있잖아}}
    {{Oh Baby Hush Hush}}
    {{말하지 않아도 다}} <<(Hush Hush)>>
    {{느낄 수 있으니까}}
    {{그냥 내게로 와 내가}}
    {{꼭 안아 줄 테니까}}

    때론 수백 마디 말보단
    한 번의 입맞춤이면 돼
    어차피 설명할 수조차도 없을테니

    {{굳이 애써 다 말로 할 필요가 없잖아}}
    {{우린 서로의 심장 소리가 들리잖아}}
    {{그냥 내게로 와 내가}}
    {{꼭 안아 줄 테니까}}
    {{Oh Baby Hush Hush}}
    {{말하지 않아도 다}} <<(Hush Hush)>>
    {{느낄 수 있으니까}}
    <<(다 알고 있으니까)>>
    {{그냥 내게로 와 내가}}
    <<(뼈가 으스러질 만큼 널)>>
    {{꼭 안아 줄 테니까}}

    {{I know I know I know that}}
    {{You know you know it too}}
    {{I know I know I know that}}
    {{You know you know it too}}
    너도 알고 있잖아 다
    그냥 내게로 와 내가
    <<꼭 안아 줄 테니까>>
    `,
    releaseDate: "2021-03-29",
  },
  {
    title: "You",
    is_fanchat: false,
    aliases: ["유", "You"],
    youtube_url: "https://youtu.be/ExZydwXT3o0",
    chant: lyrics`
    생각해 보고 생각해봐도
    믿을 수 없는 그런 일들이 일어나기도 해
    나에겐 너란 사람이 그래
    이게 어떻게 표현이 안돼 좀 그렇긴 한데

    {{어떤 말도}}
    {{듣고 싶지가 않다가도}}
    {{네 목소리엔 녹아내려}}
    {{혼자 있고 싶을 때에도}}
    {{너만큼은 항상 그리워}}

    {{Don't say good bye}}
    오랫동안 내 옆에 있어줘요
    {{Don't say good bye}}
    가능하다면 영원까지도 난
    괜찮으니까 <<머물러줘요>>

    설명하려고 노력해봐도
    할 수가 없는 그런 일들이 가끔 있기도 해
    너무 힘들어
    다 포기하고 싶다가도
    너를 보면 금방이라도
    모든 게 다 괜찮아져
    세상이 아름다워 보여

    {{Don't say good bye}}
    오랫동안 내 옆에 있어줘요
    {{Don't say good bye}}
    가능하다면 영원까지도 난
    괜찮으니까 <<머물러줘요>>

    {{Don't say good bye}}
    오랫동안 내 옆에 있어줘요
    {{Don't say good bye}}
    가능하다면 영원도 괜찮아 난 Oh
    {{Don't say good bye}}
    그보다 더 길면 길수록 좋아
    난 괜찮으니까
    Don't say good bye
    존재하지 않는 그 시간만큼
    내 곁에서 <<머물러줘요>>
    `,
    releaseDate: "2021-03-29",
  },
  {
    title: "나의 하루",
    is_fanchat: false,
    aliases: [],
    youtube_url: "https://youtu.be/NUcuyf44V0c",
    chant: lyrics`
    {{Oh Oh}}
    {{스치듯이 지나가는}}
    {{순간 속에 평생을 담아버린 듯해}}
    {{마치 운명처럼}}
    {{그런 건 또 아닌데}}
    {{영화 속 한 장면처럼 아주 선명하게}}
    {{머릿속에 남겨져}}
    {{지워지질 않고}}
    {{눈을 떠도 감아도}}
    {{아른거리기만 해}}

    {{난 널 잊지 못할 것 같아}}
    {{계속 생각이 날 것 같아}}
    {{난 널 잊지 못할 것 같아}}
    {{맘대로 잘 안될 것 같아}}

    {{스치듯이 내게 머문}}
    {{그 눈빛이 내 전부를 주고 싶을 만큼}}
    {{너무 아름다워}}
    {{이러면 안 되는데}}
    {{영화 속 한 장면처럼 아주 선명하게}}
    {{머릿속에 남겨져}}
    {{지워지질 않고}}
    {{눈을 떠도 감아도 아른거리기만 해}}

    {{난 널 잊지 못할 것 같아}}
    {{계속 생각이 날 것 같아}}
    {{난 널 잊지 못할 것 같아}}
    {{맘대로 잘 안될 것 같아}}
    {{난 널 잊지 못할 것 같아}}
    {{계속 생각이 날 것 같아}}
    {{난 널 잊지 못할 것 같아}}
    {{시간이 멈춘 것만 같아}}

    {{몇 번 본 적도 없는 널}}
    {{그리다 보면}}
    {{어느새 또 하루가 져버려}}
    {{거리를 가득 메운 소음도}}
    {{내 방안 흐르는 적막함도}}
    {{모두 널 부르는 것만 같고}}
    {{너에게 갇혀버린 것 같아}}
    `,
    releaseDate: "2021-03-29",
  },
  {
    title: "Ready To Go",
    is_fanchat: false,
    aliases: ["레디투고"],
    youtube_url: "https://youtu.be/Kfvj5X3OopY",
    chant: lyrics`
    어릴 때 엄마가 내게 하셨던 말
    지나간 끼닌 다시 돌아 오지 않아
    셀 수 없을 만큼 많이도 걸렀지만
    아마 내 후회의 숫자 보다는 적을 걸
    후회도 돌아오지는 않네
    그래도 난
    {{Yes I'm ready to go 언제든}}
    {{Ready to go 어디든}}
    {{So let's go}}
    {{So let's go}} <<(오오오오오)>>
    {{I'm ready to go 언제든}}
    {{Ready to go 어디든}}
    {{So let's go}}
    {{So let's go}} <<(오오오오오)>>
    이젠 낯선 내가 될거야
    So let's go
    원래 나는 혼자 있는게 더 익숙해
    한심해 보여도 이게 나인 것 같아
    실망했다면 심심한 사과를 할게
    근데 이젠 내가 변해야 할 것만 같아
    {{Yes I'm ready to go 언제든}}
    {{Ready to go 어디든}}
    {{So let's go}}
    {{So let's go}} <<(오오오오오)>>
    {{I'm ready to go 언제든}}
    {{Ready to go 어디든}}
    {{So let's go}}
    {{So let's go}} <<(오오오오오)>>
    <<라라라라라라라라>>
    <<라라라라라라>>
    <<라라라라라라라라>>
    <<라라라라라라>>
    <<라라라라라라라라>>
    <<라라라라라라>>
    Yes I'm ready to go 언제든
    Ready to go 어디든
    So let's go
    So let's go
    Ready to go
    So let's go
    Ready to go
    So let's go
    Ready to go <<(라라라라라라라라)>>
    So let's go <<(라라라라라라)>>
    Ready to go <<(라라라라라라라라)>>
    So let's go <<(라라라라)>>
`,
    releaseDate: "2022-01-05",
  },
  {
    title: "Savior",
    is_fanchat: false,
    aliases: ["세이비어"],
    youtube_url: "https://youtu.be/o-cB3w7n8ww",
    chant: lyrics`
    저기 멀리로 달려줘 <<hoo hoo hoo>>
    혹시 절벽이라 해도 <<hoo hoo hoo>>
    더는 상관없을 것만 같은 기분이라면 믿어?
    나를 너로 물들여줘 <<hoo hoo hoo>>
    날 찾을 수 없다 해도 <<hoo hoo hoo>>
    정말 상관없어
    I just wanna be yours
    That's all That's all I need
    <<일렁이는 파도 속에>> 모든 걸 맡겨
    내 전부를 던져
    까마득한 나의 습관들을 지워
    다시 써내려도 좋아
    네 두 손으로
    <<oh 나의 Savior>>
    Kill me if you want <<우워어어어>>
    Cause all of me is yours <<우워어어어>>
    baby 너라면 whatever
    내 모든 걸 버리고
    날 잃어도 좋아
    You're my (savior)
    Call me what you want <<우워어어어>>
    Cause all of me is yours <<우워어어어>>
    네 품 안에 날 가둬
    영원을 약속해줘
    Wherever we are
    너만이 나의 savior
    너의 향기가 느껴져 너를 볼 수 없다 해도 <<hoo hoo>>
    {{기억 끝으로 나를 던져}}
    {{어디라도}}
    {{Wherever you are}}
    {{손을 잡아 이제 oh i oh i oh i}}
    <<일렁이는 파도 속에>> {{모든 걸 맡겨}}
    {{내 전부를 던져}}
    {{까마득한 나의 습관들을 지워}}
    {{다시 써내려도 좋아}}
    {{네 두 손으로}}
    <<oh 나의 savior>>
    Kill me if you want <<우워어어어>>
    Cause all of me is yours <<우워어어어>>
    너라면 whatever
    내 모든 걸 버리고
    날 잃어도 좋아
    Cause you're my love my savior
    {{Call me what you want}} <<우워어어어>>
    {{Cause all of me is yours}} <<우워어어어>>
    네 품 안에 날 가둬
    영원을 약속해줘
    Wherever we are
    너만이 나의 savior
    `,
    releaseDate: "2022-04-22",
  },
  {
    title: "안개",
    is_fanchat: false,
    aliases: ["안개"],
    youtube_url: "https://youtu.be/Yd8IiPSwVi8",
    chant: lyrics`
    그날의 우리의
    기억은 시간 따라 조금씩
    안개 속에 서서히
    흐려졌어
    (지금 눈앞에) {{다를 것 없는 이 길의 끝에}}
    (이 현실 속에) {{아주 우연히 만난 너를 보며}}
    (내 머릿속에) {{자연스레 추억들이}}
    <<다시 선명해져>>
    널 향해 걸어갈 때
    시간의 안갯속에
    찬란했던 우리가 보여
    우리의 세월 속에
    너 없는 시간들이
    스쳐
    이 짙은 안개 너머
    {{Just you are 내게로 와}}
    {{선명해 모든 게 다}}
    {{Just you are 그때처럼}}
    {{너야}}
    {{서로의 안개 너머}}
    넌 걸음마다 선명해져가
    마치 어제처럼 익숙한 순간
    날 보며 넌 어때
    왠지 같은 맘을 기대하는 나
    (지금 눈앞에) {{다를 것 없는 너의 모습에}}
    (이 현실 속에) {{오래 고요했었던 맘이 뛰어}}
    (내 머릿속에) {{널 찾아낸 추억들이}}
    <<다시 선명해져>>
    널 향해 걸어갈 때
    시간의 안갯속에
    찬란했던 우리가 보여
    우리의 세월 속에
    너 없는 시간들이
    다 스쳐
    이 짙은 안개 너머
    이 짙은 안개 사이로
    서로의 안개 사이로
    널 향해 걸어갈 때
    시간의 안갯속에
    찬란했던 우리가 보여
    우리의 세월 속에
    너 없는 시간들이
    스쳐
    이 짙은 안개 너머
    {{Just you are}}
    {{내게로 와}}
    {{선명해 모든 게 다}}
    {{Just you are 그때처럼}}
    {{너야}}
    {{서로의 안개 너머}}
    {{널 향해 다가설 때}}
    {{온전히 나를 향해}}
    {{웃고 있는 얼굴이 보여}}
    {{우리의 세월 속에}}
    {{너 없는 시간들이}}
    {{다 스쳐}}
    {{그 짙은 안개 사이로}}
    `,
    releaseDate: "2022-04-22",
  },
  {
    title: "꼭 (Like a dream)",
    is_fanchat: false,
    aliases: ["꼭", "Like a dream"],
    youtube_url: "https://youtu.be/vFBhGvCaY3o",
    chant: lyrics`
    없었어 두려움조차 무섭지
    않았어 눈감은 듯 어둠은
    눈뜨면 모든 게 새로워 oh 난
    비웃었어 걱정 따위 꿈꿀 수
    있었어 늘 내 곁엔
    꿈속의 꽃처럼
    날 보고 웃었어 oh 넌
    시간이 짙어지고
    내가 맞는 걸까? 바람에 흔들리고
    나조차 날 의심해
    괜찮아 난 괜찮아 너만 있으면
    흐렸던 날들도
    그래 이제야 선명해져 날 넌 <<깨웠어>>
    {{널 꼭 안아줄게}}
    {{내가 흔들릴 때}}
    {{그런 날 채워준 너를}}
    {{날 일으켜준 너를 yeah}}
    {{손 꼭 잡아줄게}}
    {{내가 주저할 때}}
    {{그런 날 지켜준 너를}}
    {{그저 날 안아준 너를}}
    {{이런 날 빛내줘 고마워}}

    돌아봐 모든 게
    꿈처럼 찬란해
    You are the answer for me
    길을 잃은 듯해도
    엉망이 될 때에도
    같이 걷는 너
    시간이 깊어지고
    난 어딨는 걸까? 물결에 일렁이고
    나조차 날 의심해
    괜찮아 난 괜찮아 너만 있으면
    흐렸던 날들도
    그래 이제야 선명해져 날 넌 <<깨웠어>>
    {{널 꼭 안아줄게}}
    {{내가 흔들릴 때}}
    {{그런 날 채워준 너를}}
    {{날 일으켜준 너를 yeah}}
    {{손 꼭 잡아줄게}}
    {{내가 주저할 때}}
    {{그런 날 지켜준 너를}}
    {{그저 날 안아준 너를}}
    {{이런 날 빛내줘 고마워}}

    You don't have to try so hard
    날 감싸 주던 너
    그때 그때 그때에 너와 나
    You don't have to cry for me
    내 품에 기대 이제

    {{널 꼭 안아줄게}}
    {{내가 흔들릴 때}}
    {{그런 날 채워준 너를}}
    {{날 일으켜준 너를 yeah}}
    {{손 꼭 잡아줄게}}
    {{내가 주저할 때}}
    {{그런 날 지켜준 너를}}
    {{그저 날 안아준 너를}}
    {{이런 날 빛내줘 고마워}}

    {{넌 나의 봄과 같아}}
    {{넌 나의 별과 같아}}
    {{알아 네 맘과 같아}}
    {{넌 나의 봄과 같아}}
    {{넌 나의 별과 같아}}
    {{알아 네 맘과 같아}}
    {{이런 날 빛내줘 고마워}}
    `,
    releaseDate: "2022-11-13",
  },
  {
    title: "Small Talk",
    is_fanchat: true,
    aliases: ["스몰톡", "스몰토크"],
    youtube_url: "https://youtu.be/zETJlNFZ8Ok",
    chant: lyrics`
    [[(00:04) 김성규! 김성규! 김성규! 김성규!]]

    I've been running on an adrenaline
    더 빨라지는 호흡이 <<가빠!>> {{숨 가빠!}}
    몸이 반응하는 걸 알지
    아무렇지 않은 척하질 <<않아!>>
    {{Oh that's right}}

    머릴 거치지 않고 나온 말들
    You got me thinking selfishly
    <<아무렇게 말하지 (Oh no)>>
    방금 뱉은 말도 난 기억 못 해
    넌 온통 날 지배하지
    {{Lemme know Lemme know}}
    {{Baby pls talk to me}}

    어디로든 흘러가면 되니까 [[어디든!]]
    쓸데없는 말 일단 뭐라도 좋아 (Coz I need it)
    내 안은 요동쳐 이미
    Gotta scream it loud [[난 좋아!]]
    Coz it's way too late to up and back down

    {{난 필요해}} <<Small talk!>> {{and conversations}}
    {{밤새도록}} <<Small talk!>> {{about where you been}}
    {{I just came for the}} <<small talk!>> {{and conversations}}
    {{I came for the}} <<small talk!>> {{끝나지 않게}}
    {{Lemme know}}
    {{Lemme know}}

    {{You got me thinking}}
    {{You got me dreaming}} <<about you>>
    {{You got me dreaming}}
    {{You got me thinking}} <<about you>>
    {{You got me thinking}}
    {{You got me dreaming}} <<about you>>
    {{You got me dreaming}}
    {{You got me thinking}} <<about you!>>

    Well 너도 알잖아 네가 얘길 시작하면
    '가나다'만 읊어도 서사로 들리는걸
    <<빠져나올 길이 없어!>>
    <<너란 것은 약이 없어!>>
    I'm feeling crazy
    This is what you do to me

    Filter 없이 튀어나온 말들
    You got me thinking selfishly
    <<아무렇게 말하지 (Oh no)>>
    방금 뱉은 말에 의민 없지
    넌 온통 날 지배하지
    Get it up
    Get it up
    Baby give it to me

    어디로든 흘러가면 되니까 [[어디든!]]
    의미 없는 말 난 오히려 좋아 (Coz I need it)
    내 안은 요동쳐 이미
    Gotta scream it loud [[난 좋아!]]
    Coz it's way too late to up and back down

    {{난 필요해}} <<Small talk!>> {{and conversations}}
    {{밤새도록}} <<Small talk!>> {{about where you been}}
    {{I just came for the}} <<small talk!>> {{and conversations}}
    {{I came for the}} <<small talk!>> {{끝나지 않게}}
    {{Lemme know Lemme know}}

    {{You got me thinking}}
    {{You got me dreaming}} <<about you>>
    {{You got me dreaming}}
    {{You got me thinking}} <<about you>>
    {{You got me thinking}}
    {{You got me dreaming}} <<about you>>
    {{You got me dreaming}}
    {{You got me thinking}} <<about you!>> [[함성]]

    [[빠져나갈 수가 없어 김성규는 약이 없어]]
    [[넌 온통 날 지배하지 난 너라면 뭐든 좋아]]
    [[언제나 고마워 영원히 함께해]]
    [[사랑해 김성규 스!몰!토!크! (함성)]]

    {{난 필요해}} <<Small talk!>> {{and conversations}}
    {{밤새도록}} <<Small talk!>> {{about where you been}}
    {{I just came for the}} <<small talk!>> {{and conversations}}
    {{I came for the}} <<small talk!>> {{끝나지 않게}}
    {{Lemme know Lemme know}}

    {{You got me thinking}}
    {{You got me dreaming}} <<about you>>
    {{You got me dreaming}}
    {{You got me thinking}} <<about you>>
    {{You got me thinking}}
    {{You got me dreaming}} <<about you>>
    {{You got me dreaming}}
    {{You got me thinking}} <<about you!>> [[함성]]
    `,
    releaseDate: "2023-06-28",
  },
  {
    title: "It Will Be",
    is_fanchat: false,
    aliases: ["잇윌비", "It Will Be"],
    youtube_url: "https://youtu.be/WqMGubBPLas",
    chant: lyrics`
    비가 그친 오후처럼
    햇살들이 날 감싸고
    어둠 속에 헤매었던
    기억들은 멀어져가

    {{Up and down}}
    가만히 두지 못한
    {{Day and night}}
    지금은 지쳐있다고
    {{You and I}}
    잔잔한 파도에 누워
    {{그래 이렇게}}

    It will be OK
    기도해 All day
    단지 바람이
    아닐 거라 믿어

    It will be OK
    간절한 그때
    미치도록 평범한 그때의 나

    It will be
    <<(오오오오오)>>
    <<(오오오오오)>>
    <<(오오오오오)>>
    기대해
    <<(오오오오오)>>
    <<(오오오오오)>>
    <<(오오오오오)>>

    절망의 끝은 어딜까
    그럼 그렇지 결국 또 여기야
    무너지고 부서지다
    버티던 날 잊어버렸지만

    {{Up and down}}
    가만히 두지 못한
    {{Day and night}}
    지금은 지쳐있다고
    {{You and I}}
    잔잔한 파도에 누워
    {{그래 이렇게}}

    It will be OK
    기도해 All day
    단지 바람이
    아닐 거라 믿어

    It will be OK
    간절한 그때
    미치도록 평범한 그때의 나

    It will be
    <<(오오오오오)>>
    <<(오오오오오)>>
    <<(오오오오오)>>
    기대해
    <<(오오오오오)>>
    <<(오오오오오)>>
    <<(오오오오오)>>

    잊고 있었어 날 누르던 그림자마저
    어쩌면 나 알고 있었는지도 몰라

    그래 It will be OK
    <<(오오오오오)>>
    <<(오오오오오)>>
    So it will be OK
    <<(오오오오오)>>
    Oh it will be OK
    <<(오오오오오)>>
    <<(오오오오오)>>
    그래 It will be OK
    <<(오오오오오)>>

    <<(오오오오오)>>
    <<(오오오오오)>>

    <<(오오오오오)>>
    <<(오오오오오)>>
    `,
    releaseDate: "2023-06-28",
  },
  {
    title: "Go Again",
    is_fanchat: false,
    aliases: ["고어게인", "Go Again"],
    youtube_url: "https://youtu.be/EwkFLY3TKRY",
    chant: lyrics`
    {{I fallin' down 그때로 divin'}}
    {{엉망진창 난 맘에 들어}}
    {{Oh wake up now 날 밀어 던져}}
    {{I go again I wanna}}

    Oh my god
    뭔가 잃어버린 듯해
    마치 날 까먹은 듯이
    시간에 떠밀려 점점 Day by (day by day day)

    Oh my heart
    심장이 어지러운 듯해
    이러다 식어버릴 듯해
    일어나 Let it burn 다시
    엉킨 맘은 밖에 던져버려 Yeah

    {{두려웠어 모든 게 난 멈출까 봐}}
    <<고요해져 가>>
    {{잔잔한 바다처럼 깊고 어두워}}

    '구해줘 제발 이 지겨운 회색빛 속에서'
    빛을 잃기 전에
    그래 잊기 전에
    <<'Oh stop'>>

    {{I fallin' down 그때로 divin'}}
    {{엉망진창 난 맘에 들어}}
    {{Oh wake up now 날 밀어 던져}}
    {{I go again}}
    {{I wanna go again yeah}}

    {{We goin high 멈추진 못해}}
    {{두려움 따위도}}
    {{기억해 그때 나처럼 그때 너처럼 그때 우리로}}
    <<Go again>>

    무뎌지는 것만 같아
    높지도 낮지도 않아 My mind baby
    맘은 편하겠지만
    거울 속 내 표정은 내가 아냐 Yeah yeah

    구겨져도 돼 망가져도 돼
    숨지 않을래 No more no no
    아무것도 없던 때로
    모든 걸 가졌던 때로

    {{두려웠어 모든 게 난 멈출까 봐}}
    <<고요해져 가>>
    {{잔잔한 바다처럼 깊고 어두워}}

    '구해줘 제발 이 지겨운 회색빛 속에서'
    빛을 잃기 전에
    그래 잊기 전에
    <<'Oh stop'>>

    {{I fallin' down 그때로 divin'}}
    {{엉망진창 난 맘에 들어}}
    {{Oh wake up now 날 밀어 던져}}
    {{I go again}}
    {{I wanna go again yeah}}

    {{We goin high 멈추진 못해}}
    {{두려움 따위도}}
    {{기억해 그때 나처럼 그때 너처럼 그때 우리로}}
    <<Go again>>

    {{I fallin' down 그때로 divin'}}
    {{엉망진창 난 맘에 들어}}
    {{Oh wake up now 날 밀어 던져}}

    {{Let's go again}}
    `,
    releaseDate: "2023-06-28",
  },
  {
    title: "모범답안 (Answer)",
    is_fanchat: false,
    is_otm: true,
    aliases: ["모범답안", "앤서", "Answer"],
    youtube_url: "https://youtu.be/1xHPBDwISHU",
    chant: lyrics`
    뒤척이던 밤들
    수많은 고민들
    아무도 말해주지 않던

    정답은 늘 항상
    생각한 것보다
    훨씬 가까운 곳에 있어

    Just see right through you
    Just walk right through you

    Just see right through you
    Just walk right through you

    Just see right through you
    Just walk right through you

    같잖은 것들의
    의미 없는 말들
    한 귀로 듣고 흘려버려

    오답은 늘 항상
    생각한 것보다
    (훨씬 더 그럴싸해 보여)

    Just see right through you
    Just walk right through you

    Just see right through you
    Just walk right through you

    Just see right through you
    Just walk right through you

    <<(Oh)>>
    <<(Oh)>>
    Just see right through you

    <<(Oh)>>
    <<(Oh)>>
    Just walk right through you

    <<(Oh)>>
    <<(Oh)>>
    Just see right through you

    <<(Oh)>>
    <<(Oh)>>
    Just walk right through you

    <<(Oh)>>
    넌 전부 알고 있어 이미
    <<(Oh)>>
    답은 나와있어 다 이미
    <<(Oh)>>
    넌 전부 알고 있어 이미
    <<(Oh)>>
    답은 나와있어 다 이미
    <<(Oh)>>
    넌 전부 알고 있어 이미
    <<(Oh)>>
    답은 나와있어 다 이미
    <<(Oh)>>
    넌 전부 알고 있어 이미
    <<(Oh)>>
    답은 나와있어 다 이미

    <<(Oh)>>
    <<(Oh)>>
    Just see right through you
    <<(Oh)>>
    <<(Oh)>>
    Just walk right through you
    `,
    releaseDate: "2026-03-02",
  },
  {
    title: "Closer",
    is_fanchat: false,
    aliases: ["closer", "클로저"],
    youtube_url: "https://youtu.be/Yv1JTAB9Gxw",
    chant: lyrics`
    뭘 그리 어렵게 생각하려고 해
    이미 난 너에게 그리고 넌 내게
    서로가 서로의 마음 깊은 곳에
    자리 잡고 있는데 뭐를 더 고민해

    {{우리의 밤은 짧아 시간은 기다려 주질 않아}}
    {{이제 내 손을 꼭 잡아 떨어져 있고 싶지 않아}}
    {{우리의 밤은 짧아 시간은 기다려 주질 않아}}
    {{이제 내 손을 꼭 잡아 떨어져 있고 싶지 않아}}

    <<워어 워어 워어 Ye-ah>>
    Come a little bit closer
    <<워어 워어 워어 Ye-ah>>
    I want you little bit closer
    <<워어 워어 워어 Ye-ah>>
    이대로 움직이지 말고
    <<워어 워어 워어 Ye-ah>>
    그냥 곁에 머물러

    아무리 외면해 보려 해도 안돼
    이미 난 너에게 그리고 넌 내게
    서로가 서로의 시선 머문 곳에
    자리 잡고 있는데 뭐를 더 고민해

    {{시간은 겁이 많아 어느새 멀리 도망쳐 버리잖아}}
    {{순간을 꼭 잡아 떨어져 있고 싶지 않아}}
    {{시간은 겁이 많아 어느새 멀리 도망쳐 버리잖아}}
    {{순간을 꼭 잡아 우리를 놓치고 싶지 않아}}

    <<워어 워어 워어 Ye-ah>>
    Come a little bit closer
    <<워어 워어 워어 Ye-ah>>
    I want you little bit closer
    <<워어 워어 워어 Ye-ah>>
    이대로 움직이지 말고
    <<워어 워어 워어 Ye-ah>>
    그냥 곁에 머물러줘

    망설이지 않기로 해 우리
    멈추지도 않기로 해
    이 숨이 멎을 만큼
    아름다운 이 순간을 놓치지 말자
    우리 부디

    <<워어 워어 워어 Ye-ah>>
    <<워어 워어 워어 Ye-ah>>
    <<워어 워어 워어 Ye-ah>>
    <<워어 워어 워어 Ye-ah>>

    I want you closer
    <<워어 워어 워어 Ye-ah>>
    Come a little bit closer
    <<워어 워어 워어 Ye-ah>>
    I want you closer
    <<워어 워어 워어 Ye-ah>>
    움직이지 말고
    <<워어 워어 워어 Ye-ah>>
    곁에 머물러줘
    I want you closer
    `,
    releaseDate: "2026-12-11",
  },
];

export default chantData;
