# Yang Min-Seo · 양민서

AI Researcher 개인 홈페이지입니다.

- 웹사이트: https://minseoyang.github.io/
- GitHub: https://github.com/minseoyang
- 이메일: msyang@sju.ac.kr

## 구성

Introduction, Research, News, Education으로 구성한 한국어 연구자 홈페이지입니다.
HTML, CSS, JavaScript로 작성해 별도의 설치나 빌드 과정 없이 GitHub Pages에서 제공합니다.

## 내용 수정

- `profile-data.js`: 프로필, 연락처, 연구 관심 분야, News, 논문, 특허, 연구 과제
- `index.html`: 소개와 학력 본문
- `styles.css`: 디자인과 반응형 배치
- `app.js`: 목록 표시와 연구 관심 분야 상세 보기
- `yang-min-seo.png`, `research-workspace.png`, `favicon.svg`: 프로필 사진, 배경, 아이콘

CV를 추가할 때는 `cv.pdf`를 업로드하고 `profile-data.js`의 `cvUrl`을 `'cv.pdf'`로 변경합니다.

## GitHub Pages

저장소 Settings → Pages에서 Source를 **Deploy from a branch**, Branch를 **main / (root)** 로 설정합니다.
이후 main 브랜치에 커밋하면 GitHub Pages가 변경 사항을 배포합니다.
`.nojekyll`은 정적 파일을 그대로 제공하기 위한 파일입니다.

## 로컬 미리보기

Python이 설치되어 있다면 이 폴더에서 `python -m http.server 4173`을 실행한 뒤 http://localhost:4173 에 접속합니다.