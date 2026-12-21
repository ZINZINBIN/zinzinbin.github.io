# zinzinbin.github.io

Jinsu Kim의 개인 학술 홈페이지입니다. [Academic Pages](https://github.com/academicpages/academicpages.github.io) 테마(Jekyll)를 바탕으로, 메인을 **한 페이지 이력서형**으로 바꾼 구조입니다.

## 내용을 고치는 곳

| 메인 페이지 섹션 | 고칠 파일 | 새 항목 추가 방법 |
|---|---|---|
| 프로필 (왼쪽) | `_config.yml` 의 `author` | 값만 수정 |
| About | `_pages/about.md` (본문 + `interests`) | 본문 수정 |
| Research | `_research/*.md` | `_templates/research.md` 복사 |
| Publications | `_publications/*.md` | `_templates/publication.md` 복사 |
| Projects | `_projects/*.md` | `_templates/project.md` 복사 |
| Teaching | `_data/teaching.yml` | 파일 맨 위 주석의 템플릿 복사 |
| Education & Experience | `_data/education.yml`, `_data/experience.yml` | 〃 |
| Talks | `_data/talks.yml` | 〃 |
| Honors | `_data/honors.yml` | 〃 |
| CV | `files/academic_cv.pdf` + `_config.yml` 의 `cv.updated` | PDF 덮어쓰기 |
| 상단 메뉴 | `_data/navigation.yml` | 섹션 순서와 함께 맞추기 |

- 섹션 순서는 `_layouts/home.html` 의 include 순서로 정해집니다.
- 섹션별 HTML은 `_includes/home/<섹션>.html`, 스타일은 `assets/css/home.css` 에 있습니다.
- Research·Projects 항목의 본문을 비워 두면 메인 페이지의 [Details] 버튼이 자동으로 숨겨집니다.
- Publications 의 외부 링크 필드는 `link` 입니다. `url` 은 Jekyll 예약어라 쓰면 안 됩니다.

## 주소 구조

| 주소 | 내용 |
|---|---|
| `/` | 메인 (한 페이지) |
| `/research/<파일명>/` | 연구 상세 페이지 |
| `/projects/<파일명>/` | 프로젝트 상세 페이지 |
| `/publications/`, `/research/`, `/cv/`, `/about/` | 메인의 해당 섹션으로 자동 이동 |
| `/research/rl-control/`, `/research/data-assimilation-mhd/` | `/projects/...` 로 자동 이동 |

## 로컬에서 미리 보기

```bash
bundle install
bundle exec jekyll serve -l -H localhost   # http://localhost:4000
```

`jekyll build` 로 만든 파일을 다른 서버로 열면 CSS 주소가 실제 사이트(`https://zinzinbin.github.io`)를 가리켜 스타일이 깨져 보일 수 있습니다. 미리 보기는 `jekyll serve` 를 쓰세요.
