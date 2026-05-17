import React from 'react';
import PageHero from '../components/PageHero';
import TestimonialSection from '../sections/TestimonialSection';
import { useApp } from '../context/AppContext';

function Testimonial() {
  const { t } = useApp();

  return (
    <div>
      <PageHero title={t('testimonial.title')} breadcrumb={t('testimonial.breadcrumb')} />
      <TestimonialSection />
    </div>
  );
}

export default Testimonial;
