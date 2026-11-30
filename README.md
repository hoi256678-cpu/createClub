<div align="center">

# 솜잇 (Somit)

**고민 있는 청소년과 상담을 공부하는 대학생 또래 상담사를 1:1로 이어 주는 또래 상담 웹 서비스**

순천향대학교 창업동아리 · 2025학년도 성과 경진대회 우수상 · 2026학년도 1학기 성과 경진대회 최우수상 · 안성훈

[**🔗 배포 사이트**](https://create-club.vercel.app)

![Vibe Coding](https://img.shields.io/badge/Vibe_Coding-Claude_Code-D97757?logo=anthropic&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js_16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?logo=tailwindcss&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB_Atlas-47A248?logo=mongodb&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white)

</div>

> ### 🤖 이 프로젝트는 바이브 코딩으로 만들었습니다
>
> 코드는 AI 코딩 에이전트 **Claude Code**가 작성했고, 저는 **무엇을 왜 만들지 정하고, 설계를 승인하고, 결과를 직접 써 보며 검증하는 역할**을 맡았습니다.
> 대신 "AI에게 말로 시키고 끝"이 되지 않도록, 기능 하나마다 아래 과정을 거쳤습니다.
>
> 1. **설계 대화** — 기능의 목적과 범위를 AI와 주고받으며 정하고, 결정 사항을 설계 문서로 남김 ([`docs/superpowers/specs`](docs/superpowers/specs), 16개)
> 2. **구현 계획** — 설계를 작은 작업 단위로 쪼갠 계획서 작성 ([`docs/superpowers/plans`](docs/superpowers/plans), 17개)
> 3. **구현 + 리뷰** — 작업마다 테스트를 먼저 쓰고 구현한 뒤, 별도의 리뷰 에이전트가 코드를 검토하고 지적 사항을 고침
> 4. **실제 화면 검증** — 배포된 사이트에서 내담자·상담사·관리자 계정으로 직접 눌러 보며 확인
>
> 그 결과 커밋 218개, 백엔드 테스트 218개가 쌓였습니다. 설계 문서와 계획서는 모두 저장소에 그대로 두었습니다.

## 데모

<p align="center">
  <img src="docs/images/explore_demo.gif" width="760" alt="홈에서 또래 상담사 찾기, 주제 필터와 정렬, 상담사 프로필, 커뮤니티 게시글까지 둘러보는 화면" />
  <br/><sub>둘러보기: 홈 → 또래 상담사 찾기(주제 필터·정렬) → 상담사 프로필 → 커뮤니티 게시글</sub>
</p>

<table>
  <tr>
    <td align="center" width="33%">
      <img src="docs/images/client_demo.gif" alt="내담자가 상담사와 채팅하고, 상담을 신고 메뉴를 확인하고, 스트레스 검사를 받고, 오늘 기분을 기록하는 화면" />
      <br/><b>🙋 내담자(고민 청소년)</b>
      <br/><sub>1:1 채팅 → 스트레스 검사(PSS-10) → 오늘 기분 기록</sub>
    </td>
    <td align="center" width="33%">
      <img src="docs/images/counselor_demo.gif" alt="상담사가 상담 목록에서 내담자 방을 열고, 기분 기록 공유 여부를 확인한 뒤 답장하는 화면" />
      <br/><b>🧑‍🎓 또래 상담사</b>
      <br/><sub>상담 목록 → 내담자 기분 기록 확인 → 답장 → 알림 설정</sub>
    </td>
    <td align="center" width="33%">
      <img src="docs/images/admin_demo.gif" alt="관리자가 사용자 목록을 보고, 상담 신고를 처리완료로 바꾸고, 커뮤니티와 상담사 인증을 관리하는 화면" />
      <br/><b>🛡️ 관리자</b>
      <br/><sub>사용자 관리 → 신고 처리 → 커뮤니티 관리 → 상담사 인증</sub>
    </td>
  </tr>
</table>

<sub>※ 데모의 계정과 대화는 모두 시연용 테스트 데이터입니다. 관리자 화면의 이메일은 개인정보 보호를 위해 흐리게 처리했습니다.</sub>

---

## 왜 만들었나요?

고민이 생겨도 청소년이 전문 상담 기관의 문을 두드리기는 쉽지 않습니다. 반대로 상담을 공부하는 대학생은 실제로 이야기를 들어 볼 기회가 부족합니다.
솜잇은 이 둘을 잇습니다. **청소년에게는 부담 없이 털어놓을 또래를, 대학생 상담사에게는 실습 경험을** 주는 것이 목표입니다.

또래 상담사는 전문가가 아니기 때문에, 위험 신호가 보이면 또래 상담에만 맡기지 않고 **자살예방상담전화 109 · 청소년전화 1388 같은 전문 기관으로 바로 안내**하는 안전망을 함께 두었습니다.

## 역할별 주요 기능

| 역할 | 할 수 있는 것 |
|---|---|
| 🙋 **내담자** (고민 청소년) | 주제(진로·학업·관계·가족·감정·자존감)로 상담사 찾기 · 1:1 채팅 상담 · 상담 종료 후 별점 · 상담 신고 · 심리검사 3종 · 오늘 기분 기록과 월간 캘린더 · 커뮤니티 글쓰기(이미지 첨부)·댓글·좋아요·저장 · 알림 |
| 🧑‍🎓 **또래 상담사** | 상담사 등록 신청(관리자 승인 후 활동) · 상담 목록과 안 읽은 메시지 수 · 답장 · 내담자가 공유를 허락한 경우에만 최근 2주 기분 기록 보기 · 커뮤니티 활동 |
| 🛡️ **관리자** | 사용자 조회·정지/해제 · 커뮤니티 게시글·댓글 삭제와 공지 작성 · 상담 신고 처리(처리하면 신고자에게 알림) · 상담사 등록 승인 |

### 신경 쓴 부분

- **신입 상담사에게도 기회가 가는 배정 순서** ([`lib/matching.ts`](lib/matching.ts))
  평점순으로만 줄 세우면 잘하는 상담사에게 상담이 몰리고, 신입은 영영 0회에 머뭅니다. 그래서 기본 정렬인 "배정순"은 평점을 빼고 **① 지금 상담 가능한지 → ② 주제가 맞는지 → ③ 최근 7일 상담이 적었는지 → ④ 신입 가산점** 순으로 점수를 매기고, 첫 화면에 신입 자리를 한 칸 보장합니다. 평점은 순위가 아니라 심각하게 낮은 상담사를 배정에서 빼는 데만 씁니다.
- **실제 표준화 척도를 쓴 심리검사**
  스트레스(PSS-10), 자존감(로젠버그), 우울(PHQ-9) 문항을 공식 한국어판과 대조해 바꿨습니다. 처음 버전은 문항이 순화되어 역채점 문항이 하나도 없었는데, 원문대로 되돌리면서 "점수가 높을수록 좋은 척도"와 "나쁜 척도"를 구분하도록 채점 로직도 고쳤습니다. 결과가 우려 구간이면 상담사 찾기를, 위험 구간이면 위기 상담 전화 안내를 함께 보여 줍니다.
- **기분 기록은 내담자가 허락할 때만 상담사에게**
  기분 기록 공유는 기본값이 꺼짐입니다. 내담자가 설정에서 켠 경우에만 상담사가 채팅방에서 최근 2주 기록을 볼 수 있습니다.
- **게시글 HTML 정화**
  커뮤니티 글은 리치 에디터(TipTap)로 쓰고, 서버에서 `sanitize-html`로 허용한 태그만 남겨 저장합니다.

## 기술 스택

| 영역 | 선택 | 이유 |
|---|---|---|
| 프론트엔드 | **Next.js 16** (App Router), React 19, TypeScript, Tailwind CSS 4 | 화면이 많아(20개+) 파일 기반 라우팅이 편했고, 데스크톱 사이드바형 / 모바일 하단 탭형을 한 코드로 반응형 처리했습니다. |
| 에디터 | **TipTap** | 커뮤니티 글에 이미지·링크를 넣을 수 있는 리치 에디터가 필요했습니다. |
| 백엔드 | **Express** (Node.js), Mongoose | 인증·상담·신고·알림 API 47개. 과제 조건이 "프론트·백엔드·DB를 분리해 배포"여서 별도 서버로 두었습니다. |
| DB | **MongoDB Atlas** (서울 리전) | 게시글 안의 댓글, 상담방 안의 메시지처럼 묶여 다니는 데이터가 많아 문서형 DB가 잘 맞았습니다. |
| 인증 | JWT를 **httpOnly 쿠키**로, 비밀번호는 bcrypt | 토큰을 자바스크립트에서 읽을 수 없게 해 XSS로 토큰이 새는 걸 막았습니다. |
| 테스트 | `node:test` + supertest + mongodb-memory-server | 실제 DB 없이 메모리 DB로 API를 끝까지 검증합니다. **218개 통과** |
| 배포 | **Vercel** (프론트·백엔드 각각) | GitHub에 push하면 둘 다 자동 배포됩니다. 백엔드 함수는 DB와 같은 서울(icn1) 리전에 둡니다. |

## 구조

```mermaid
flowchart LR
    U["브라우저"] -->|"화면"| F["Next.js 프론트<br/>create-club.vercel.app"]
    F -->|"/api/* 프록시<br/>(같은 도메인이라 쿠키 그대로 전달)"| B["Express API<br/>create-club-api.vercel.app<br/>Vercel 함수 · 서울"]
    B --> D[("MongoDB Atlas<br/>서울")]
```

프론트가 `/api/*` 요청을 백엔드로 넘겨 주기 때문에, 브라우저 입장에서는 한 도메인만 상대합니다. 덕분에 로그인 쿠키를 다른 도메인으로 보내야 하는 문제(SameSite)를 피할 수 있습니다.

```
app/
├─ (shell)/          # 사이드바·하단탭이 있는 일반 화면
│  ├─ counselors/    # 상담사 찾기·프로필
│  ├─ chat/          # 상담 목록·채팅방
│  ├─ community/     # 커뮤니티 목록·글·쓰기·수정
│  ├─ test/  mood/   # 심리검사, 기분 기록
│  └─ mypage/ settings/ notifications/ counselor-register/
├─ admin/            # 관리자 화면 (사용자·커뮤니티·신고·상담사 인증)
└─ login/ signup/
lib/                 # 배정 점수(matching), 위기 감지(crisis), API 호출
server/
├─ models/           # User, ChatRoom, Post, Report, Notification, MoodEntry, TestResult
├─ routes/           # auth, counseling, community, admin, notifications, mood, test
└─ tests/            # API 테스트 218개
docs/superpowers/    # 기능별 설계 문서(specs)와 구현 계획(plans)
```

## 로컬에서 실행하기

```bash
# 1) 백엔드
cd server
cp .env.example .env      # MONGODB_URI, JWT_SECRET 등 채우기
npm install
npm run dev               # http://localhost:4000
npm test                  # API 테스트 218개

# 2) 프론트엔드 (새 터미널, 저장소 루트에서)
npm install
BACKEND_URL=http://localhost:4000 npm run dev   # http://localhost:3000
```

## 개발 기록

| 시기 | 내용 |
|---|---|
| 2026.07 | 기획, 배포 파이프라인(프론트·백엔드·DB 분리), 회원가입·로그인 |
| 2026.08 | 앱 화면 전체, 커뮤니티 백엔드, 상담 배정·채팅, 관리자 패널, 알림, 기분 캘린더, 공지·이미지 첨부, 심리검사 표준 척도 교체 |
| 2026.12 | 백엔드를 Railway에서 Vercel 서버리스로 이전 (DB 연결 재사용, 서울 리전) |

자세한 결정 과정은 [`docs/superpowers/specs`](docs/superpowers/specs)의 설계 문서에 날짜순으로 남아 있습니다.
