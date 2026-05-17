import React from 'react';
import PageHero from '../components/PageHero';
import TeamSection from '../sections/TeamSection';
import { useApp } from '../context/AppContext';

function Team() {
  const { t } = useApp();

  return (
    <div>
      <PageHero title={t('team.title')} breadcrumb={t('team.breadcrumb')} />
      <TeamSection />
    </div>
  );
}

export default Team;
