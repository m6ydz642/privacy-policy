<script lang="ts">
  import { base } from '$app/paths';
  import '$lib/styles/privacy.css';

  const introHref = `${base}/nback/intro/`;
</script>

<svelte:head>
  <title>N-Back 개인정보 처리방침 (Privacy Policy)</title>
  <meta name="color-scheme" content="light dark" />
</svelte:head>

<div class="privacy">
  <p class="top-bar">
    <a href={introHref}>← 앱 소개로 돌아가기</a>
  </p>

  <header>
    <h1>개인정보 처리방침 (Privacy Policy)</h1>
    <p class="effective-date">시행일: 2026년 11월 25일</p>
  </header>

  <main>
    <section>
      <h2>1. 개인정보 처리방침의 목적</h2>
      <p>
        본 개인정보 처리방침은 N-Back 애플리케이션 (이하 “앱”) 이용자의 개인정보를 보호하고 개인정보의
        수집, 이용, 제공 및 처리에 관한 사항을 안내하기 위해 마련되었습니다.
      </p>
    </section>

    <section>
      <h2>2. 개인정보의 수집 및 이용</h2>
      <p>
        본 앱은 별도의 회원가입이나 로그인 절차를 요구하지 않으며, 이용자의 이름, 전화번호, 이메일
        주소 등의 개인정보를 직접 수집하지 않습니다.
      </p>
      <p>
        다만, 광고 제공 및 서비스 품질 개선을 위해 제3자 광고 서비스인 Google AdMob을 통해 다음과
        같은 정보가 자동으로 수집 및 처리될 수 있습니다.
      </p>
      <ul>
        <li>기기 정보 및 운영체제 정보</li>
        <li>광고 식별자(IDFA) 및 기타 기기 식별자</li>
        <li>IP 주소</li>
        <li>대략적인 위치 정보</li>
        <li>앱 이용 및 제품 상호작용 정보</li>
        <li>광고 노출, 클릭 및 상호작용 정보</li>
        <li>충돌 및 오류 정보</li>
        <li>성능 데이터</li>
        <li>기타 진단 정보</li>
      </ul>
      <p>
        수집되는 정보의 범위는 이용자의 개인정보 보호 설정, 추적 권한 및 광고 서비스 설정에 따라
        달라질 수 있습니다.
      </p>
    </section>

    <section>
      <h2>3. 개인정보의 이용 목적</h2>
      <p>수집된 정보는 다음과 같은 목적으로 이용될 수 있습니다.</p>
      <ul>
        <li>제3자 광고 제공</li>
        <li>이용자 관심사에 기반한 맞춤형 광고 제공</li>
        <li>광고 성과 측정 및 분석</li>
        <li>앱 이용 현황 및 상호작용 분석</li>
        <li>앱의 안정성 및 성능 개선</li>
        <li>오류 분석 및 서비스 품질 향상</li>
        <li>부정 이용 및 광고 사기 방지</li>
      </ul>
    </section>

    <section>
      <h2>4. 제3자 서비스</h2>
      <p>본 앱은 광고 제공을 위해 Google AdMob 및 Google Mobile Ads SDK를 사용합니다.</p>
      <p>
        Google AdMob은 자체 개인정보 처리방침에 따라 이용자의 정보를 수집, 이용 및 처리할 수
        있으며, 광고 제공 및 분석을 목적으로 관련 정보를 처리하거나 공유할 수 있습니다.
      </p>
      <p>
        해당 정보는 Google의 글로벌 서비스 운영 과정에서 이용자가 거주하는 국가 외의 지역에서
        처리되거나 저장될 수 있습니다.
      </p>
      <p>Google의 개인정보 처리에 관한 자세한 내용은 다음 페이지에서 확인할 수 있습니다.</p>
      <div class="info-box">
        <p>
          <strong>Google 개인정보 처리방침</strong><br />
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
            https://policies.google.com/privacy
          </a>
        </p>
        <p>
          <strong>Google 광고 관련 개인정보 안내</strong><br />
          <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">
            https://policies.google.com/technologies/ads
          </a>
        </p>
      </div>
    </section>

    <section>
      <h2>5. 맞춤형 광고 및 추적 권한</h2>
      <p>
        본 앱은 Apple의 App Tracking Transparency(ATT) 정책에 따라 이용자 추적에 대한 권한을 요청할
        수 있습니다.
      </p>
      <p>
        이용자가 추적을 허용하는 경우 광고 식별자(IDFA) 등의 정보를 활용하여 다른 앱 및 웹사이트에서의
        활동과 관련된 정보를 기반으로 맞춤형 광고가 제공될 수 있습니다.
      </p>
      <p>
        이용자가 추적을 허용하지 않는 경우 Apple이 정의하는 이용자 추적을 수행하지 않습니다. 다만,
        비맞춤형 광고 제공, 광고 성과 측정, 보안 및 부정 이용 방지 등을 위한 일부 정보는 처리될 수
        있습니다.
      </p>
      <p>이용자는 다음 경로를 통해 언제든지 추적 권한을 변경하거나 철회할 수 있습니다.</p>
      <div class="info-box">iOS 설정 → 개인정보 보호 및 보안 → 추적 → N-Back</div>
      <p>추적 권한을 거부하거나 철회하더라도 앱의 기본 기능 및 게임 이용에는 제한이 없습니다.</p>
    </section>

    <section>
      <h2>6. 개인정보의 보유 및 파기</h2>
      <p>본 앱은 이용자의 개인정보를 별도의 자체 서버에 저장하지 않습니다.</p>
      <p>게임 기록, 점수 및 사용자 설정 등 기기에 저장되는 데이터는 앱 삭제 등을 통해 제거할 수 있습니다.</p>
      <p>
        제3자 서비스에서 수집 및 처리하는 정보의 보유 기간과 파기 절차는 해당 서비스의 개인정보
        처리방침 및 관련 법령에 따릅니다.
      </p>
    </section>

    <section>
      <h2>7. 아동의 개인정보 보호</h2>
      <p>본 앱은 아동의 개인정보를 의도적으로 직접 수집하지 않습니다.</p>
      <p>
        관련 법령에 따라 보호가 필요한 아동의 개인정보가 부적절하게 수집된 사실을 확인한 경우 해당
        정보의 삭제 요청 등 필요한 조치를 취합니다.
      </p>
    </section>

    <section>
      <h2>8. 이용자의 권리 및 행사 방법</h2>
      <p>이용자는 관련 법령에 따라 다음과 같은 권리를 행사할 수 있습니다.</p>
      <ul>
        <li>개인정보 열람 요청</li>
        <li>개인정보 정정 및 삭제 요청</li>
        <li>개인정보 처리 정지 요청</li>
        <li>개인정보 수집 및 이용에 대한 동의 철회</li>
        <li>광고 추적 권한 거부 및 철회</li>
      </ul>
      <p>개인정보 보호와 관련된 요청은 개발자 문의 이메일을 통해 접수할 수 있습니다.</p>
      <p>
        Google AdMob에서 직접 수집 및 처리한 정보에 대해서는 Google이 제공하는 개인정보 관리 기능을
        통해 관련 권리를 행사할 수 있습니다.
      </p>
      <div class="info-box">
        <strong>Google 개인정보 관리</strong><br />
        <a href="https://myaccount.google.com/data-and-privacy" target="_blank" rel="noopener noreferrer">
          https://myaccount.google.com/data-and-privacy
        </a>
      </div>
    </section>

    <section>
      <h2>9. 개인정보의 안전성 확보</h2>
      <p>
        본 앱은 이용자의 개인정보 보호를 위해 관련 법령 및 플랫폼의 개인정보 보호 정책에 따른
        보호조치를 적용합니다.
      </p>
      <p>
        제3자 서비스를 통해 처리되는 정보는 해당 서비스 제공자의 개인정보 보호 및 보안 정책에 따라
        관리됩니다.
      </p>
    </section>

    <section>
      <h2>10. 개인정보 처리방침의 변경</h2>
      <p>
        본 개인정보 처리방침은 관련 법령, 서비스 변경, 광고 서비스 및 운영 정책에 따라 수정될 수
        있습니다.
      </p>
      <p>
        변경 사항은 본 페이지를 통해 안내하며, 변경된 개인정보 처리방침은 명시된 시행일부터
        적용됩니다.
      </p>
    </section>

    <section>
      <h2>11. 개인정보 보호 및 문의처</h2>
      <p>개인정보 보호 및 앱 이용에 관한 문의는 아래 이메일을 통해 접수할 수 있습니다.</p>
      <div class="info-box">
        <p><strong>앱 이름:</strong> N-Back</p>
        <p><strong>개인정보 보호 담당자:</strong> 앱 개발자</p>
        <p><strong>개발자 이메일:</strong> rokadol53@gmail.com</p>
      </div>
    </section>
  </main>

  <footer>
    <p>본 개인정보 처리방침은 2026년 11월 25일부터 시행됩니다.</p>
  </footer>
</div>