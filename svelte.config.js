import adapter from '@sveltejs/adapter-static';

const base = process.env.BASE_PATH ?? '';

/** @type {import('@sveltejs/kit').Config} */
const config = {
  kit: {
    adapter: adapter({
      pages: 'build',
      assets: 'build',
      strict: true,
    }),
    paths: {
      base,
      // 상대 href(../nback/)가 되면 /nback/nback/ 로 깨지므로 루트 기준 절대 경로 사용
      relative: false,
    },
  },
};

export default config;