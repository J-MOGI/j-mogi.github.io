# ITBIT LAB 홈페이지와 블로그

기존 글을 복사해 `posts/영문-주소.md`를 작성합니다. 첫 줄은 제목, 다음 줄은 발행일 | 분류 | 카드 제목 | 요약 | assets/blog 내 PNG 파일명(확장자 제외) | 강조 문구입니다. 본문 이미지는 마크다운 이미지 문법을 쓰며 대체 문구가 캡션으로도 표시됩니다.

Node.js 20 이상에서 `npm ci` 후 `npm run build`를 실행합니다. 생성한 blog 폴더, sitemap.xml, robots.txt와 원고 및 이미지를 함께 커밋합니다. GitHub Pages는 main 루트의 정적 파일을 게시합니다. 배포 전 `python3 -m http.server 8080 --bind 127.0.0.1`로 확인할 수 있습니다.

블로그는 한국어로 제공됩니다. PicFit 할인 안내는 blog.js에 지정된 종료 시각 이후 숨겨집니다. 다른 앱 추가 시 build.mjs의 PicFit 전용 링크와 앱명을 구분하세요.
