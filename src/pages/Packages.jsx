import React from 'react';
import PageHero from '../components/PageHero';
import PackagesSection from '../sections/PackagesSection';
import ProcessSection from '../sections/ProcessSection';
import { useApp } from '../context/AppContext';

function Packages() {
  const { t } = useApp();

  return (
    <div>
      <PageHero title={t('packages.title')} breadcrumb={t('packages.breadcrumb')} />
      <PackagesSection />
      <ProcessSection />
    </div>
  );
}

export default Packages;
