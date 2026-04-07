import React from 'react';
import { Link as RouterLink } from 'react-router-dom';

const Link = React.forwardRef<HTMLAnchorElement, any>(({ href, children, ...props }, ref) => {
  return (
    <RouterLink to={href} ref={ref} {...props}>
      {children}
    </RouterLink>
  );
});

Link.displayName = 'NextLinkMock';

export default Link;
