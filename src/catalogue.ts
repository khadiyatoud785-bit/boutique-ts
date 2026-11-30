
import type { Produit } from "./types.ts";

export const catalogue: Produit[] = [
  {
    id: 1,
    nom: "Boubou brodé",
    prix: 25000,
    categorie: "vetements",
    stock: 5,
  },
  {
    id: 2,
    nom: "Sac à main",
    prix: 15000,
    categorie: "accessoires",
    stock: 4,
  },
  {
    id: 3,
    nom: "Babouches",
    prix: 10000,
    categorie: "chaussures",
    stock: 0,
  },
  {
    id: 4,
    nom: "Tapis traditionnel",
    prix: 30000,
    categorie: "maison",
    stock: 3,
  },
  {
    id: 5,
    nom: "Robe traditionnelle",
    prix: 20000,
    categorie: "vetements",
    stock: 6,
  },
  {
    id: 6,
    nom: "Bracelet artisanal",
    prix: 5000,
    categorie: "accessoires",
    stock: 8,
  },
];
