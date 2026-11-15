import React, { useState } from 'react';
import Hero from '../components/home/Hero';
import TrustIndicators from '../components/home/TrustIndicators';
import CompanyIntro from '../components/home/CompanyIntro';
import CategoryCards from '../components/home/CategoryCards';
import WhyChooseUs from '../components/home/WhyChooseUs';
import FeaturedProducts from '../components/home/FeaturedProducts';
import CertificationsPreview from '../components/home/CertificationsPreview';
import FinalCta from '../components/home/FinalCta';
import EnquiryModal from '../components/products/EnquiryModal';

export default function HomePage() {
  const [selectedProductForEnquiry, setSelectedProductForEnquiry] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleEnquire = (product) => {
    setSelectedProductForEnquiry(product);
    setIsModalOpen(true);
  };

  return (
    <div>
      <Hero />
      <TrustIndicators />
      <CompanyIntro />
      <CategoryCards />
      <WhyChooseUs />
      <FeaturedProducts onEnquire={handleEnquire} />
      <CertificationsPreview />
      <FinalCta />

      {/* Reusable Product Enquiry Modal */}
      <EnquiryModal
        product={selectedProductForEnquiry}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
