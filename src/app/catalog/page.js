import Catalog from '@/views/CatalogContent';
import { Suspense } from 'react';
 // Asosiy kodni boshqa faylga yoki shu yerga oling

export default function CatalogPage() {
  return (
    <Suspense fallback={<div>Yuklanmoqda...</div>}>
      <Catalog />
    </Suspense>
  );
}