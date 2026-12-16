# NDIAYE BUSINESS — site vitrine

Site statique de présentation de NDIAYE BUSINESS, préparé pour GitHub Pages.

## Contenu
- Accueil et présentation des expertises
- Portfolio de projets et prototypes internes (explicitement identifiés)
- Offres de services avec panier local de demande de devis
- Journal éditorial (blog.html)
- Formulaire de brief qui prépare un texte à copier sur l'appareil du visiteur
- Pages de mentions légales et de confidentialité à compléter avant exploitation commerciale

## Stack technique
- HTML sémantique, CSS et JavaScript natifs
- Aucune dépendance de build ni framework requis
- Aucun compte utilisateur, aucune base de données et aucun paiement en ligne dans cette version
- Aucun envoi automatique du formulaire : le brief est copié manuellement par le visiteur
- Le panier de devis est conservé uniquement en mémoire pendant la visite
- Polices système, sans chargement de police externe

## Qualité et CI
- Un workflow GitHub Actions vérifie à chaque push et pull request les métadonnées HTML, les fichiers locaux et les ancres internes.
- Le contrôle automatique est lancé avec Node.js et ne nécessite aucune dépendance externe.
- Ce contrôle structurel ne remplace pas un audit manuel d'accessibilité, un test navigateur ou un audit de sécurité.

## Publication GitHub Pages
1. Ouvrir **Settings → Pages** dans le dépôt.
2. Choisir **Deploy from a branch**.
3. Sélectionner la branche main et le dossier /(root).
4. Enregistrer, puis attendre la fin du déploiement.

## Avant toute mise en production commerciale
- Vérifier le nom légal de l'éditeur, son adresse professionnelle, les informations d'immatriculation et les coordonnées de contact.
- Remplacer les liens de contact manuels par un canal officiel réellement opérationnel, après décision du propriétaire.
- Ajouter les informations réelles sur les services, les réalisations, les prix éventuels et les conditions commerciales.
- Définir les moyens de paiement, les livraisons, les remboursements et la gestion des commandes si une vraie boutique est activée.
- Compléter et faire vérifier les mentions légales et la politique de confidentialité selon la juridiction applicable.
- Si un outil de formulaire, d'analyse, de publicité, de newsletter ou de paiement est ajouté, documenter les traitements et mettre en place les mécanismes de consentement requis.
- Exécuter des tests clavier, lecteur d'écran, responsive, Lighthouse et un audit WCAG 2.1 AA. Le respect de WCAG/RGPD n'est pas certifié par la seule présence de ces pages.

## Contrôles techniques recommandés
- Vérifier les liens internes et les ancres de navigation.
- Vérifier les formulaires, les erreurs et les messages de statut.
- Tester le menu mobile et la navigation clavier.
- Tester avec prefers-reduced-motion.
- Contrôler le contraste, les tailles de cibles, les titres et les libellés.
- Contrôler les performances sur mobile et l'absence de ressources externes inutiles.

## Données et confidentialité
La version actuelle ne transmet pas les informations du formulaire à un serveur et n'enregistre pas le panier dans le navigateur. Le visiteur choisit lui-même de copier et transmettre son brief. L'hébergement GitHub Pages peut traiter des données techniques de connexion selon les conditions du fournisseur.
