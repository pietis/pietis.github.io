# pietis.github.io

Jekyll로 만든 개인 홈페이지입니다. `main`에 push하면 GitHub Pages가 빌드합니다.

| 바꿀 것 | 파일 |
|---|---|
| 이름, 사진, 링크 | `_config.yml` |
| 소개 문장 | `index.html` 위쪽 |
| 연구 목록 (지금은 항목이 모두 주석 처리됨) | `_data/research.yml` |
| 프로젝트 목록 | `_data/projects.yml` |
| 경력, 기타 경력, 수상 | `_data/experience.yml`, `_data/other_experience.yml`, `_data/awards.yml` |
| 영상, 사진 | `assets/videos`, `assets/images` |

아직 채우지 않은 곳은 `TODO`로 검색하면 나옵니다.

로컬 미리보기: `bundle install` 후 `bundle exec jekyll serve`, 그다음 http://localhost:4000

레이아웃은 [Jon Barron의 홈페이지](https://jonbarron.info/)를 참고했습니다.
