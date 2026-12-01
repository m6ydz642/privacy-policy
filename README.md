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

1. GitHub 저장소 **Settings → Pages**
2. **Build and deployment** → Source: **GitHub Actions**
3. `master` 브랜치에 push하면 `.github/workflows/deploy-pages.yml` 이 빌드 후 배포합니다.

## 프로젝트 구조

```
src/routes/nback/intro/+page.svelte  # 앱 소개
src/routes/nback/+page.svelte        # 개인정보 처리방침
static/images/                # 스크린샷
nback/privacy_policy.md       # 방침 참고용 원문 (Markdown)
```

레거시 정적 HTML(`nback/index.html`, `nback/intro.html`)은 Svelte로 이전되었습니다. 수정은 `src/` 아래에서 하세요.