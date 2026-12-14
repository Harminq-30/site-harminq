// Panier SIMULÉ : il est gardé uniquement dans le navigateur du visiteur (localStorage).
// Rien n'est envoyé à un serveur, aucun paiement réel n'existe.
export interface Article {
  id: string;      // identifiant du produit (nom du fichier dans contenus/produits)
  nom: string;
  taille: string;
  prix: number;    // prix unitaire en euros
  photo: string;
  quantite: number;
}

const CLE = 'harminq-panier';

export function lirePanier(): Article[] {
  try { return JSON.parse(localStorage.getItem(CLE) || '[]'); } catch { return []; }
}

function enregistrer(articles: Article[]) {
  localStorage.setItem(CLE, JSON.stringify(articles));
  window.dispatchEvent(new CustomEvent('panier:maj'));
}

export function ajouter(article: Omit<Article, 'quantite'>) {
  const articles = lirePanier();
  const existant = articles.find((a) => a.id === article.id && a.taille === article.taille);
  if (existant) existant.quantite = Math.min(existant.quantite + 1, 10);
  else articles.push({ ...article, quantite: 1 });
  enregistrer(articles);
}

export function changerQuantite(index: number, quantite: number) {
  const articles = lirePanier();
  if (!articles[index]) return;
  if (quantite <= 0) articles.splice(index, 1);
  else articles[index].quantite = Math.min(quantite, 10);
  enregistrer(articles);
}

export function vider() { enregistrer([]); }

export const nombreArticles = (a = lirePanier()) => a.reduce((n, x) => n + x.quantite, 0);
export const sousTotal = (a = lirePanier()) => a.reduce((n, x) => n + x.prix * x.quantite, 0);
export const euros = (n: number) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: n % 1 ? 2 : 0 }).format(n);

// Met à jour tous les compteurs « Panier (n) » de la page
export function majCompteurs() {
  const n = nombreArticles();
  document.querySelectorAll<HTMLElement>('[data-panier-nombre]').forEach((el) => { el.textContent = String(n); });
}
