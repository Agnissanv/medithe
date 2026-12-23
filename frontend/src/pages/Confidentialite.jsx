import React from 'react';
import { useSEO } from '../hooks/useSEO.js';

export default function Confidentialite() {
  useSEO({ title: 'Politique de confidentialité', description: 'Les informations que MédiThé collecte et ce qu’elle en fait.' });
  return (
    <div className="container" style={{ padding: '2.5rem 1.5rem', maxWidth: '720px', margin: '0 auto', lineHeight: 1.65 }}>
      <h1>Politique de confidentialité</h1>

      <h2>Ce que nous collectons</h2>
      <p>Quand vous commandez : votre nom, votre numéro de téléphone, votre adresse de livraison, la note que vous ajoutez et le contenu de votre commande. Aucun moyen de paiement n’est demandé sur ce site.</p>
      <p>Pendant votre visite : les pages et produits consultés, des cookies et des informations techniques (adresse IP, type d’appareil et de navigateur).</p>

      <h2>Pourquoi</h2>
      <p>Pour confirmer votre commande par téléphone, la livrer et vous en donner le suivi, et pour mesurer l’efficacité de nos publicités.</p>

      <h2>Qui y a accès</h2>
      <p>L’équipe MédiThé chargée des appels et des livraisons. Nos prestataires techniques d’hébergement (Vercel, Supabase) et d’images (Cloudinary).</p>
      <p>Des outils publicitaires, dont Meta (Facebook, Instagram), reçoivent des informations sur votre visite et vos achats. Votre numéro de téléphone peut leur être transmis sous forme chiffrée (empreinte), pour rattacher un achat à une publicité. Nous ne vendons pas vos informations.</p>

      <h2>Combien de temps</h2>
      <p>Le temps nécessaire au traitement et au suivi de vos commandes, et au respect de nos obligations.</p>

      <h2>Vos droits</h2>
      <p>Vous pouvez demander à consulter, corriger ou supprimer vos informations, en nous écrivant sur <a href="https://wa.me/2250701935291" target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>WhatsApp au +225 07 01 93 52 91</a>. Vous pouvez aussi effacer ou bloquer les cookies dans les réglages de votre navigateur.</p>
    </div>
  );
}
