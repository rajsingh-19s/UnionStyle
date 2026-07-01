import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    
    const forceInstantScroll = () => {
      
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    
    forceInstantScroll();

   
    const timeoutId = setTimeout(forceInstantScroll, 10);

    return () => clearTimeout(timeoutId);
  }, [pathname]);

  return null;
}