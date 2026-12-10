# privacy-policy

N-Back 앱 소개 및 개인정보 처리방침 사이트 (SvelteKit → GitHub Pages)

## 페이지 URL (배포 후)

| 페이지 | 경로 |
|--------|------|
| 앱 소개 | `https://m6ydz642.github.io/privacy-policy/nback/intro/` |
| 개인정보 처리방침 | `https://m6ydz642.github.io/privacy-policy/nback/` |

루트(`/`)는 앱 소개(`/nback/intro/`)로 리다이렉트됩니다. 스토어·앱에 넣은 개인정보 URL `.../nback/` 은 그대로입니다.

## 로컬 개발

```bash
npm install
./serve.sh
```

또는:

```bash
npm run dev
```

- 앱 소개: http://localhost:5173/nback/intro/
- 개인정보: http://localhost:5173/nback/

프로덕션과 동일한 base path로 미리보기:

```bash
npm run build && npm run preview
```

## GitHub Pages 배포

**로컬에서 `npm run build` 한 뒤 `build/` 폴더를 직접 올릴 필요는 없습니다.**  
`master`에 push하면 GitHub Actions가 서버에서 빌드하고 배포합니다.

### 최초 1회 (404 / “index 파일 없음” 이 나올 때)

지금 저장소가 **브랜치의 README만 Jekyll로 보여 주는 모드**이면 `nback/` 아래에 `index.html`이 없어서 404가 납니다. (소스는 `src/`에만 있고, HTML은 빌드 결과물입니다.)

1. GitHub → **Settings → Pages**
2. **Build and deployment → Source** 를 **GitHub Actions** 로 바꿉니다.  
   (`Deploy from a branch` / `master` 로 되어 있으면 안 됩니다.)
3. **Actions** 탭 → **Deploy GitHub Pages** 워크플로 실행  
   - `master`에 방금 push 했으면 자동 실행됨  
   - 안 돌았으면 **Run workflow** 로 수동 실행
4. 1~2분 후 확인:
   - 앱 소개: https://m6ydz642.github.io/privacy-policy/nback/intro/
   - 개인정보: https://m6ydz642.github.io/privacy-policy/nback/

루트(`/`)만 README 스타일 페이지가 보이면 아직 **옛 배포 방식**입니다. 위 1~2단계를 다시 확인하세요.

## 프로젝트 구조

```
src/routes/nback/intro/+page.svelte  # 앱 소개
src/routes/nback/+page.svelte        # 개인정보 처리방침
static/nback/images/          # 스크린샷 (배포 경로: …/nback/images/)
nback/privacy_policy.md       # 방침 참고용 원문 (Markdown)
```

레거시 정적 HTML(`nback/index.html`, `nback/intro.html`)은 Svelte로 이전되었습니다. 수정은 `src/` 아래에서 하세요.