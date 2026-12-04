import React, { useEffect, useState } from 'react';
import { FaArrowUp } from 'react-icons/fa';

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-20 right-5 z-[80]">
      <button
        type="button"
        onClick={scrollToTop}
        className={`w-11 h-11 bg-black text-white border border-black hover:bg-white hover:text-black flex items-center justify-center transition-opacity duration-200 rounded-[6px] cursor-pointer ${
          visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        aria-label="Scroll to top"
      >
        <FaArrowUp size={13} />
      </button>
    </div>
  );
}
