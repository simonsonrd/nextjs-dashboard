'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import { ArrowPathIcon } from '@heroicons/react/24/outline';

function getTargetPath(href) {
  if (typeof href === 'string') {
    return href.split('?')[0];
  }

  if (href && typeof href === 'object' && typeof href.pathname === 'string') {
    return href.pathname;
  }

  return '';
}

export default function LoadingLink({
  href,
  children,
  className,
  spinnerClassName,
  showSpinner = true,
  onClick,
  ...rest
}) {
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(false);

  const targetPath = useMemo(() => getTargetPath(href), [href]);

  useEffect(() => {
    if (isLoading) {
      setIsLoading(false);
    }
  }, [pathname, isLoading]);

  function handleClick(event) {
    onClick?.(event);

    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      rest.target === '_blank'
    ) {
      return;
    }

    if (!targetPath || targetPath === pathname) {
      return;
    }

    setIsLoading(true);
  }

  return (
    <Link
      {...rest}
      href={href}
      className={className}
      onClick={handleClick}
      aria-busy={isLoading}
    >
      {children}
      {showSpinner && isLoading ? (
        <ArrowPathIcon
          className={clsx('h-4 w-4 animate-spin', spinnerClassName)}
          aria-hidden="true"
        />
      ) : null}
    </Link>
  );
}
