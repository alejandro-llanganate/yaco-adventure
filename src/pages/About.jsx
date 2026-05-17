import React from 'react';
import PageHero from '../components/PageHero';
import GuideSection from '../sections/GuideSection';
import { useApp } from '../context/AppContext';

function About() {
  const { t } = useApp();

  return (
    <div>
      <PageHero title={t('about.title')} breadcrumb={t('about.breadcrumb')} />
      <GuideSection full />
    </div>
  );
}

export default About;
