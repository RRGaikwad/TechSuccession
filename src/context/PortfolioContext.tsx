import React, { createContext, useContext, useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, onSnapshot } from 'firebase/firestore';
import {
  Project,
  Service,
  Testimonial,
  ContactInfo,
  PricingPlan,
  FAQItem,
  initialProjects,
  initialServices,
  initialTestimonials,
  initialContactInfo,
  initialPricingPlans,
  initialFAQs,
} from '../data/portfolioData';

interface PortfolioContextType {
  projects: Project[];
  services: Service[];
  testimonials: Testimonial[];
  pricingPlans: PricingPlan[];
  faqs: FAQItem[];
  contactInfo: ContactInfo;
  isLoading: boolean;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [services, setServices] = useState<Service[]>(initialServices);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(initialTestimonials);
  const [contactInfo, setContactInfo] = useState<ContactInfo>(initialContactInfo);
  const [pricingPlans, setPricingPlans] = useState<PricingPlan[]>(initialPricingPlans);
  const [faqs, setFaqs] = useState<FAQItem[]>(initialFAQs);
  const [isLoading, setIsLoading] = useState(true);

  // Read-only real-time sync with Firestore (all writes happen exclusively in the separate Admin app)
  useEffect(() => {
    const unsubscribers: (() => void)[] = [];

    const setupReadListener = <T,>(
      docId: string,
      setter: React.Dispatch<React.SetStateAction<T>>,
      initialData: T,
      isArrayCollection = true
    ) => {
      const unsub = onSnapshot(
        doc(db, 'portfolio', docId),
        (docSnap) => {
          if (docSnap.exists()) {
            const data = docSnap.data();
            if (isArrayCollection) {
              setter((Array.isArray(data.items) ? data.items : initialData) as T);
            } else {
              setter({ ...initialData, ...data } as T);
            }
          } else {
            setter(initialData);
          }
        },
        (error) => {
          console.error(`Error fetching ${docId}:`, error);
          setter(initialData);
        }
      );
      unsubscribers.push(unsub);
    };

    setupReadListener('projects', setProjects, initialProjects, true);
    setupReadListener('services', setServices, initialServices, true);
    setupReadListener('testimonials', setTestimonials, initialTestimonials, true);
    setupReadListener('contact', setContactInfo, initialContactInfo, false);
    setupReadListener('pricing', setPricingPlans, initialPricingPlans, true);
    setupReadListener('faq', setFaqs, initialFAQs, true);

    setIsLoading(false);

    return () => unsubscribers.forEach((unsub) => unsub());
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        projects,
        services,
        testimonials,
        contactInfo,
        pricingPlans,
        faqs,
        isLoading,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (context === undefined) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};
