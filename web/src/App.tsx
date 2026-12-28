import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FeaturedCollection } from './components/FeaturedCollection';
import { Craft } from './components/Craft';
import { Values } from './components/Values';
import { Testimonials } from './components/Testimonials';
import { CommissionForm } from './components/CommissionForm';
import { Footer } from './components/Footer';
import { AzulejosMuralesPage } from './components/AzulejosMuralesPage';
import { COLLECTION_ITEMS } from './data/ceramics';
import { CollectionItem } from './types';

export default function App() {
  const [preselectedItem, setPreselectedItem] = useState<CollectionItem | null>(null);

  const handleOpenCommission = () => {
    document.getElementById('encargo')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectItemForCommission = (item: CollectionItem) => {
    setPreselectedItem(item);
    handleOpenCommission();
  };

  if (window.location.pathname.replace(/\/+$/, '') === '/azulejos-murales-a-medida') {
    const azulejosItem = COLLECTION_ITEMS.find((item) => item.id === 'azulejo-mural-mediterraneo');
    if (azulejosItem) {
      return (
        <AzulejosMuralesPage
          item={azulejosItem}
          onSelectItemForCommission={handleSelectItemForCommission}
          preselectedItem={preselectedItem}
          onClearPreselection={() => setPreselectedItem(null)}
          onOpenCommission={handleOpenCommission}
        />
      );
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink antialiased">
      <Header onOpenCommission={handleOpenCommission} />
      <main className="flex-1">
        <Hero onOpenCommission={handleOpenCommission} />
        <FeaturedCollection onSelectItemForCommission={handleSelectItemForCommission} />
        <Craft />
        <Values />
        <Testimonials />
        <CommissionForm
          preselectedItem={preselectedItem}
          onClearPreselection={() => setPreselectedItem(null)}
        />
      </main>
      <Footer />
    </div>
  );
}
