import { type ComponentProps, type FC } from 'react';
import { Link } from 'react-router-dom';

interface RouteLinkProps extends Omit<ComponentProps<typeof Link>, 'onClick'> {
  onFollow: () => void;
}

/** Internal link that crawlers can follow. Plain clicks go through `onFollow`, which plays the page wipe. */
export const RouteLink: FC<RouteLinkProps> = ({ onFollow, ...props }) => (
  <Link
    {...props}
    onClick={(e) => {
      // Let the browser open new tabs and windows itself
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      onFollow();
    }}
  />
);
