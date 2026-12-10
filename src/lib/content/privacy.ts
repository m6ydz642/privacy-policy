import type { Locale } from '$lib/routes';

export type PrivacyBlock =
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'box'; lines: string[] };

export type PrivacySection = {
  title: string;
  blocks: PrivacyBlock[];
};

export type PrivacyContent = {
  locale: Locale;
  htmlLang: string;
  title: string;
  heading: string;
  effectiveDate: string;
  backToIntro: string;
  langSwitch: string;
  sections: PrivacySection[];
  footer: string;
};

const contactKo: PrivacyBlock[] = [
  { type: 'p', text: '개인정보 보호 및 앱 이용에 관한 문의는 아래 이메일을 통해 접수할 수 있습니다.' },
  {
    type: 'box',
    lines: [
      '앱 이름: N-Back',
      '개인정보 보호 담당자: 김준영',
      '개발자 이메일: rokadol53@gmail.com',
    ],
  },
];

const contactEn: PrivacyBlock[] = [
  {
    type: 'p',
    text: 'For privacy or app-related inquiries, contact us at the email below.',
  },
  {
    type: 'box',
    lines: [
      'App name: N-Back',
      'Privacy contact: Junyoung Kim',
      'Developer email: rokadol53@gmail.com',
    ],
  },
];

export const privacyKo: PrivacyContent = {
  locale: 'ko',
  htmlLang: 'ko',
  title: 'N-Back 개인정보 처리방침 (Privacy Policy)',
  heading: '개인정보 처리방침 (Privacy Policy)',
  effectiveDate: '시행일: 2026년 11월 25일',
  backToIntro: '← 앱 소개로 돌아가기',
  langSwitch: 'English',
  footer: '본 개인정보 처리방침은 2026년 11월 25일부터 시행됩니다.',
  sections: [
    {
      title: '1. 개인정보 처리방침의 목적',
      blocks: [
        {
          type: 'p',
          text: '본 개인정보 처리방침은 N-Back 애플리케이션 (이하 “앱”) 이용자의 개인정보를 보호하고 개인정보의 수집, 이용, 제공 및 처리에 관한 사항을 안내하기 위해 마련되었습니다.',
        },
      ],
    },
    {
      title: '2. 개인정보의 수집 및 이용',
      blocks: [
        {
          type: 'p',
          text: '본 앱은 별도의 회원가입이나 로그인 절차를 요구하지 않으며, 이용자의 이름, 전화번호, 이메일 주소 등의 개인정보를 직접 수집하지 않습니다.',
        },
        {
          type: 'p',
          text: '다만, 광고 제공 및 서비스 품질 개선을 위해 제3자 광고 서비스인 Google AdMob을 통해 다음과 같은 정보가 자동으로 수집 및 처리될 수 있습니다.',
        },
        {
          type: 'ul',
          items: [
            '기기 정보 및 운영체제 정보',
            '광고 식별자(IDFA) 및 기타 기기 식별자',
            'IP 주소',
            '대략적인 위치 정보',
            '앱 이용 및 제품 상호작용 정보',
            '광고 노출, 클릭 및 상호작용 정보',
            '충돌 및 오류 정보',
            '성능 데이터',
            '기타 진단 정보',
          ],
        },
        {
          type: 'p',
          text: '수집되는 정보의 범위는 이용자의 개인정보 보호 설정, 추적 권한 및 광고 서비스 설정에 따라 달라질 수 있습니다.',
        },
      ],
    },
    {
      title: '3. 개인정보의 이용 목적',
      blocks: [
        { type: 'p', text: '수집된 정보는 다음과 같은 목적으로 이용될 수 있습니다.' },
        {
          type: 'ul',
          items: [
            '제3자 광고 제공',
            '이용자 관심사에 기반한 맞춤형 광고 제공',
            '광고 성과 측정 및 분석',
            '앱 이용 현황 및 상호작용 분석',
            '앱의 안정성 및 성능 개선',
            '오류 분석 및 서비스 품질 향상',
            '부정 이용 및 광고 사기 방지',
          ],
        },
      ],
    },
    {
      title: '4. 제3자 서비스',
      blocks: [
        { type: 'p', text: '본 앱은 광고 제공을 위해 Google AdMob 및 Google Mobile Ads SDK를 사용합니다.' },
        {
          type: 'p',
          text: 'Google AdMob은 자체 개인정보 처리방침에 따라 이용자의 정보를 수집, 이용 및 처리할 수 있으며, 광고 제공 및 분석을 목적으로 관련 정보를 처리하거나 공유할 수 있습니다.',
        },
        {
          type: 'p',
          text: '해당 정보는 Google의 글로벌 서비스 운영 과정에서 이용자가 거주하는 국가 외의 지역에서 처리되거나 저장될 수 있습니다.',
        },
        { type: 'p', text: 'Google의 개인정보 처리에 관한 자세한 내용은 다음 페이지에서 확인할 수 있습니다.' },
        {
          type: 'box',
          lines: [
            'Google 개인정보 처리방침: https://policies.google.com/privacy',
            'Google 광고 관련 개인정보 안내: https://policies.google.com/technologies/ads',
          ],
        },
      ],
    },
    {
      title: '5. 맞춤형 광고 및 추적 권한',
      blocks: [
        {
          type: 'p',
          text: '본 앱은 Apple의 App Tracking Transparency(ATT) 정책에 따라 이용자 추적에 대한 권한을 요청할 수 있습니다.',
        },
        {
          type: 'p',
          text: '이용자가 추적을 허용하는 경우 광고 식별자(IDFA) 등의 정보를 활용하여 다른 앱 및 웹사이트에서의 활동과 관련된 정보를 기반으로 맞춤형 광고가 제공될 수 있습니다.',
        },
        {
          type: 'p',
          text: '이용자가 추적을 허용하지 않는 경우 Apple이 정의하는 이용자 추적을 수행하지 않습니다. 다만, 비맞춤형 광고 제공, 광고 성과 측정, 보안 및 부정 이용 방지 등을 위한 일부 정보는 처리될 수 있습니다.',
        },
        { type: 'p', text: '이용자는 다음 경로를 통해 언제든지 추적 권한을 변경하거나 철회할 수 있습니다.' },
        { type: 'box', lines: ['iOS 설정 → 개인정보 보호 및 보안 → 추적 → N-Back'] },
        {
          type: 'p',
          text: '추적 권한을 거부하거나 철회하더라도 앱의 기본 기능 및 게임 이용에는 제한이 없습니다.',
        },
      ],
    },
    {
      title: '6. 개인정보의 보유 및 파기',
      blocks: [
        { type: 'p', text: '본 앱은 이용자의 개인정보를 별도의 자체 서버에 저장하지 않습니다.' },
        {
          type: 'p',
          text: '게임 기록, 점수 및 사용자 설정 등 기기에 저장되는 데이터는 앱 삭제 등을 통해 제거할 수 있습니다.',
        },
        {
          type: 'p',
          text: '제3자 서비스에서 수집 및 처리하는 정보의 보유 기간과 파기 절차는 해당 서비스의 개인정보 처리방침 및 관련 법령에 따릅니다.',
        },
      ],
    },
    {
      title: '7. 아동의 개인정보 보호',
      blocks: [
        { type: 'p', text: '본 앱은 아동의 개인정보를 의도적으로 직접 수집하지 않습니다.' },
        {
          type: 'p',
          text: '관련 법령에 따라 보호가 필요한 아동의 개인정보가 부적절하게 수집된 사실을 확인한 경우 해당 정보의 삭제 요청 등 필요한 조치를 취합니다.',
        },
      ],
    },
    {
      title: '8. 이용자의 권리 및 행사 방법',
      blocks: [
        { type: 'p', text: '이용자는 관련 법령에 따라 다음과 같은 권리를 행사할 수 있습니다.' },
        {
          type: 'ul',
          items: [
            '개인정보 열람 요청',
            '개인정보 정정 및 삭제 요청',
            '개인정보 처리 정지 요청',
            '개인정보 수집 및 이용에 대한 동의 철회',
            '광고 추적 권한 거부 및 철회',
          ],
        },
        { type: 'p', text: '개인정보 보호와 관련된 요청은 개발자 문의 이메일을 통해 접수할 수 있습니다.' },
        {
          type: 'p',
          text: 'Google AdMob에서 직접 수집 및 처리한 정보에 대해서는 Google이 제공하는 개인정보 관리 기능을 통해 관련 권리를 행사할 수 있습니다.',
        },
        { type: 'box', lines: ['Google 개인정보 관리: https://myaccount.google.com/data-and-privacy'] },
      ],
    },
    {
      title: '9. 개인정보의 안전성 확보',
      blocks: [
        {
          type: 'p',
          text: '본 앱은 이용자의 개인정보 보호를 위해 관련 법령 및 플랫폼의 개인정보 보호 정책에 따른 보호조치를 적용합니다.',
        },
        {
          type: 'p',
          text: '제3자 서비스를 통해 처리되는 정보는 해당 서비스 제공자의 개인정보 보호 및 보안 정책에 따라 관리됩니다.',
        },
      ],
    },
    {
      title: '10. 개인정보 처리방침의 변경',
      blocks: [
        {
          type: 'p',
          text: '본 개인정보 처리방침은 관련 법령, 서비스 변경, 광고 서비스 및 운영 정책에 따라 수정될 수 있습니다.',
        },
        {
          type: 'p',
          text: '변경 사항은 본 페이지를 통해 안내하며, 변경된 개인정보 처리방침은 명시된 시행일부터 적용됩니다.',
        },
      ],
    },
    {
      title: '11. 개인정보 보호 및 문의처',
      blocks: contactKo,
    },
  ],
};

export const privacyEn: PrivacyContent = {
  locale: 'en',
  htmlLang: 'en',
  title: 'N-Back Privacy Policy',
  heading: 'Privacy Policy',
  effectiveDate: 'Effective date: November 25, 2026',
  backToIntro: '← Back to app overview',
  langSwitch: '한국어',
  footer: 'This Privacy Policy is effective as of November 25, 2026.',
  sections: [
    {
      title: '1. Purpose',
      blocks: [
        {
          type: 'p',
          text: 'This Privacy Policy explains how the N-Back application (the “App”) handles personal information, including what may be collected, how it is used, and your choices.',
        },
      ],
    },
    {
      title: '2. Information We Collect and Use',
      blocks: [
        {
          type: 'p',
          text: 'The App does not require sign-up or login and does not directly collect personal details such as your name, phone number, or email address.',
        },
        {
          type: 'p',
          text: 'For ads and service improvement, Google AdMob may automatically collect and process information such as:',
        },
        {
          type: 'ul',
          items: [
            'Device and operating system information',
            'Advertising identifiers (IDFA) and other device identifiers',
            'IP address',
            'Approximate location',
            'App usage and product interaction data',
            'Ad impressions, clicks, and interactions',
            'Crash and error data',
            'Performance data',
            'Other diagnostic information',
          ],
        },
        {
          type: 'p',
          text: 'What is collected may vary based on your privacy settings, tracking choices, and ad preferences.',
        },
      ],
    },
    {
      title: '3. How Information Is Used',
      blocks: [
        { type: 'p', text: 'Information may be used for purposes including:' },
        {
          type: 'ul',
          items: [
            'Serving third-party advertisements',
            'Personalized ads based on interests',
            'Measuring and analyzing ad performance',
            'Understanding app usage and interactions',
            'Improving stability and performance',
            'Analyzing errors and improving quality',
            'Preventing fraud and abuse',
          ],
        },
      ],
    },
    {
      title: '4. Third-Party Services',
      blocks: [
        {
          type: 'p',
          text: 'The App uses Google AdMob and the Google Mobile Ads SDK to show ads.',
        },
        {
          type: 'p',
          text: 'Google AdMob may collect, use, and process information under its own privacy policy and may share data for advertising and analytics.',
        },
        {
          type: 'p',
          text: 'Data may be processed or stored outside your country as part of Google’s global operations.',
        },
        { type: 'p', text: 'See Google’s policies for details:' },
        {
          type: 'box',
          lines: [
            'Google Privacy Policy: https://policies.google.com/privacy',
            'Google Ads & privacy: https://policies.google.com/technologies/ads',
          ],
        },
      ],
    },
    {
      title: '5. Personalized Ads and Tracking (ATT)',
      blocks: [
        {
          type: 'p',
          text: 'The App may request permission to track you under Apple’s App Tracking Transparency (ATT) policy.',
        },
        {
          type: 'p',
          text: 'If you allow tracking, identifiers such as IDFA may be used to deliver personalized ads based on activity across apps and websites.',
        },
        {
          type: 'p',
          text: 'If you do not allow tracking, we do not perform tracking as defined by Apple. Some data may still be processed for non-personalized ads, measurement, security, and fraud prevention.',
        },
        { type: 'p', text: 'You can change or revoke tracking permission at any time:' },
        { type: 'box', lines: ['iOS Settings → Privacy & Security → Tracking → N-Back'] },
        {
          type: 'p',
          text: 'Denying or revoking tracking does not limit core App features or gameplay.',
        },
      ],
    },
    {
      title: '6. Retention and Deletion',
      blocks: [
        { type: 'p', text: 'The App does not store your personal information on its own servers.' },
        {
          type: 'p',
          text: 'Data stored on your device (scores, settings, etc.) can be removed by deleting the App.',
        },
        {
          type: 'p',
          text: 'Retention and deletion of data processed by third parties follow their privacy policies and applicable law.',
        },
      ],
    },
    {
      title: "7. Children's Privacy",
      blocks: [
        { type: 'p', text: 'The App does not knowingly collect personal information from children directly.' },
        {
          type: 'p',
          text: 'If we learn that a child’s information was collected improperly, we will take steps such as deletion upon request, as required by law.',
        },
      ],
    },
    {
      title: '8. Your Rights',
      blocks: [
        { type: 'p', text: 'Depending on applicable law, you may have the right to:' },
        {
          type: 'ul',
          items: [
            'Access your personal information',
            'Request correction or deletion',
            'Request restriction of processing',
            'Withdraw consent where applicable',
            'Opt out of or revoke ad tracking',
          ],
        },
        { type: 'p', text: 'Privacy-related requests can be sent to the developer email below.' },
        {
          type: 'p',
          text: 'For data processed directly by Google AdMob, you may use Google’s privacy controls to exercise your rights.',
        },
        { type: 'box', lines: ['Google data & privacy: https://myaccount.google.com/data-and-privacy'] },
      ],
    },
    {
      title: '9. Security',
      blocks: [
        {
          type: 'p',
          text: 'We apply safeguards consistent with applicable laws and platform privacy requirements.',
        },
        {
          type: 'p',
          text: 'Information processed by third parties is governed by those providers’ security and privacy practices.',
        },
      ],
    },
    {
      title: '10. Changes to This Policy',
      blocks: [
        {
          type: 'p',
          text: 'We may update this Privacy Policy due to legal, service, advertising, or operational changes.',
        },
        {
          type: 'p',
          text: 'Updates will be posted on this page and apply from the stated effective date.',
        },
      ],
    },
    {
      title: '11. Contact',
      blocks: contactEn,
    },
  ],
};
