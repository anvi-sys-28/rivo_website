import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { X } from 'lucide-react';

interface AppModalContextValue {
  isOpen: boolean;
  openAppModal: () => void;
  closeAppModal: () => void;
}

const AppModalContext = createContext<AppModalContextValue>({
  isOpen: false,
  openAppModal: () => {},
  closeAppModal: () => {},
});

export function useAppModal() {
  return useContext(AppModalContext);
}

interface AppItem {
  id: string;
  title: string;
  audience: string;
  description: string;
  cover: string;
  coverVariant: 'icon' | 'portrait';
}

const RIVO_APPS: AppItem[] = [
  {
    id: 'customer',
    title: 'RIVO Customer',
    audience: 'For Customers',
    description:
      'Quick Order food, fresh vegetables, groceries & city parcels in one tap.',
    cover: '/CC.webp',
    coverVariant: 'icon',
  },
  {
    id: 'partner',
    title: 'RIVO Partner',
    audience: 'For Delivery Partners',
    description:
      'Accept nearby trips with clear upfront earnings and zero hidden deductions.',
    cover: '/p.webp',
    coverVariant: 'portrait',
  },
  {
    id: 'owner',
    title: 'RIVO Console',
    audience: 'For Restaurant & Grocery Owners',
    description:
      'List Quick Order dishes, manage daily store stock & track every dispatch live.',
    cover: '/ro.webp',
    coverVariant: 'icon',
  },
];

export function AppModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openAppModal = useCallback(() => setIsOpen(true), []);
  const closeAppModal = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeAppModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, closeAppModal]);

  return (
    <AppModalContext.Provider value={{ isOpen, openAppModal, closeAppModal }}>
      {children}
      {isOpen && (
        <div
          className="rivo-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="rivo-app-modal-title"
          onClick={closeAppModal}
        >
          <div
            className="rivo-modal-rect"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="rivo-modal-close"
              onClick={closeAppModal}
              aria-label="Close app download popup"
            >
              <X aria-hidden="true" />
            </button>

            <div className="rivo-modal-header">
              <span className="rivo-modal-brand-pill">RIVO APPS</span>
              <h2 id="rivo-app-modal-title" className="rivo-modal-title">
                Get the RIVO App now!
              </h2>
              <p className="rivo-modal-subtitle">
                Choose the app built for you — Customer, Delivery Partner, or
                Restaurant &amp; Grocery Owner.
              </p>
            </div>

            <div className="rivo-modal-apps-grid">
              {RIVO_APPS.map((app) => (
                <article className="rivo-modal-app-card" key={app.id}>
                  <div
                    className={`rivo-modal-cover-wrap ${
                      app.coverVariant === 'portrait'
                        ? 'is-portrait'
                        : 'is-icon'
                    }`}
                  >
                    <img
                      src={app.cover}
                      alt={app.title}
                      className="rivo-modal-cover-img"
                    />
                  </div>
                  <div className="rivo-modal-app-body">
                    <span className="rivo-modal-app-audience">
                      {app.audience}
                    </span>
                    <h3 className="rivo-modal-app-title">{app.title}</h3>
                    <p className="rivo-modal-app-desc">{app.description}</p>
                    <div className="rivo-modal-coming-soon">
                      <span className="rivo-coming-dot" aria-hidden="true" />
                      Coming Soon
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}
    </AppModalContext.Provider>
  );
}
