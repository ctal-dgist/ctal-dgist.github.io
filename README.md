# CTAL · DGIST

[Computational Theory and Application Lab.](https://ctal-dgist.github.io/)의 영문 홈페이지입니다. Astro로 HTML을 생성하고 GitHub Pages에서 제공합니다.

## 로컬에서 바로 보기

저장소 루트의 [index.html](index.html)을 더블클릭하면 서버 없이 다섯 페이지를 볼 수 있습니다. 다른 HTML 파일과 `_astro/` 폴더를 같은 위치에 두세요. 로컬에서 보는 파일을 GitHub Pages에서도 그대로 사용합니다.

## 콘텐츠 관리하기

모든 콘텐츠는 [src/content](src/content/)에서 JSON으로 관리합니다. 연구실 기본 정보는 객체 하나로, 나머지 네 파일은 항목별 객체를 담은 배열로 구성합니다.

| 종류 | 편집할 파일 | 새 항목 양식 |
| --- | --- | --- |
| 구성원 | [people.json](src/content/people.json) | [person.json](templates/person.json) |
| 논문 | [publications.json](src/content/publications.json) | [publication.json](templates/publication.json) |
| 뉴스 | [news.json](src/content/news.json) | [news.json](templates/news.json) |
| 연구 주제 | [research.json](src/content/research.json) | [research.json](templates/research.json) |
| 연구실 소개·연락처·지원 안내 | [lab.json](src/content/lab.json) | 기존 값 수정 |

1. 로컬에서 해당 JSON 파일을 열고 새 항목 양식을 복사합니다.
2. 배열의 마지막 `]` 앞에 새 객체를 붙여 넣습니다. 객체 사이는 쉼표로 구분하고 마지막 객체 뒤에는 쉼표를 쓰지 않습니다.
3. `id`는 파일 안에서 중복되지 않도록 영문 소문자, 숫자, 하이픈으로 지정합니다. 기존 ID를 바꾸면 해당 ID를 가리키는 `member`와 `research`도 수정합니다.
4. 사용하지 않는 선택 필드는 생략합니다. 문자열에는 큰따옴표를 쓰고 본문 줄바꿈은 `\n`으로 입력합니다. 사진은 같은 브랜치에 올리고 파일명 대소문자를 맞춥니다.
5. `pnpm run build`를 실행하고 원본과 생성된 파일을 함께 커밋합니다. JSON만 GitHub에서 수정하면 브랜치에 있는 HTML은 갱신되지 않습니다.

공개 저장소에는 공개 가능한 사진과 연락처만 올립니다.

### 구성원과 졸업 처리

- `role`은 `professor`, `phd`, `integrated`, `ms`, `intern` 중 하나입니다. 현역은 각 그룹에서 `order`가 낮은 순으로 정렬합니다.
- `name`은 영문명이고 `nameKo`는 선택 사항입니다. 현역 구성원은 `photo`를 생략하면 사진 칸에 영문 이니셜이 표시됩니다. 사진을 추가하려면 [사진 폴더](src/content/people/photos/)에 올리고 `"photo": "./people/photos/given-family.jpg"`로 연결합니다.
- 현역 구성원의 `interests`에는 개인별 키워드를 2~4개 권장합니다. 빈 배열은 생략됩니다. `research`는 별도의 연구 주제 ID 목록입니다. `bio`에는 짧은 영문 소개를 적습니다.
- 직함은 `position`, 소속은 `affiliation`에 입력합니다. 교수 프로필에서는 이름 아래에 두 항목을 표시합니다.
- `links`에는 `homepage`, `email`, `scholar`(Google Scholar), `dgistScholar`(DGIST Scholar), `github`, `blog`를 선택적으로 넣습니다.

```json
{
  "id": "given-family",
  "name": "Given Family",
  "role": "phd",
  "status": "active",
  "interests": ["Anomaly Detection", "Time Series", "Machine Learning"],
  "research": ["ics-security", "critical-infrastructure"]
}
```

졸업 또는 퇴실 시 `status`를 `"alumni"`로 바꾸고 `role`과 ID는 유지합니다. 학위 졸업생은 `"graduated": 2026`, 인턴은 `"internshipYear": 2026`처럼 연도를 입력합니다. 현재 소속은 `current`에 적습니다.

Alumni에는 학위 졸업생을 먼저, 인턴을 그다음에 표시합니다. 각 그룹에서 최신 연도부터 정렬하며 같은 연도에는 `order`가 낮은 사람이 먼저 나옵니다. 인턴 연도는 정렬에만 사용합니다. Publications에서 저자 이름을 누르면 해당 구성원의 프로필 또는 졸업생 항목으로 이동합니다.

### 논문

`authors` 배열은 게재 순서대로 입력합니다. 이름은 문자열로 적고, 프로필에 연결할 연구실 저자는 이름과 구성원 ID를 함께 넣습니다. 영문 이름은 BibTeX에서 해석할 수 있도록 성, 이름 순으로 입력합니다.

```json
[
  { "name": "Shin, D.", "member": "donghoon-shin" },
  "Choi, S."
]
```

Publications는 아래 순서로 분류하고 각 분류 안에서 최신 연도부터 표시합니다. 국내 논문은 한데 모아 보여주되 BibTeX 생성을 위해 학술지와 학회를 구분해 입력합니다.

| 화면에 표시되는 분류 | 논문 파일의 `type` |
| --- | --- |
| International Conference | `international-conference` |
| International Journal | `international-journal` |
| Domestic | `domestic-journal`, `domestic-conference` |

- `title`, `year`, `venue`에는 원제, 발행 연도, 게재처를 적습니다. `shortVenue`, `volume`, `issue`, `pages`는 선택 항목입니다.
- `doi`에는 `10.`으로 시작하는 식별자를 넣고 DBpia 같은 일반 링크는 `url`에 넣습니다. `pdf`는 웹 주소 또는 `public/files/`에 올린 파일의 `/files/paper.pdf` 경로를 사용합니다. `code`는 공개 코드 주소입니다.
- `"featured": true`는 해당 연도의 대표 논문을 먼저 표시합니다. BibTeX는 입력한 데이터로 생성됩니다. 출판사 제공 항목은 `bibtex`에 문자열로 직접 지정할 수 있습니다.
- 논문의 `research`에 주제 ID를 지정하면 Publications의 연구 분야 필터에서 해당 논문을 찾을 수 있습니다.

### 뉴스와 연구 주제

뉴스에는 `id`, `date`, `title`, `category`를 입력합니다. 날짜는 확인된 범위에 맞춰 `"2026-05-22"`, `"2026-05"`, `"2026"` 중 한 형식으로 적습니다. 연도만 있는 소식은 해당 연도의 끝에, 일자가 없는 소식은 해당 월의 끝에 표시됩니다.

분류는 `publication`, `award`, `graduation`, `career`, `welcome`, `event`, `announcement`입니다. `content`, `image`, `link` 중 하나라도 있으면 홈에서 펼쳐 읽을 수 있습니다. [뉴스 이미지 폴더](src/content/news/photos/)의 파일은 `"image": "./news/photos/event.jpg"`로 연결하고 `alt`도 입력합니다. 최근 다섯 건 이후는 연도별로 접어 표시합니다.

논문 게재 소식(`publication`)의 제목은 `Our paper on [연구 주제] appears in [게재처].`로 통일합니다. 게재처에는 학술지명 또는 `the KDD 2026 proceedings`처럼 학회명과 연도를 넣습니다. 본문은 저자 이름으로 시작해 연구 내용을 현재형으로 요약합니다.

| 주제 ID | 그림 종류 |
| --- | --- |
| `computation` | `geometry` |
| `wireless` | `sensors` |
| `ics-security` | `signals` |
| `critical-infrastructure` | `infrastructure` |

홈의 Research 썸네일과 Research 페이지는 `research.json`의 `title`, `diagram`, `order`를 공유합니다. 썸네일은 해당 주제의 `description`과 `keywords`로 연결됩니다. 새 그림은 [graphics](src/components/graphics/)에 추가하고 [스키마](src/content.config.ts)와 [공통 그림 컴포넌트](src/components/ResearchDiagram.astro)에 등록합니다.

연구실명, 소개, 문의 주소, 지원 안내와 지도는 [lab.json](src/content/lab.json)에서 수정합니다. 화면의 이메일 주소를 누르면 기본 메일 앱이 열립니다. 사이트는 지원서를 수집하지 않습니다.

## 개발과 배포

Node.js 24와 `package.json`에 지정한 pnpm을 사용합니다.

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run dev
```

### 브랜치에서 배포하기

GitHub Pages의 **Settings → Pages → Build and deployment**에서 **Deploy from a branch → main → /(root)** 를 사용하는 구성입니다. 루트의 [`.nojekyll`](.nojekyll)이 Jekyll 빌드를 건너뛰게 합니다.

1. 원본을 수정한 후 `pnpm run build`를 실행합니다. Astro가 `dist/`를 만들고 [배포 스크립트](scripts/build-pages.mjs)가 루트의 HTML과 정적 파일을 갱신합니다.
2. 원본과 함께 변경된 루트의 `*.html`, `_astro/`, `favicon.svg`, `robots.txt`, `sitemap-*.xml` 및 PDF가 있으면 `files/`를 커밋합니다. 처음 전환할 때는 `.nojekyll`과 워크플로 변경도 포함합니다. `dist/`는 커밋하지 않습니다.
3. `main`에 푸시하면 GitHub Pages가 브랜치의 파일을 게시합니다. **Actions → pages build and deployment**에서 배포 상태를 볼 수 있습니다.

루트의 HTML과 `_astro/`는 빌드 결과물입니다. 콘텐츠와 스타일은 `src/`, 정적 파일은 `public/`에서 수정합니다. 서버 환경에서 미리 보려면 `pnpm run preview`를 사용합니다.

[Build and deploy CTAL](.github/workflows/pages.yml)은 PR에서 빌드만 수행합니다. 별도로 `main`에서 **Run workflow**를 선택한 경우에만 `dist/`를 배포합니다. 이 수동 배포도 다음 브랜치 배포 때는 루트 파일로 교체됩니다.

기존 `/about.html`, `/publication.html`, `/people.html`, `/contact.html` 주소를 유지합니다. 프로젝트와 세미나의 옛 주소는 홈으로 연결됩니다.
