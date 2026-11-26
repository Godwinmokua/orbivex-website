import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

interface QuoteContextValue {
  isOpen: boolean;
  defaultService: string;
  openQuoteModal: (serviceCategory?: string) => void;
  closeQuoteModal: () => void;
}

const QuoteContext = createContext<QuoteContextValue>({
  isOpen: false,
  defaultService: 'Software Development',
  openQuoteModal: () => {},
  closeQuoteModal: () => {},
});

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [defaultService, setDefaultService] = useState('Software Development');

  const openQuoteModal = (serviceCategory?: string) => {
    setDefaultService(serviceCategory || 'Software Development');
    setIsOpen(true);
  };

  const closeQuoteModal = () => setIsOpen(false);

  return (
    <QuoteContext.Provider value={{ isOpen, defaultService, openQuoteModal, closeQuoteModal }}>
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuoteModal() {
  return useContext(QuoteContext);
}
