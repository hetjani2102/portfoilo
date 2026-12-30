import { useEffect } from 'react';

export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — Het Jani` : 'Het Jani — Software Developer';
  }, [title]);
}
