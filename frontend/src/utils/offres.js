// Un produit à packs se commande depuis sa fiche : le panier (prix × quantité) ne sait pas appliquer un pack.
export const aDesPacks = (produit) => !!produit?.OffresQuantite?.length;
