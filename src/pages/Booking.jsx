import React from 'react';
import PageHero from '../components/PageHero';
import BookingSection from '../sections/BookingSection';
import ProcessSection from '../sections/ProcessSection';
import { useApp } from '../context/AppContext';

function Booking() {
  const { t } = useApp();

  return (
    <div>
      <PageHero title={t('booking.title')} breadcrumb={t('booking.breadcrumb')} />
      <BookingSection />
      <ProcessSection />
    </div>
  );
}

export default Booking;
