import { useEffect, useState, type AnchorHTMLAttributes, type MouseEvent } from 'react';

const NAV_EVENT = 'smartseas:navigate';

export function normalizePath(path: string): string {
  const clean = path.split('#')[0].split('?')[0].replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

export function navigate(to: string, replace = false) {
  if (/^https?:\/\//.test(to) || to.startsWith('mailto:') || to.startsWith('tel:')) {
    window.open(to, to.startsWith('http') ? '_blank' : '_self', 'noopener,noreferrer');
    return;
  }

  const [pathPart, hashPart] = to.split('#');
  const targetPath = pathPart ? normalizePath(pathPart) : normalizePath(window.location.pathname);
  const fullTarget = hashPart ? `${targetPath}#${hashPart}` : targetPath;

  if (replace) {
    window.history.replaceState({}, '', fullTarget);
  } else if (fullTarget !== `${normalizePath(window.location.pathname)}${window.location.hash}`) {
    window.history.pushState({}, '', fullTarget);
  }

  window.dispatchEvent(new Event(NAV_EVENT));

  if (hashPart) {
    requestAnimationFrame(() => {
      const el = document.getElementById(hashPart);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

export function useRoute(): string {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const sync = () => setPath(normalizePath(window.location.pathname));
    window.addEventListener('popstate', sync);
    window.addEventListener(NAV_EVENT, sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener(NAV_EVENT, sync);
    };
  }, []);

  return path;
}

interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
}

export function Link({ to, onClick, target, rel, ...rest }: LinkProps) {
  const isExternal = /^https?:\/\//.test(to) || to.startsWith('mailto:') || to.startsWith('tel:');

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || isExternal || target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey) {
      return;
    }
    e.preventDefault();
    navigate(to);
  };

  return (
    <a
      href={to}
      onClick={handleClick}
      target={isExternal ? target ?? '_blank' : target}
      rel={isExternal ? rel ?? 'noreferrer noopener' : rel}
      {...rest}
    />
  );
}
