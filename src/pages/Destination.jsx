import React from 'react';
import PageHero from '../components/PageHero';
import DestinationSection from '../sections/DestinationSection';
import { useApp } from '../context/AppContext';

function Destination() {
  const { t } = useApp();

  return (
    <div>
      <PageHero title={t('destination.title')} breadcrumb={t('destination.breadcrumb')} />
      <DestinationSection />
    </div>
  );
}

export default Destination;
