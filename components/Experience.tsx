import type { T } from '@/lib/i18n';

// The first development job, App Abundance, started in October 2022.
const START = { year: 2022, month: 10 };

// The home page is built again once a day, so the count keeps up by itself.
function sinceStart() {
  const now = new Date();
  const months = (now.getUTCFullYear() - START.year) * 12 + now.getUTCMonth() + 1 - START.month;
  return { years: Math.floor(months / 12), months: months % 12 };
}

export default function Experience({ t }: { t: T }) {
  const { years, months } = sinceStart();
  const text =
    months === 0 ? t('{years} years of experience')
    : months === 1 ? t('{years} years and 1 month of experience')
    : t('{years} years and {months} months of experience');
  return (
    <p className="years">
      <strong>{text.replace('{years}', String(years)).replace('{months}', String(months))}</strong>{' '}
      {t('building websites and software since October 2022.')}
    </p>
  );
}
