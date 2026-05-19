export function cookieAdapter() {
  return {
    set: (locale: string) => {
      document.cookie = `locale=${locale}; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`;
    },
    get: (): string | null => {
      const match = document.cookie.match(/(?:^|; )locale=([^;]*)/);
      return match ? decodeURIComponent(match[1]) : null;
    },
  };
}
