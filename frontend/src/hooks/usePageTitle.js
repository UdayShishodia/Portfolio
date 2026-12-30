import { useEffect } from 'react';

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title
      ? `${title} | Uday Shishodia`
      : 'Uday Shishodia, software developer in Moncton';
  }, [title]);
}
