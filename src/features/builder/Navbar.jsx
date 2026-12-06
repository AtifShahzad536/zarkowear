import React, { useState, useRef, useEffect, useSyncExternalStore } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HiOutlineSaveAs, HiOutlineCubeTransparent, HiOutlineArrowLeft } from 'react-icons/hi';
import { toast } from 'react-hot-toast';
import { VscHistory } from 'react-icons/vsc';
import { BiUndo, BiRedo, BiHelpCircle, BiBell, BiChevronDown, BiCart } from 'react-icons/bi';
import { canUndo, canRedo, subscribeUndoRedo } from './undoMiddleware';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4001';

const Navbar = ({ onBack, backTo, isEditor = false }) => {
  const [activeMenu, setActiveMenu] = useState(null);
  const barRef = useRef(null);
  const hasUndo = useSyncExternalStore(subscribeUndoRedo, canUndo);
  const hasRedo = useSyncExternalStore(subscribeUndoRedo, canRedo);

  useEffect(() => {
    const handler = (e) => {
      if (barRef.current && !barRef.current.contains(e.target)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  let menuData = [
    {
      label: 'Options',
      items: [
        {
          label: 'Upload 3D Template (.glb)', icon: <HiOutlineCubeTransparent />, action: () => {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = '.glb,.gltf';
            input.onchange = (e) => {
              const file = e.target.files[0];
              if (file) {
                const toastId = toast.loading('Uploading 3D template to server...');
                const formData = new FormData();
                formData.append('file', file);

                fetch(`${API_BASE}/api/model/upload`, {
                  method: 'POST',
                  headers: {
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
                  },
                  body: formData
                })
                  .then(res => res.json())
                  .then(data => {
                    if (data.success && data.url) {
                      toast.success('3D template uploaded and ready!', { id: toastId });
                      window.dispatchEvent(new CustomEvent('eay:importModel', { detail: data.url }));
                    } else {
                      toast.error(data.message || 'Failed to upload template.', { id: toastId });
                    }
                  })
                  .catch(err => {
                    console.error('Model upload error:', err);
                    toast.error('Network error during upload.', { id: toastId });
                  });
              }
            };
            input.click();
          }
        },
        { label: 'Save Design Blueprint', icon: <HiOutlineSaveAs />, action: () => window.dispatchEvent(new CustomEvent('eay:save')) },
      ]
    },
    {
      label: 'History',
      items: [
        { label: 'Undo Action', action: () => window.dispatchEvent(new CustomEvent('eay:undo')), disabled: !hasUndo },
        { label: 'Redo Action', action: () => window.dispatchEvent(new CustomEvent('eay:redo')), disabled: !hasRedo },
        { type: 'separator' },
        { label: 'Reset Design Colors', icon: <VscHistory />, action: () => window.dispatchEvent(new CustomEvent('eay:resetAll')) },
      ]
    },
    {
      label: 'Settings',
      items: [
        { label: 'Hide HUD Controls', action: () => window.dispatchEvent(new CustomEvent('eay:toggleHUD')) },
      ]
    }
  ];

  const navigate = useNavigate();

  const handleExit = () => {
    const persistedFrom = sessionStorage.getItem('builder_from_page');
    if (persistedFrom === '/dealer/designs') {
      sessionStorage.removeItem('builder_from_page');
      navigate('/dealer/designs');
      return;
    }

    if (onBack) {
      onBack();
    } else {
      navigate(backTo || '/');
    }
  };

  return (
    <div
      ref={barRef}
      className="w-full h-12 bg-white border-b border-black flex items-center justify-between select-none z-[70] flex-shrink-0 relative px-3 md:px-6 text-black"
    >
      {/* ── Brand Logo / Left Section ── */}
      <div className="flex items-center gap-3 md:gap-5 flex-shrink-0">
        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity flex-shrink-0" title="Zarko Sportswear Home">
          <picture>
            <source srcSet="/new-logo.webp" type="image/webp" />
            <img
              src="/new-logo.webp"
              alt="ZARKO Logo"
              title="ZARKO Logo"
              width={28}
              height={28}
              className="h-7 w-auto object-contain"
              onError={(e) => { e.currentTarget.src = '/new-logo.png'; }}
            />
          </picture>
          <span className="font-display font-extrabold text-lg uppercase tracking-tight text-black">ZARKO</span>
        </Link>

        {/* Status / Breadcrumb on Landing Page */}
        {!isEditor && (
          <div className="hidden sm:flex items-center gap-2 pl-3 border-l border-[#E5E5E5]">
            <span className="w-2 h-2 rounded-full bg-black" />
            <span className="text-[10px] font-bold text-[#525252] uppercase tracking-widest">
              3D Uniform Customizer
            </span>
          </div>
        )}
      </div>

      {/* ── Editor Tabs Navigation (Only shown when inside 3D Editor /builder/:id) ── */}
      {isEditor && (
        <div className="flex items-stretch h-full">
          <div className="flex items-stretch border-b-2 border-black">
            <button className="px-2 md:px-4 text-[10px] font-bold text-black uppercase tracking-wider cursor-pointer flex items-center gap-1.5">
              <span className="hidden md:inline">3D Studio</span>
              <span className="md:hidden">3D</span>
            </button>
          </div>

          {menuData.map((menu) => (
            <div key={menu.label} className="relative flex items-stretch border-b-2 border-transparent">
              <button
                className={`px-2 md:px-4 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors outline-none cursor-pointer
                  ${activeMenu === menu.label ? 'text-black bg-[#FAFAFA]' : 'text-[#525252] hover:text-black'}`}
                onClick={() => setActiveMenu(prev => prev === menu.label ? null : menu.label)}
                onMouseEnter={() => activeMenu && setActiveMenu(menu.label)}
              >
                {menu.label}
              </button>

              {activeMenu === menu.label && (
                <div className="absolute top-full left-0 mt-0 w-max min-w-[220px] bg-white border border-black shadow-lg z-[80] py-1">
                  {menu.items.map((item, i) => (
                    item.type === 'separator' ? (
                      <div key={i} className="my-1 border-t border-[#E5E5E5]" />
                    ) : (
                      <button
                        key={i}
                        onClick={() => { if (!item.disabled) { item.action?.(); setActiveMenu(null); } }}
                        disabled={item.disabled}
                        className={`w-full text-left px-4 py-2.5 text-[10px] font-semibold flex items-center justify-between group transition-colors cursor-pointer
                          ${item.disabled ? 'text-[#A3A3A3] cursor-default' : 'text-black hover:bg-[#FAFAFA]'}`}
                      >
                        <div className="flex items-center gap-3">
                          {item.icon && <span className="text-xs text-black">{item.icon}</span>}
                          <span className="tracking-wide whitespace-nowrap">{item.label}</span>
                        </div>
                      </button>
                    )
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* ── Active Blueprint Status Indicator (Only in Editor) ── */}
      {isEditor && (
        <div className="hidden lg:flex items-center gap-2 bg-[#FAFAFA] border border-[#E5E5E5] rounded-[6px] px-3 py-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
          <span className="text-[9px] font-bold text-[#525252] uppercase tracking-wider leading-none">
            ZARKO 3D PRO
          </span>
        </div>
      )}

      {/* ── Right Actions Section ── */}
      <div className="flex items-center gap-2 md:gap-3 h-full">
        {!isEditor && (
          <div className="flex items-center gap-2">
            <Link
              to="/custom"
              className="hidden md:inline-flex items-center gap-1 text-[10px] font-bold text-black hover:bg-[#FAFAFA] uppercase tracking-wider px-3 py-1.5 border border-[#E5E5E5] rounded-[6px] transition-colors"
            >
              Custom Roster Order
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 bg-black text-white hover:bg-[#171717] text-[10px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-[6px] transition-colors"
            >
              <HiOutlineArrowLeft size={13} />
              <span>Back to Store</span>
            </Link>
          </div>
        )}

        {isEditor && (
          <>
            <button
              onClick={handleExit}
              className="text-[#525252] hover:text-black text-[10px] font-bold uppercase tracking-wider cursor-pointer flex items-center gap-1.5 transition-colors pr-2 md:pr-3 border-r border-[#E5E5E5]"
              title="Return to Models Catalog"
            >
              <HiOutlineArrowLeft size={13} />
              <span className="hidden md:inline">All Models</span>
            </button>

            <button
              onClick={() => window.dispatchEvent(new CustomEvent('eay:undo'))}
              disabled={!hasUndo}
              className={`hidden md:block text-[#525252] hover:text-black transition-colors cursor-pointer ${!hasUndo ? 'opacity-30 pointer-events-none' : ''}`}
              title="Undo"
            >
              <BiUndo size={15} />
            </button>
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('eay:redo'))}
              disabled={!hasRedo}
              className={`hidden md:block text-[#525252] hover:text-black transition-colors cursor-pointer ${!hasRedo ? 'opacity-30 pointer-events-none' : ''}`}
              title="Redo"
            >
              <BiRedo size={15} />
            </button>

            <button
              onClick={() => window.dispatchEvent(new CustomEvent('eay:openCheckout'))}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-black hover:bg-[#171717] transition-colors rounded-[6px] text-white font-bold text-[10px] tracking-wider uppercase cursor-pointer"
              title="Checkout & Submit 3D Query"
            >
              <BiCart size={13} />
              <span className="hidden sm:inline">Submit 3D Order</span>
            </button>

            <button
              onClick={() => window.dispatchEvent(new CustomEvent('eay:save'))}
              className="px-3 py-1.5 bg-white hover:bg-[#FAFAFA] border border-black rounded-[6px] text-black font-bold text-[10px] tracking-wider uppercase cursor-pointer"
            >
              Save
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;
