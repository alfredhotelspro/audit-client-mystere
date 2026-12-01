# Passation : site Audit Client Mystère Alfred Hotels (version 4 · novembre 2026)

## 1. À quoi sert le site
- Créer les audits client mystère (format Famille, Solo ou Duo ; hôtel ; canal de réservation Site web, Téléphone ou E-mail ; dates).
- Envoyer au client mystère un lien unique (1 lien = 1 personne). Il remplit le questionnaire sur téléphone, moment par moment, sans compte.
- Recevoir les réponses automatiquement : rapport, note sur 100, points critiques, plan d'action sous 15 jours.
- Échanger entre collègues (messages, fichiers), envoyer un rapport à des utilisateurs qui l'annotent ou le valident.
- Suivre les performances, comparer les hôtels, planifier l'année, tenir le cardex des clients mystère.
- Exporter chaque rapport en Excel (même modèle et mêmes formules que le fichier V2.2) et en PowerPoint (charte Alfred).

## 2. Le questionnaire V2.2
- **Source** : fichier « ALFRED_Audit_Client_Mystere_VF_Coef_Automatiques.xlsx ».
  - 270 critères, 13 étapes du parcours.
  - Ressentis et avis hors note.
- **Réponses du client mystère** : Oui / Non / Non observé (pas de N/A côté client).
  - Non observé sort du calcul, avec un motif obligatoire.
  - N/A (posé par l'équipe en relecture) = question considérée comme inexistante : aucun impact sur la note, pas de motif demandé.
  - Un motif est obligatoire pour Non et Non observé sur un critère de la note hôtel, et pour un bonus Oui.
  - Photo obligatoire quand la question demande une photo de preuve et que la réponse est Non.
  - Balcon / terrasse : bouton « Pas de balcon ni de terrasse dans ma chambre » qui passe ces questions en Non observé.
  - Pause : « ⏸ » enregistre tout ; le client reprend en rouvrant son lien (même sur un autre téléphone). Nos tests internes se reprennent depuis Librairie › Questionnaires en cours.
  - Le client ne peut pas envoyer son questionnaire tant qu'il manque une réponse ou un motif. Le site l'emmène directement à la première question à compléter.
- **Canal** : les questions Téléphone, E-mail ou Site web n'apparaissent que pour le canal de l'audit.
  - Le parcours site web (DIG) est hors note de l'hôtel : il est transmis au siège.
- **Équipements** : les questions patio, parking, restaurant / bar, rooftop et balcon / terrasse n'apparaissent que si l'hôtel a l'équipement, ouvert à la date de l'audit.
  - Même chose pour les ressentis associés, et pour la question sur la consommation (restaurant et rooftop).
  - Une photo est obligatoire pour le rooftop et le restaurant.
- **Hors note de l'hôtel** : conciergerie avant séjour (AVA), après séjour (APS), avis client (AVI), ressentis.
- **Formats** : les trois formats (Famille, Solo, Duo) ont le même questionnaire.
- **Anciens rapports** : ceux reçus avant cette version gardent leur ancien questionnaire et leur ancienne note.

## 3. La note (Paramètres › Notation)
- **Coefficients** : P0 = 10, P1 = 5, P2 = 3, P3 = 1. Les 43 références du buffet ont le coefficient 1.
- **Conformité d'un bloc** = points acquis ÷ points observés.
- **Poids des blocs** :
  - Service 25 % ;
  - Propreté 20 % ;
  - Conformité 5 % ;
  - Produit / Standards Alfred 44 % ;
  - Références alimentaires 6 %.
- **Note avant malus** : elle n'est calculée que si les 5 blocs ont au moins une observation. Sinon : « Incomplet » (pas de redistribution des poids).
- **Malus** :
  - −3 pts par point critique (P0) non conforme.
  - Buffet : −3 pts dès 6 références manquantes, −6 pts dès 10.
- **Bonus** : +1 pt par attention décrite, 3 pts maximum. Les bonus sont annulés par un P0 non conforme.
- **Note finale** : bornée entre 0 et 100.
- **Statut de la note** :
  - « Provisoire » s'il reste des critères à observer ou des motifs manquants ;
  - « Incomplet » si un bloc n'a aucune observation ;
  - « Complet » sinon.
- **Modifier le barème** : tout est modifiable par un administrateur dans Paramètres › Notation. « Revenir au barème du fichier » rétablit les valeurs d'origine.

## 4. Hôtels et équipements (Paramètres › Hôtels et équipements)
- **Matrice du fichier** : cocher ou décocher un équipement par hôtel.
- **Nom et période d'ouverture** : facultatifs, pour chaque équipement.

| Hôtel | Équipements |
|---|---|
| Compiègne | Parking |
| Biarritz Port-Vieux | Patio, Balcon |
| Biarritz Les Halles | Patio, Restaurant La Gambette (avril à octobre), Balcon |
| Beaune | Patio, Parking, Balcon |
| Monaco | Restaurant / Bar, Rooftop Basta Pinsa (été) |
| Toulouse Centre Wilson | Patio, Parking, Balcon |
| Toulouse Victor Hugo | Restaurant La Gambette (mai à septembre) |
| Montreuil | Patio, Restaurant Corner, Rooftop Corner (été) |
| Paris Gare du Nord | Balcon |
| Lecourbe | Patio |

## 5. Les fichiers du site (GitHub Pages)
- **Dépôt** : `alfredhotelspro/audit-client-mystere`, branche `main`. Adresse : https://alfredhotelspro.github.io/audit-client-mystere/
- **Fichiers à la racine du dépôt** :
  - `index.html` : le site ;
  - `lib-excel.js` et `lib-ppt.js` : chargés seulement au moment d'un export, la page s'ouvre plus vite ;
  - `rapport-photos.json` : photos des PowerPoint ;
  - `photos-standards.json` : photos d'exemple du standard Alfred affichées sous les questions (chargées seulement quand une question en a besoin).
- **À supprimer du dépôt s'ils y sont encore** : ancien `index (2).html`, anciennes photos de couverture en .jpg, dossier `libs/`.
- **Mise à jour** :
  1. Add file › Upload files.
  2. Déposer les fichiers.
  3. Commit changes.
  4. Attendre 1 à 2 minutes.

## 6. La base de données et le script
- **Google Sheet** :
  - `data` : audits, réponses, plans, rapports, questions, réglages. Les grosses réponses sont découpées automatiquement sur plusieurs cellules.
  - `comptes` : e-mail, nom, rôle, poste, photo, hôtel.
  - `cardex_app` : répertoire des clients mystère.
  - `fils` et `messages` : la partie Échanges.
- **À supprimer** : l'ancien onglet cardex importé, s'il existe encore.
- **Script** : Extensions › Apps Script (fichier `apps-script.gs`, version `v48-admin`).
  - Mise à jour : coller le code, enregistrer, puis Déployer › Gérer les déploiements › crayon › Version : Nouvelle version › Déployer.
  - Vérification : ouvrir l'adresse /exec?ping=1. La réponse doit indiquer `v48-admin`.
- **Tâches automatiques** : dans l'éditeur Apps Script, choisir la fonction `installTriggers` puis Exécuter, une seule fois, et accepter les autorisations (e-mails, Drive). Chaque matin vers 8 h, le script :
  - envoie un rappel au client mystère 2 jours après son départ si le questionnaire n'est pas envoyé ;
  - envoie un e-mail aux administrateurs pour les questionnaires reçus (avec le nombre de points critiques) et les plans d'action à 3 jours de l'échéance ;
  - le lundi, sauvegarde le Google Sheet dans Drive (« Alfred Audit Sauvegardes », 8 dernières copies gardées).

## 7. Comptes et sécurité
- **Lecture et écriture** : réservées aux comptes connectés. Un lien client ne peut écrire que ses propres réponses, et une seule fois.
- **Création de compte** :
  - Les adresses `@alfredhotels.com` créent leur compte seules ; le poste est obligatoire.
  - Un administrateur crée les autres comptes : menu ☰ (panneau de droite) › « ＋ Créer un compte », ou Paramètres › Comptes et accès.
    - Saisir le nom, l'e-mail, le poste, le rôle (et l'hôtel pour un directeur). Un mot de passe provisoire est proposé (↻ pour en générer un autre).
    - Case cochée : l'invitation part par e-mail (lien, identifiant, mot de passe). Sinon, copier le lien ou le message affiché et l'envoyer soi-même.
    - Le lien `…/#login=adresse` ouvre la page de connexion avec l'adresse déjà remplie.
  - Le premier compte créé est Administrateur.
- **Rôles** :
  - Administrateur : tout, y compris les comptes, l'import, les réglages, le cardex, les audits réalisés et leurs scores, et la correction des réponses ;
  - Utilisateur : audits, rapports, plans ; consulte le cardex (fiches, téléphones) et les scores ;
  - Annotateur : consulte et commente les rapports qu'on lui envoie ;
  - Lecteur : consultation seule ;
  - Directeur d'hôtel : son hôtel uniquement, en lecture, sans cardex ni planification.
  - Changer un rôle : Paramètres › Comptes et accès, liste déroulante sur la ligne de la personne (effet immédiat). ✏️ modifie aussi le nom, le poste et l'hôtel.
- **Photo de profil** : après le choix de la photo, on la recadre (glisser pour placer, curseur pour zoomer).
- **Mot de passe oublié** : « Mot de passe oublié » sur la page de connexion. Un code à 6 chiffres arrive par e-mail ; il est valable 30 minutes.
- **Session** : elle se ferme d'elle-même après 30 jours.
- **Profil** (Paramètres › Mon profil) : photo, nom, poste.

## 8. Échanges
- **Discussions** : messages entre utilisateurs, fichiers joints (📎, 15 Mo maximum, rangés dans Drive « Alfred Audit Échanges »).
- **Utilisateurs** : annuaire de tous les comptes, avec photo, poste, hôtel et dernière connexion. « 💬 Écrire » ouvre une discussion.
- **Rapport partagé** :
  1. Dans un rapport, choisir « 📤 Envoyer aux utilisateurs », puis cocher les destinataires (ils reçoivent aussi un e-mail). Un clic sur un groupe coche tous ses membres. « ＋ Créer un groupe avec ces destinataires » enregistre la sélection comme groupe.
     - Pour chaque personne, choisir son droit : 👁 Lecture, 💬 Annoter (par défaut) ou ✏️ Modifier les réponses. « Même droit pour tous… » applique un droit à toute la liste.
     - L'expéditeur ou un administrateur peut changer ce droit plus tard dans « Partagé avec », sur la page du rapport.
  2. Chaque destinataire peut :
     - annoter une question (« 💬 Annoter » dans le détail des réponses) ;
     - ajouter une remarque générale ;
     - valider le rapport.
  3. Le rapport affiche le statut de chaque personne : non lu, lu, commentaires, validé.
- **Mode commentaire** : un destinataire qui ouvre le rapport voit « 💬 Commenter » sous chaque réponse.
  - Chaque personne a sa couleur.
  - « Valider le rapport » est une case à cocher, que l'on peut décocher.
- **Vu** : sous votre dernier message, « ✓ Envoyé », puis « ✓✓ Vu » (ou « Vu par … » dans un groupe).
- **Photos et fichiers** : 📎 envoie tout de suite la photo dans la discussion, avec un aperçu pendant l'envoi. Si la politique Google Workspace interdit le partage par lien, la photo est affichée via le script.
- **Annotations** : quand on a fini d'annoter un rapport reçu, cliquer sur « ✓ Annotations terminées », puis « 📤 Partager mes annotations ». On choisit les personnes, et la liste des annotations part dans Échanges.
- **Notifications** : une pastille rouge sur « Échanges » (et sur le menu ☰ sur téléphone) indique les messages non lus. Le nombre s'affiche aussi dans l'onglet du navigateur.
- **Groupes** : « 👥 Nouveau groupe » (nom + au moins 2 personnes). ✏️ dans l'en-tête renomme le groupe à tout moment ; « 👤＋ » ajoute des personnes.
- **Envoyer un rapport dans une discussion** : bouton 📄 à côté de 📎, puis choisir parmi tous les rapports (recherche par hôtel, mois ou client mystère).
- **Liste des discussions** : recherche, filtres Toutes / Non lues / Groupes / Rapports, heure du dernier message. Les messages sont regroupés par jour.
- **Tableau de bord** : un encadré « À faire » liste les rapports à relire, les rapports à valider, les plans proches de l'échéance, les questionnaires en retard et les messages non lus.

## 8 bis. Audits déjà réalisés (saisie manuelle)
- **Où** : Planification › Programme et calendrier.
  - Bouton « ✓ Audit déjà réalisé », ou « + » dans une case, puis « Saisir un audit déjà réalisé ».
- **Obligatoire** : hôtel, date, note sur 100.
- **Facultatif** : format, client mystère, % par bloc, points critiques ratés, commentaire, fichiers joints (rapport, Excel, PowerPoint).
- **Effet** : l'audit compte dans le programme, le suivi par hôtel, le tableau de bord et les performances.
- **Note** : facultative si elle n'est pas encore connue (affichée « À venir »).
- **Modifier ou supprimer** : ouvrir l'audit depuis sa case du programme ou depuis Rapports.
- **Lien avec le cardex** : si le nom du client mystère correspond à un contact du cardex, l'audit apparaît dans la fiche du contact (avec la note), et le nom est cliquable dans l'audit.

## 8 quater. Import (Paramètres › Import, administrateurs)
- **Automatique** : le script `v48-admin` contient les données 2026 (118 contacts du cardex, 44 audits avec score global YTD et client mystère). Elles s'enregistrent toutes seules au premier chargement du site après le déploiement. Les audits importés que personne n'a modifiés sont mis à jour ; les fiches complétées dans l'app gardent leurs informations. Pour relancer : dans l'éditeur Apps Script, exécuter `importer2026` (les audits déjà présents ne sont pas écrasés).
- **Glisser-déposer** : déposer dans la zone (ou cliquer) un ou plusieurs fichiers :
  - Excel du cardex (onglets « Répertoire DISPO », « EFFECTUE », « Suivi par Mois ») ;
  - Excel « Calcul Audit YTD » (ligne « Score Global » de chaque hôtel) ;
  - fichier `.json` préparé.
  Déposer le cardex et le YTD ensemble : chaque passage du suivi reçoit le score du mois, et le client mystère est relié à sa fiche (fiche créée s'il n'existe pas). Un tableau de contrôle s'affiche avant « Importer ».
- **Sans doublon** : un nouvel import met à jour. Ce qui a été complété dans l'app (téléphone, e-mail, notes, hôtels, profils) est gardé.
- **Liens entre les onglets** : un nom de famille seul (ex. « LEFEVRE ») ou un prénom seul (ex. « angélique ») est relié au contact du « Répertoire DISPO » s'il n'y en a qu'un ; sinon, une fiche est créée (« coordonnées à compléter »). Les passages à venir deviennent des audits planifiés.
- **Règles de lecture du suivi** : les cases avec « ? » et les dates à venir sont ignorées ; sans date précise (colonne trimestre), le mois retenu est celui du score YTD du trimestre.
- **Format inconnu** : les scores YTD sans passage dans le suivi (ex. Compiègne janvier) vont sur la ligne « ❔ Format non noté » du suivi par hôtel.
- Le glisser-déposer marche aussi pour les fichiers d'un audit déjà réalisé, les photos d'une question et les pièces jointes dans Échanges.

## 8 quinquies. Questionnaires en cours
- Librairie › Questionnaires en cours : 🗑 supprime un questionnaire commencé (souvent un test). L'audit disparaît de la planification.

## 8 ter. Relecture et restitution
- **Changer une réponse en relecture** : dans un rapport, « 💬 Commenter » ou « ✏️ Modifier la réponse » permet de passer une réponse en Oui, Non, N/A ou Non observé. La réponse du client reste visible et peut être rétablie ; la note se recalcule.
- **Mail de restitution** : quand tous les destinataires du rapport l'ont validé, le bouton « ✉️ Envoyer le mail de restitution » apparaît dans « Partagé avec ». Le mail est prérempli (note, blocs, points forts, points critiques avec date limite, points à améliorer, buffet, avis du client, lien vers la plateforme), modifiable, puis envoyé depuis le script (réponses vers l'expéditeur) ou ouvert dans la messagerie. Le rapport passe à « Diffusé à l'hôtel ».

## 8 sexies. Scores des passages et droits
- **Cardex › Modifier** (administrateurs) : « Le client a-t-il déjà effectué une mission ? » → Oui. Pour chaque mission : hôtel, format, mois et **score global sur 100**. À l'enregistrement, chaque mission complète devient un audit réalisé relié au contact : il apparaît dans Programme et calendrier, Suivi par hôtel et la fiche. Retirer une mission supprime l'audit correspondant.
- **Planification et calendrier** (administrateurs) : « ✓ Audit déjà réalisé », « + » dans une case du programme, ou clic sur un jour du calendrier (hôtel choisi en haut) → « Saisir un audit déjà réalisé » avec le score global.
- **Consultation** (tous les comptes, sauf directeur d'hôtel pour le cardex) : un clic sur un passage réalisé ouvre son rapport avec le score global et la fiche du client mystère (téléphone, e-mail, contact Alfred) ; « Voir la fiche » liste tous ses passages et scores.
- **Réservé aux administrateurs**, aussi côté script : créer, modifier ou supprimer un contact du cardex ; saisir ou modifier un audit réalisé et son score ; corriger une réponse (sauf droit « Modifier les réponses » donné à l'envoi d'un rapport).

## 9. Déroulé d'un audit
1. « + Nouvel audit » : il est prérempli avec le premier mois sans audit dans le programme. Choisir le format, l'hôtel, le canal, les dates et le client mystère.
2. Envoyer le lien ou l'e-mail de bienvenue au client. Créer les audits depuis l'adresse GitHub Pages.
3. Le client remplit son questionnaire.
   - Hors connexion, un bandeau le prévient.
   - L'envoi repart seul au retour du réseau.
4. Le rapport arrive seul dans Rapports. Un plan d'action est créé automatiquement pour les P0 non conformes.
5. Relecture avec l'auditeur, envoi éventuel aux utilisateurs, puis diffusion à l'hôtel.
6. Exports Excel et PowerPoint depuis le rapport.

## 10. Modifier les questions
- **Hôtels concernés** : une question peut être réservée à un ou plusieurs hôtels (boutons « Hôtels concernés » ; par défaut, tous).
- **Photos d'exemple** : « 📷 Ajouter une photo » attache une photo du standard à la question ; le client la voit sous la question (« 👀 Le standard Alfred ») et peut l'agrandir. Les photos fournies (lit, rideaux, uniformes, plaques, etc.) sont déjà rattachées à leurs questions.
- **Désactiver** : « 🚫 Désactiver la question » la retire des questionnaires sans la supprimer ; « 👁 Réactiver » la remet.
- **Corriger une réponse client** : dans un rapport, sous chaque réponse, « ✏️ Modifier la réponse » (Oui, Non, N/A, Non observé + motif). La réponse d'origine est gardée et peut être rétablie ; la note se recalcule.

- **Accès** : Librairie › Modifier les questions.
- **Ce qu'on peut changer** : texte, étape, moment, bloc de notation, priorité (le coefficient suit), périmètre, canal, équipement, applicabilité, justificatif.
- **Historique** : le bouton « 🕘 Historique des modifications » montre qui a changé quoi et quand.
- **Retirer une question** : c'est réversible.
