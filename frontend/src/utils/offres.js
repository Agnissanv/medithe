// Un produit à packs se commande depuis sa fiche : le panier (prix × quantité) ne sait pas appliquer un pack.
export const aDesPacks = (produit) => !!produit?.OffresQuantite?.length;

// Prix réellement payé pour l'offre proposée par défaut (le premier pack, sinon le prix à l'unité)
export const prixDeDepart = (produit) => (aDesPacks(produit) ? Number(produit.OffresQuantite[0].prix) : produit.Prix);
