<script lang="ts">
  import { base } from '$app/paths';
  import '$lib/styles/landing.css';

  const img = (name: string) => `${base}/images/${name}`;
  const privacyHref = `${base}/nback/`;
</script>

<svelte:head>
  <title>N-Back 트레이닝 — 앱 소개</title>
  <meta
    name="description"
    content="N-Back 트레이닝 — 기억력과 집중력을 위한 두뇌 훈련 앱"
  />
  <meta name="color-scheme" content="dark" />
</svelte:head>

<div class="landing">
  <header class="site-header">
    <div class="header-inner">
      <a class="logo" href="#top">N<span>-BACK</span> / TRAINING</a>
      <nav aria-label="주요 링크">
        <a href="#home">홈</a>
        <a href="#game">게임</a>
        <a href="#guide">가이드</a>
        <a href={privacyHref}>개인정보 처리방침</a>
      </nav>
    </div>
  </header>

  <main id="top">
    <section class="hero" aria-labelledby="hero-title">
      <p class="eyebrow">N-BACK / TRAINING</p>
      <h1 id="hero-title">
        매일 만나는<br />
        <span class="gradient">N-Back 트레이닝</span>
      </h1>
      <p class="hero-lead">
        기억력과 집중력을 위한 두뇌 훈련. 작업기억력 · 집중력 · 인지기능 향상을 한 앱에서.
      </p>
      <div class="hero-cta">
        <a class="btn btn-primary" href="#game">앱 둘러보기</a>
        <a class="btn btn-ghost" href={privacyHref}>개인정보 처리방침</a>
      </div>
      <div class="pill-row" aria-label="핵심 키워드">
        <span class="pill">작업기억력</span>
        <span class="pill">2-Back ~ 5-Back</span>
        <span class="pill">훈련 가이드</span>
        <span class="pill">다크 테마 UI</span>
      </div>
    </section>

    <section class="section" aria-label="앱 화면 소개">
      <article id="home" class="feature">
        <div class="feature-copy">
          <span class="feature-tag">HOME</span>
          <h2>매일 만나는 <em>N-Back 트레이닝</em></h2>
          <p>기억력과 집중력을 위한 두뇌 훈련을 간단한 홈 화면에서 시작하세요.</p>
          <ul>
            <li>게임 시작 — N-Back 훈련을 바로 시작합니다</li>
            <li>훈련 가이드 — 방법, 효과, 연습 팁을 한곳에서 확인</li>
            <li>작업기억력 · 집중력 · 인지기능 향상을 한눈에 안내</li>
          </ul>
        </div>
        <figure class="feature-visual">
          <div class="visual-frame">
            <img
              src={img('home.png')}
              width="786"
              height="1704"
              alt="N-Back 트레이닝 앱 홈 화면: 게임 시작과 훈련 가이드 메뉴"
            />
          </div>
        </figure>
      </article>

      <article id="game" class="feature reverse">
        <div class="feature-copy">
          <span class="feature-tag">GAME</span>
          <h2>기억하고 판단하는 <em>N-Back 게임</em></h2>
          <p>2-Back부터 5-Back까지 단계별 훈련으로 난이도를 조절합니다.</p>
          <ul>
            <li>현재 자극이 N라운드 전과 같은지 O / X로 빠르게 판단</li>
            <li>진행, 정답, 오답을 실시간으로 확인</li>
            <li>N 값을 바꿔 기억 범위와 난이도를 직접 선택</li>
          </ul>
        </div>
        <figure class="feature-visual">
          <div class="visual-frame">
            <img
              src={img('game.png')}
              width="786"
              height="1704"
              alt="3-Back 게임 화면: 숫자 자극과 일치·불일치 버튼, N 선택"
            />
          </div>
        </figure>
      </article>

      <article id="guide" class="feature">
        <div class="feature-copy">
          <span class="feature-tag">GUIDE</span>
          <h2>처음이라도 쉽게 <em class="pink">훈련 가이드</em></h2>
          <p>게임 방법과 N-Back의 원리를 한눈에 익힐 수 있습니다.</p>
          <ul>
            <li>플레이 화면 예시로 O(일치) / X(불일치) 규칙을 시각적으로 설명</li>
            <li>N-Back이 무엇인지, N 값이 커질수록 어떻게 어려워지는지 안내</li>
            <li>처음 사용자도 바로 연습할 수 있도록 구성</li>
          </ul>
        </div>
        <figure class="feature-visual">
          <div class="visual-frame">
            <img
              src={img('guide.png')}
              width="786"
              height="1704"
              alt="훈련 가이드 화면: N-Back 플레이 예시와 설명"
            />
          </div>
        </figure>
      </article>
    </section>

    <section class="highlights" aria-label="앱 특징 요약">
      <div class="highlights-grid">
        <div class="card">
          <h3>인지 훈련</h3>
          <p>
            연속되는 자극을 기억하며 N 단계 이전과 비교하는 과학적으로 알려진 과제 기반
            훈련입니다.
          </p>
        </div>
        <div class="card">
          <h3>단계별 난이도</h3>
          <p>2-Back부터 5-Back까지 선택해 자신의 수준에 맞춰 점진적으로 도전할 수 있습니다.</p>
        </div>
        <div class="card">
          <h3>가이드 내장</h3>
          <p>별도 검색 없이 앱 안에서 규칙과 팁을 확인하고 바로 훈련으로 이어갈 수 있습니다.</p>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <p><strong>N-Back 트레이닝</strong></p>
    <p><a href={privacyHref}>개인정보 처리방침</a></p>
    <p>© N-Back Training</p>
  </footer>
</div>