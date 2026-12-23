# claude-study

Claude Code와 함께 만든 브라우저 게임과 three.js 3D 월드 모음입니다.
설치할 것 없이 HTML 파일 하나만 열면 바로 실행됩니다.

🌐 **바로 플레이:** https://kgb187.github.io/claude-study/

---

## 🎮 my-arcade: 2D 게임

| 게임 | 소개 | 조작 |
|------|------|------|
| [**Star Defender**](https://kgb187.github.io/claude-study/my-arcade/game.html) | 쏟아지는 적을 피하고 격추하는 우주 슈팅 아케이드. Canvas로 직접 그렸습니다. | ← → 이동 · SPACE 발사 |
| [**야근 탈출 : 잠긴 사무실**](https://kgb187.github.io/claude-study/my-arcade/office_escape_hybrid.html) | 깜빡 잠든 사이 밤 11시. 잠긴 사무실을 뒤져 단서를 모으고 PC 비밀번호, 금고, 출입문 키패드를 풀어 탈출하는 방탈출 게임입니다. 난이도는 Lv.1 입문부터 Lv.5 극악까지 있습니다. 어려운 단계로 갈수록 시야가 좁아지고 제한 시간이 생깁니다. | 방향키 / WASD 이동 · E / Space 조사 · ESC 닫기 · 숫자키 + Enter 키패드 |

## 🌍 3D 월드 (three.js)

### 3d_실습: 로드스터

| 작품 | 소개 | 조작 |
|------|------|------|
| [**로드스터 드라이브**](https://kgb187.github.io/claude-study/3d_실습/3d.html) | 날렵한 2인승 로드스터를 직접 몰고 도로를 달립니다. 다운포스 팬, 액화가스 부스트, 점프 비행까지 할 수 있습니다. | WASD / 방향키 운전 · Space 점프 · E 부스트 · F 팬 · C 카메라 전환 · R 도로 복귀 |
| [**로드스터 공개 시연장**](https://kgb187.github.io/claude-study/3d_실습/3d_시연장.html) | 어두운 공연장 무대 위에서 로드스터가 곡면 램프를 타고 수직으로 올라가 하늘로 날아오르는 시연을 관객석에서 지켜봅니다. 조명, 사운드, 관객 환호까지 연출했습니다. | ▶ 시연 시작 버튼 · 관객석 시점 선택 |

### 3d_실습2: 실내 공간

| 작품 | 소개 | 조작 |
|------|------|------|
| [**펜트하우스 거실**](https://kgb187.github.io/claude-study/3d_실습2/penthouse.html) | 가구와 조명으로 채운 펜트하우스 거실을 자유롭게 둘러보는 3D 인테리어 공간입니다. | 드래그 둘러보기 · 우클릭 드래그 이동 · 휠 확대/축소 |
| [**우리 집 3D 구경**](https://kgb187.github.io/claude-study/3d_실습2/home-3d.html) | 집 전체를 3D로 만들고, 방 버튼이나 바닥을 눌러 원하는 방으로 이동하며 구경합니다. | 드래그 회전 · 우클릭 드래그 이동 · 휠 확대/축소 · 바닥 클릭 이동 |
| [**미니 RPG · 방 구경**](https://kgb187.github.io/claude-study/3d_실습2/world.html) | 쿼터뷰로 내려다보는 아늑한 방에서 캐릭터를 움직여 침대, 책상, 책장 같은 소품을 살펴보는 미니 RPG입니다. | WASD / 방향키 이동 · E / 스페이스 살펴보기 |
| [**크리스마스 카드**](https://kgb187.github.io/claude-study/3d_실습2/크리스마스카드/클마.html) | 펼쳐지는 크리스마스 카드입니다. 받는 사람, 메시지, 보내는 사람을 눌러 직접 고쳐 쓸 수 있습니다. | 카드 열기 · 글자 클릭해서 수정 |

---

## 📁 폴더 구조

```
claude-study/
├── index.html                         # 포트폴리오 메인 페이지 (design/code.html 시안 기반)
├── assets/design/                     # 메인 페이지 그림 (시안 이미지·아바타)
├── .github/workflows/pages.yml        # GitHub Pages 배포 (예전 화면이 남지 않게 버전 표시)
├── my-arcade/                         # 2D 게임
├── 3d_실습/                           # 로드스터 3D (PLAN.md에 기획 메모)
├── 3d_실습2/                          # 실내 3D 공간 + 크리스마스 카드 (PLAN.md에 기획 메모)
└── first-test/                        # 처음 만들어 본 연습 페이지
```

## ▶ 실행 방법

- **온라인:** 위의 링크를 누르면 바로 실행됩니다.
- **내 컴퓨터:** HTML 파일을 브라우저로 열면 됩니다. 3D 작품은 three.js를 CDN에서 불러오므로 인터넷 연결이 필요합니다.

## 🛠 사용 기술

HTML · CSS · JavaScript · Canvas 2D · [three.js](https://threejs.org/) · Claude Code
