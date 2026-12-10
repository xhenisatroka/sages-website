import { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { useLocalizedPath } from '../hooks/useLang.js';
import { prefetchRoute } from '../routes/pageLoaders.js';

/**
 * A router link that adds the current language prefix and warms the target page's chunk
 * on hover or focus. `to` is the app path without the language, e.g. "services/travel-tourism".
 */
const LocalLink = forwardRef(function LocalLink({ to = '', onMouseEnter, onFocus, ...rest }, ref) {
  const lp = useLocalizedPath();
  const warm = () => prefetchRoute(to);
  return (
    <Link
      ref={ref}
      to={lp(to)}
      onMouseEnter={(e) => {
        warm();
        onMouseEnter?.(e);
      }}
      onFocus={(e) => {
        warm();
        onFocus?.(e);
      }}
      {...rest}
    />
  );
});

export default LocalLink;
