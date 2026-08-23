# Merseong.github.io

브라우저만으로 굴러가는 작은 도구 모음. <https://merseong.github.io>

헤더 / 카드 그리드 / 푸터가 전부인 정적 페이지입니다. 빌드 단계도, 외부 라이브러리도 없습니다.

## 구조

| 파일 | 역할 |
| --- | --- |
| `index.html` | 헤더 / 메인 / 푸터 |
| `styles.css` | CSS 변수 기반 라이트 + `prefers-color-scheme` 다크 |
| `services.json` | 카드 목록 |
| `src/app.js` | `services.json`을 읽어 카드 렌더 + 서비스 워커 등록 |
| `service-worker.js` | 앱 셸 캐시. `services.json`만 network-first |
| `pipe/` | Unity WebGL 빌드 산출물이라 이 레포에 둡니다 |

## 서비스 추가하기

하위 서비스는 **각자 별도 레포**에 두고, 그 레포에서 GitHub Pages를 켭니다.
프로젝트 Pages는 `https://merseong.github.io/<레포이름>/`으로 서빙되므로
여기에는 링크만 있으면 됩니다.

서비스 레포 쪽:

- `index.html`을 **레포 루트에** 둡니다. 하위 폴더에 넣으면 경로가 한 칸 더 깁니다
- `.nojekyll` 빈 파일을 같이 둡니다. 순수 정적 HTML에 Jekyll 처리가 필요 없습니다
- 레포 이름이 곧 URL이 됩니다

이 레포 쪽 — `services.json`에 객체 하나 추가:

```json
{
  "title": "색약 시뮬레이터",
  "description": "카메라 영상을 실시간으로 색약 시야로 변환합니다.",
  "href": "/colorblind-sim/",
  "tags": ["camera", "a11y"]
}
```

`services.json`은 network-first라 새로고침하면 바로 반영됩니다.

`index.html`의 `<noscript>` 폴백 목록에도 같은 링크를 넣어주세요.

## 로컬 실행

`services.json`을 `fetch`로 읽기 때문에 `file://`로 열면 카드가 뜨지 않습니다.

```sh
python3 -m http.server 8000
```

별도 레포에 있는 서비스로 가는 링크는 로컬에서 404입니다. Pages에 올라가야 이어집니다.
