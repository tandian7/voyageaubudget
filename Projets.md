# Projet — VoyageAuBudget 

**Nom de travail :** TravelBudget  
**Type :** Plateforme web de planification et de comparaison de budgets de voyage  
**Marché initial :** France  
**Langue :** Français  
**Modèle économique :** Affiliation, publicité et partenariats  
**Objectif :** Aider les voyageurs à trouver les destinations correspondant à leur budget réel.

---

# 1. Vision du projet

TravelBudget est une plateforme qui permet de découvrir où voyager en fonction de son budget, de ses dates et de ses préférences.

L'utilisateur ne commence pas nécessairement par choisir une destination. Il commence par indiquer combien il souhaite dépenser.

La plateforme lui propose ensuite des destinations compatibles avec ses moyens financiers et lui présente une estimation détaillée des dépenses.

### Proposition de valeur

« Découvrez où partir selon votre budget. Nous calculons combien votre voyage pourrait réellement vous coûter. »

### Problème identifié

Organiser un voyage nécessite de consulter plusieurs plateformes :

- Comparateurs de vols.
- Sites de réservation d'hôtels.
- Guides touristiques.
- Sites de transport.
- Sites d'activités.
- Calculateurs de budget.

Il est difficile d'obtenir une vision globale du coût d'un séjour avant de commencer les réservations.

TravelBudget centralise ces informations dans une expérience unique.

# 2. Fonctionnalités principales

## 2.1. Recherche de destinations par budget

C'est la fonctionnalité centrale du projet.

L'utilisateur renseigne :

- Budget total disponible.
- Ville ou pays de départ.
- Dates ou période souhaitée.
- Durée du séjour.
- Nombre de voyageurs.
- Type de voyage.
- Niveau de confort.

La plateforme identifie les destinations potentiellement accessibles.

### Exemple

Un utilisateur dispose de 1 500 € pour deux personnes pendant 10 jours.

La plateforme propose plusieurs destinations :

| Destination | Budget estimé | Faisabilité |
|---|---:|---|
| Maroc | 1 200 € | Compatible |
| Turquie | 1 350 € | Compatible |
| Portugal | 1 450 € | Compatible |
| Japon | 2 800 € | Dépassement |

Ces valeurs sont des exemples fictifs. Les estimations réelles devront utiliser des données tarifaires et des hypothèses explicites.

## 2.2. Calculateur de budget voyage

Chaque destination dispose d'un calculateur personnalisé.

### Catégories de dépenses

1. Transport aérien.
2. Hébergement.
3. Restauration.
4. Transport local.
5. Activités touristiques.
6. Visites et excursions.
7. Assurance voyage.
8. Formalités administratives.
9. Dépenses diverses.
10. Marge pour imprévus.

Le calculateur affiche :

- Budget total.
- Budget par personne.
- Budget quotidien.
- Répartition des dépenses.
- Coût estimé avant et pendant le séjour.

## 2.3. Comparateur de destinations

Permettre de comparer plusieurs destinations selon :

- Budget total.
- Prix moyen des hébergements.
- Coût de la restauration.
- Coût des transports.
- Durée du trajet.
- Conditions climatiques.
- Formalités d'entrée.
- Niveau de vie touristique.

## 2.4. Fiches destinations

Chaque destination possède une page dédiée.

Exemple : `/destination/japon`

Contenu :

- Présentation du pays.
- Budget moyen journalier.
- Coût des hébergements.
- Coût des repas.
- Transports.
- Activités incontournables.
- Meilleure période pour partir.
- Formalités et documents nécessaires.
- Conseils pratiques.
- Destinations similaires.

## 2.5. Itinéraires personnalisés

Permettre aux utilisateurs de construire un séjour.

Exemple :

**15 jours au Japon**

- Tokyo : 5 jours.
- Kyoto : 4 jours.
- Osaka : 3 jours.
- Hiroshima : 3 jours.

Le système estime les coûts associés à chaque étape et au transport entre les villes.

# 3. Expérience utilisateur

Le parcours principal doit rester simple.

1. L'utilisateur arrive sur la page d'accueil.
2. Il indique son budget.
3. Il sélectionne sa ville de départ.
4. Il indique la durée du séjour.
5. Il choisit le nombre de voyageurs.
6. Il consulte les destinations proposées.
7. Il ouvre une destination.
8. Il personnalise son budget.
9. Il consulte les offres de réservation.

L'objectif est de permettre à un utilisateur de découvrir des destinations en quelques secondes.

# 4. Architecture fonctionnelle

La plateforme sera organisée autour de cinq modules.

### Module A — Recherche

- Recherche par budget.
- Recherche par destination.
- Recherche par période.
- Recherche par durée.
- Filtres de confort.

### Module B — Données destinations

- Pays.
- Villes.
- Coût de la vie touristique.
- Saisonnalité.
- Informations pratiques.
- Monnaies.
- Climat.

### Module C — Calculateur

- Estimation des vols.
- Estimation des hébergements.
- Calcul des dépenses quotidiennes.
- Calcul du budget total.
- Comparaison de scénarios.

### Module D — Comparateur

- Comparaison de plusieurs destinations.
- Comparaison des coûts.
- Classement selon le budget.
- Suggestions alternatives.

### Module E — Monétisation

- Affiliation hébergement.
- Affiliation transport.
- Affiliation activités.
- Affiliation assurance.
- Publicité display.

# 5. Modèle de données

Principales entités à prévoir.

| Entité | Description |
|---|---|
| Country | Pays |
| City | Ville |
| Destination | Destination touristique |
| Airport | Aéroport |
| Accommodation | Hébergements |
| Transport | Moyens de transport |
| Activity | Activités touristiques |
| CostEstimate | Estimations de dépenses |
| Seasonality | Saisonnalité |
| AffiliateOffer | Offres affiliées |
| BudgetSimulation | Simulations utilisateurs |

Les estimations doivent être historisées afin de suivre leur évolution.

Chaque estimation doit posséder :

- Une valeur.
- Une devise.
- Une période de validité.
- Une source.
- Une date de mise à jour.
- Un niveau de fiabilité.

# 6. Sources de données

Le projet dépend fortement de la qualité des données.

### Transport aérien

Étudier les possibilités d'intégration de :

- Amadeus Self-Service APIs.
- Duffel.
- Kiwi.com Tequila, selon disponibilité et conditions d'accès.

### Hébergement

Étudier :

- Booking.com Affiliate Partner Programme.
- Expedia Group.
- Stay22.

### Activités touristiques

Étudier :

- GetYourGuide.
- Viator.
- Civitatis.

### Données géographiques et touristiques

- OpenStreetMap.
- GeoNames.
- Wikidata.
- Données météorologiques publiques.

### Coût de la vie

Construire progressivement une base de référence pour :

- Repas.
- Transports.
- Hébergements.
- Activités.
- Dépenses quotidiennes.

**Important :** ne pas confondre prix indicatifs et tarifs réellement disponibles. Les API, programmes d'affiliation, licences et autorisations d'utilisation doivent être vérifiés avant intégration.

# 7. Modèle économique

La plateforme doit pouvoir générer des revenus sans facturer directement les utilisateurs.

## 7.1. Affiliation

Commissions possibles sur :

- Réservations d'hôtels.
- Billets d'avion.
- Activités touristiques.
- Locations de voitures.
- Assurances voyage.

La rémunération dépend des contrats et des conversions.

## 7.2. Google AdSense

Afficher des publicités sur :

- Pages destinations.
- Guides touristiques.
- Articles comparatifs.
- Pages informatives.

Ne pas dégrader l'expérience utilisateur avec une publicité excessive.

## 7.3. Partenariats

À terme :

- Offices de tourisme.
- Agences de voyages.
- Prestataires touristiques.
- Plateformes de réservation.

# 8. Stratégie SEO

Le référencement naturel représente un canal d'acquisition majeur.

L'objectif est de construire progressivement un ensemble de pages répondant à des recherches précises.

### Catégorie 1 — Recherche par budget

- Où partir avec 500 euros ?
- Où partir avec 1 000 euros ?
- Où partir avec 1 500 euros pour deux ?
- Où partir une semaine avec 800 euros ?
- Où partir en vacances sans se ruiner ?

### Catégorie 2 — Recherche par destination

- Budget pour voyager au Japon.
- Combien coûte un voyage en Turquie ?
- Budget pour 10 jours au Maroc.
- Prix d'un séjour en Thaïlande.
- Coût de la vie touristique au Sénégal.

### Catégorie 3 — Recherche par durée

- Voyage de 3 jours pas cher.
- Voyage d'une semaine à petit budget.
- Voyage de 15 jours en Asie.
- Voyage d'un mois avec 2 000 euros.

### Catégorie 4 — Recherche saisonnière

- Où partir en hiver ?
- Où partir en avril ?
- Où partir en décembre au soleil ?
- Destinations pas chères en été.

Les pages générées automatiquement devront apporter des informations réellement utiles et suffisamment différenciées.

# 9. Stack technique envisagée

L'objectif est de construire une architecture simple, maintenable et évolutive.

| Composant | Technologie envisagée |
|---|---|
| Frontend | Next.js |
| Langage | TypeScript |
| Backend | API Next.js |
| Base de données | PostgreSQL |
| ORM | Prisma |
| Authentification | Auth.js |
| UI | Tailwind CSS |
| Graphiques | Recharts |
| Cartographie | MapLibre |
| Hébergement | Vercel ou VPS |
| Analytics | Google Analytics / Matomo |
| SEO | Sitemap dynamique + métadonnées |

Les intégrations externes doivent être isolées afin de pouvoir changer de fournisseur sans réécrire l'application.

# 10. MVP — Première version

Il ne faut pas commencer par développer toutes les fonctionnalités.

La première version doit valider une seule hypothèse :

**Les internautes veulent-ils découvrir des destinations correspondant à leur budget ?**

### Fonctionnalités MVP

- Page d'accueil.
- Formulaire de recherche par budget.
- Sélection de la ville de départ.
- Sélection de la durée.
- Nombre de voyageurs.
- Base de données de destinations.
- Estimation indicative des coûts.
- Résultats classés par budget.
- Fiches destinations.
- Calculateur détaillé.
- Pages SEO indexables.

### Ce qui est reporté

- Comptes utilisateurs.
- Réservation directe.
- Application mobile.
- Alertes de prix.
- Itinéraires complexes.
- Intelligence artificielle conversationnelle.
- Synchronisation de plusieurs plateformes de réservation.

# 11. Roadmap

### Phase 1 — Étude et cadrage

- Étudier les concurrents.
- Identifier les mots-clés.
- Définir les destinations initiales.
- Identifier les fournisseurs de données.
- Définir les hypothèses de calcul.

### Phase 2 — Développement MVP

- Concevoir l'interface.
- Construire le modèle de données.
- Développer le calculateur.
- Développer le moteur de recherche.
- Créer les fiches destinations.

### Phase 3 — Lancement

- Publier le site.
- Configurer Google Search Console.
- Configurer les analytics.
- Publier les premiers contenus SEO.
- Tester l'expérience utilisateur.

### Phase 4 — Monétisation

- Intégrer les premiers programmes d'affiliation.
- Tester les liens de réservation.
- Mesurer les clics.
- Suivre les conversions.
- Optimiser les pages les plus consultées.

### Phase 5 — Industrialisation

- Ajouter de nouvelles destinations.
- Automatiser les mises à jour.
- Améliorer les estimations.
- Développer le référencement.
- Construire un tableau de bord de rentabilité.

# 12. Indicateurs de performance

### Acquisition

- Visiteurs organiques.
- Impressions Google.
- Clics Google.
- Positions SEO.
- Nombre de pages indexées.

### Utilisation

- Simulations effectuées.
- Destinations consultées.
- Comparaisons réalisées.
- Clics sur les offres.

### Monétisation

- Clics affiliés.
- Taux de conversion.
- Commissions.
- Revenu par visiteur.
- Revenu par destination.
- Coût de maintenance.

# 13. Risques et points de vigilance

1. Dépendance aux moteurs de recherche.
2. Variabilité des prix des vols et hébergements.
3. Données obsolètes.
4. Difficulté à obtenir certaines API.
5. Concurrence des comparateurs établis.
6. Faible taux de conversion.
7. Coûts d'acquisition et de maintenance.
8. Obligations relatives aux cookies, à la publicité et à l'affiliation.

Les estimations doivent clairement indiquer leur niveau de précision et leur date de mise à jour.

# 14. Vision à long terme

TravelBudget doit devenir un moteur de découverte de destinations par budget.

À terme, un utilisateur pourra simplement indiquer :

« J'ai 1 200 €, je pars de Paris pendant 8 jours avec une autre personne en octobre. Où puis-je aller ? »

La plateforme analysera les destinations possibles, estimera les dépenses, proposera plusieurs scénarios et orientera l'utilisateur vers les offres correspondantes.

L'ambition est de passer d'un simple calculateur de budget à un véritable outil d'aide à la décision pour les voyageurs.

---

## Objectif final

Construire un actif numérique capable d'attirer du trafic organique, de fournir un service utile et de générer des revenus récurrents grâce à l'affiliation et à la publicité.

**Priorité absolue : valider la demande et la fiabilité des estimations avant d'investir dans l'automatisation et le développement à grande échelle.**