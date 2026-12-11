# Roadmap conversion T4 2026 — suivi step by step

Légende : [ ] à faire · [x] fait · (Site) = je peux le faire ici · (Équipe) = hors site (Odoo, Mika, commerciaux)

## Étape 1 — Mesure et RGPD (J1)
- [ ] (Équipe) Rappeler les 11 demandes « Nouveau », motif de perte obligatoire, revenu attendu, fusion doublons Odoo
- [x] (Équipe) Plausible retiré le 27/10/2026 (ajouté le 18/04/2026 par une session antérieure, aucun compte derrière) ; tableau de référence à établir depuis l'export Clarity 20/09 → 19/10
- [x] (Site) J1.5 Bannière cookies « Accepter / Refuser » implémentée le 28/10/2026 : Clarity ne se charge qu'après « Accepter » (vérifié : aucune requête Microsoft avant le clic, y compris après « Refuser »), choix mémorisé et jamais redemandé, « Gérer mes cookies » en pied de page rouvre la bannière, page « Politique de cookies » conforme au fonctionnement réel. Bannière habillée le 28/10 (illustration cookie, titre « On vous offre un cookie ? », ton plus chaleureux). Reste : publication sur mfinances.be.

## Étape 2 — Vitesse de l'accueil (J2.1)
- [x] (Site) Photo LCP optimisée en AVIF avec repli WebP et tailles adaptées : 24 388 octets contre 45 278 (−46 %), affichage vérifié à 390, 973 et 1280 px ; temps PageSpeed à mesurer après publication.
- [ ] (Équipe) Mesure PageSpeed avant (sur le site en ligne, avant publication)
- [x] (Site) Titre, sous-titre et boutons du haut de l'accueil visibles sans animation
- [x] (Site) Vérifier/corriger le préchargement de l'image principale
- [x] (Site) Charger chatbot et animations après l'affichage
- [ ] (Équipe) Mesure PageSpeed après publication (objectif LCP mobile < 2,5 s)

## Étape 3 — URL en double (J2.2)
- [x] (Site) URL testées : /tarifs et /tarifs/ répondent toutes deux 200 (www et http déjà redirigés). Canonicals OK.
- [x] (Équipe) Redirections 301 importées dans Encited ; cinq pages et le sitemap vérifiés en ligne lors de l’étape précédente
- [x] (Équipe) Réindexation demandée le 27/10/2026 pour accueil, tarifs, services, DAF, diagnostic, contact et à propos (déjà indexées, selon Search Console rapportée par l’utilisateur)

## Étape 4 — Extraits Google des 7 pages (J2.3)
- [x] (Site) Tableau avant/après titres + descriptions préparé le 27/10/2026 (DAF, intérêts immobilier, tarifs, à propos, requalification loyer, services, horeca) — étape 3 dans le suivi de conversation
- [ ] (Équipe) Validation Mika des propositions avant application ; aucune métadonnée du site modifiée
- [ ] (Site) Mise à jour

## Étape 5 — Doublons Odoo et suivi des envois (J2.4, J2.5)
- [ ] (Site) Chercher une piste ouverte avec le même e-mail avant d'en créer une (fonction serveur submit-lead) + test 3 envois
- [x] (Site) Événement contact_form_submit déclenché sur chaque formulaire qui crée une piste (Contact, Diagnostic, ChatBot, ChecklistTresorerie, ChecklistControleBureau, FraisDefendables, CalculateurQuotite, GenerateurBail) avec tagCtaContext avant chaque événement. Implémenté le 09/11/2026.

## Étape 6 — Bouton « Réserver un appel » partout (J4.1)
- [x] (Site) Validation du 27/10 appliquée : appel rouge et diagnostic contour marine sur accueil, tarifs, services et ServicePageHero ; ouverture du rendez-vous Odoo vérifiée
- [x] (Site) Plausible retiré de `index.html` le 27/10/2026 ; Clarity conservé ; appointment_click et contact_form_submit envoyés à Clarity
- [ ] (Site) Bouton principal « Réserver un appel de 20 minutes » dès le premier écran : accueil, tarifs, services, secteurs
- [x] (Site) Bandeau fixe mobile opt-in (showStickyCta) activé sur les 3 articles fiscaux, déclenché à 30 % du scroll (et non plus au dépassement du hero), lien direct vers le rendez-vous Odoo avec UTM. Implémenté le 09/11/2026
- [ ] (Site) Formulaire court (nom, e-mail, téléphone, besoin) en bas des pages services et secteurs
- [x] (Site) Mesure appointment_click / contact_form_submit par page : tagPage(pathname) envoie page_path + page_type à Clarity à chaque route ; installClickTracking envoie cta_page + cta_location (via data-cta-location) avant chaque appointment_click et contact_click ; contact_form_submit déclenché sur les 8 formulaires (contact, diagnostic, chatbot, checklists, calculateurs, générateur bail) avec tagCtaContext. Implémenté le 09/11/2026.

## Étape 7 — Encadrés dans le blog (J4.2)
- [x] (Site) Encadré de conversion (inlineCta, composant ArticleInlineCta) après le 2e intertitre : implémenté le 09/11/2026 sur les 3 articles cités par les IA (VVPRbis, réserve de liquidation, requalification du loyer) avec CTA spécifique au sujet et lien booking Odoo (BOOKING_URL). Bouton dédié au sujet ajouté aussi en hero et en fin d'article. CTA fin gère les liens externes (target=_blank + UTM). Liens croisés (relatedLinks) entre les 3 articles + /services/fiscalite/. dateModified ajouté aux 3 articles. data-cta-location="article_inline" sur l'encadré.
- [ ] (Site) Étendre les encadrés aux autres catégories (trésorerie, création, DAF, contrôle de gestion) et aux 10 articles les plus vus

## Étape 8 — Guides → rendez-vous (J4.3, J4.4)
- [ ] (Site) Page de confirmation des guides : proposer un créneau
- [ ] (Site) E-mails 2 et 4 des séquences : lien de rendez-vous signé Mika
- [x] (Site) Promesse de rappel personnel sous 72 h conservée ; aucune modification vers 4 h ou 48 h
- [ ] (Équipe) Activité automatique « Appel de qualification » 48 h + vue « Demandes sans activité » dans Odoo

## Étape 9 — Preuve sociale près des boutons (J4.5)
- [ ] (Site) Avis Google à côté des boutons : accueil, tarifs, services
- [ ] (Équipe) 3 cas clients validés par les clients, puis (Site) intégration

## Étape 10 — Pages pilotage (J6.1)
- [ ] (Site) DAF, contrôle de gestion, trésorerie, services : réponse courte en haut, tableau « ce que vous recevez », FAQ 5 questions, liens depuis 5 articles
- [ ] (Équipe) Validation Mika + cas clients chiffrés

## Étape 11 — IA, local, segments (J6.2–J6.4)
- [ ] (Site) Grille GEO 15 questions + réponses sourcées sur les pages
- [ ] (Équipe) Fiche Google + campagne d'avis ; décision Mika ASBL / particuliers
- [ ] (Site) Si décidé : CTA adaptés sur pages ASBL et articles particuliers

## Typographie et relecture
- [x] (Site) Tirets cadratins retirés du texte visible le 28/10/2026 : 339 remplacements contextualisés (virgule, deux-points, « | », « à », « Article N. ») sur pages, interface, métadonnées, FAQ et outils ; corps des longs articles de blog conservés ; libellés décoratifs de section conservés. 27 tests réussis, 31 pages vérifiées sans tiret dans le texte lu.

## Bilan J+28
- [ ] (Équipe) Comparaison avant/après par source

## Étape 12 — Assistant du site : SEO/GEO et conversion (16/11/2026)
- [x] (Site) Liens vers les articles conservés dans les réponses (ils étaient remplacés par /contact/)
- [x] (Site) Questions des visiteurs gardées anonymement (courriels/téléphones masqués, 13 mois) + questions sans article dans le tableau de bord
- [x] (Site) Bouton rouge « Réserver un appel » dans la conversation + rappel sous 72 h (au lieu de 24 h)
- [x] (Site) Accroches et guide gratuit adaptés à chaque catégorie du blog
- [x] (Site) Mesure du parcours : ouverture → message → article / rendez-vous / diagnostic → courriel laissé
- [x] (Site) Phrase dans la politique de confidentialité

## Étape 13 — Assistant : contrôle et conformité (18/11/2026)
- [x] (Site) Contrôle automatique de chaque réponse avant affichage : montants de la liste seulement, rappel 72 h seulement, termes interdits (SCI, garanti, promesse chiffrée, se dire humain) ; une réécriture puis réponse de repli
- [x] (Site) Série de tests du contrôle (24 cas)
- [x] (Site) Mention « Assistant IA » + « informations générales, pas un conseil personnalisé » ; consignes : ne jamais nier être une IA
- [x] (Site) Témoignages chiffrés non vérifiés retirés des consignes (remplacés par la note Google)
- [x] (Site) Version des consignes et résultat du contrôle enregistrés avec chaque question
- [x] (Site) Message de sortie sur téléphone (remontée rapide ou 60 % de lecture d'un article)
- [x] (Site) Détection des mots avec accents (« ça » ≠ SA, « contrôle » ≠ insulte)
- [ ] (Équipe) Mika : valider la règle « salaires/paie hors formules » et fournir 3 cas clients réels
- [ ] (Site) Ensuite : réponses validées par Mika, transfert urgent (contrôle fiscal), base de connaissances

## Étape 14 — Assistant : contrôle durci et corrections hors contrôle (18/11/2026)
- [x] (Site) Contrôle durci : prix imposé par le visiteur, « garanti » avec fausse négation, délais en jours/« demain », réductions ≠ 21 %, liens externes et internes hors liste, décimales, année collée
- [x] (Site) Liens internes contrôlés avec la liste des pages + articles du catalogue ; délai maximal sur l'appel au modèle
- [x] (Site) Coordonnées laissées : afficher téléphone + rendez-vous si l'envoi échoue ; fiche Odoo échappée
- [x] (Site) Textes en dur reformulés et passés au contrôle par un test (« milliers d'euros », « moins cher », « diagnostic gratuit 30 min »)
- [x] (Site) Un seul score d'intérêt client/serveur ; limite de messages qui ne coupe plus les visiteurs chauds en premier
- [x] (Site) Purge 13 mois planifiée ; avertissement « n'écrivez pas de nom » + politique nuancée
- [x] (Site) Contexte visiteur filtré avant les consignes (prénom, source, campagne, pages)
- [x] (Site) Règle salaires : ni confirmer ni exclure ; « avis vérifiés » retiré ; doublon du catalogue retiré ; résultat du contrôle dans le tableau de bord
- [ ] (Équipe) Mika : FAQ validée (horaires, délais, fréquence des rendez-vous, contenu Essentiel) ; nombre d'avis Google

## Étape 15 — Statistiques de l'assistant (18/11/2026)
- [x] (Site) Choix de la période (7, 30, 90 jours) avec comparaison à la période précédente
- [x] (Site) Constats automatiques « À retenir » (replis, thèmes sans article, pages muettes, rendez-vous)
- [x] (Site) Export Excel des questions et des chiffres
- [x] (Site) Essais exclus : aperçu, adresse de test, poste local et sessions « test- »

## Étape 16 — Accessibilité malvoyants (20/11/2026)
- [x] (Site) Petits textes pâles foncés (gris, rose, rouge clair) sur tout le site, contraste AA
- [x] (Site) Lien « Aller au contenu principal » au premier appui sur Tab
- [x] (Site) Grands mots décoratifs ignorés par les lecteurs d'écran
- [x] (Site) Assistant fermé invisible au clavier ; réponses annoncées aux lecteurs d'écran
- [x] (Site) Champs du calculateur bureau et du générateur de bail reliés à leur étiquette
- [x] (Site) Noms des menus, ordre des titres sur Contact, en-têtes de tableaux, liens soulignés

## Étape 17 — Liens réseaux sociaux officiels (27/11/2026)
- [x] (Site) 1. Bas de page : icône LinkedIn → Page entreprise /company/mfinancessrl
- [x] (Site) 2. Données structurées de l'entreprise : liste des 6 profils (Facebook lisible, + YouTube, + TikTok)
- [x] (Site) 3. Bas de page : Facebook → facebook.com/mfinances
- [x] (Site) 4. Bas de page : YouTube → youtube.com/@mfinances_expertcomptable
- [x] (Site) 5. Fichier llms.txt et page À propos : vérifier qu'aucun ancien lien ne traîne (LinkedIn de Mika gardé dans la section fondateur)
- [x] (Site) 6. Vérification : clic sur chaque icône (ordi + mobile), recherche des anciens liens, test des données structurées
- [ ] (Équipe) Signature e-mail HTML avec les mêmes liens (fichier livrable, installation par Roméo)
- [ ] (Équipe) Mika : profil LinkedIn rattaché à la Page entreprise

## Étape 18 — Surveillance des liens (01/12/2026)
- [x] (Site) Vérification de nuit de tous les liens de mfinances.be, alerte à junior@msl-itech.com
- [x] (Site) Test qui bloque un lien interne vers une page inexistante
- [ ] (Équipe) Le site msl-itech.com (lien « Design by » du bas de page) est injoignable : le remettre en ligne ou retirer le lien

## Étape 19 — Maillage contextuel ciblé (09/12/2026)
- [x] (Site) Vérifier les 15 adresses exactes des sources et cibles
- [x] (Site) Insérer ou adapter les 11 liens dans le texte, sans doublon vers une même cible
- [x] (Site) Vérifier les 11 liens par clic dans le navigateur, sans doublon dans le texte ; test des liens internes réussi et phrases modifiées récapitulées

## Étape 20 — Titres et descriptions Google de 8 pages (09/12/2026)
- [x] (Site) Remplacer le titre et la description des 8 pages listées, sans toucher au contenu visible
- [x] (Site) Vérifier dans le navigateur et chercher les titres en double sur tout le site (96 pages, aucun doublon)

## Étape 21 — Orientation depuis l’accueil (09/12/2026)
- [x] (Site) Analyser le premier écran sur ordinateur et mobile avant modification
- [x] (Site) Ajouter « Vous êtes… » avec six liens existants et bénéfices courts, sans image
- [x] (Site) Afficher « Forfaits à partir de 275 € HTVA/mois » dans l’accroche avec lien vers les tarifs
- [x] (Site) Vérifier les liens et le rendu sur ordinateur et mobile, montrer les captures sans publier

## Étape 23 — Conversion sur six articles fiscaux
- [x] (Site) Vérifier les articles et les destinations existantes
- [x] (Site) Ajouter les textes demandés au premier tiers et en fin, sans modifier les paragraphes
- [x] (Site) Vérifier les liens et montrer un article sur ordinateur et mobile, sans publier
- [x] (Site) Préserver le suivi historique des boutons et les UTM, reprendre « En 30 minutes » dans les trois réponses concernées ; 23 tests et les six articles vérifiés dans le navigateur
- [x] (Site) Publication des ajustements validés des six articles demandée sur Lovable

## Étape 24 — Trois pages de profil : questions fréquentes et conversion (10/12/2026)
- [x] (Site) Page ASBL : 8 questions (H2 + H3), données structurées identiques, bloc « Réserver un appel » / « Diagnostic gratuit », liens « comptable pour ASBL » depuis Comptabilité et Tarifs
- [x] (Site) Page ASBL : 4 questions sans réponse retirées de la page et du FAQPage, ancien bloc final retiré, publication demandée le 10/12/2026
- [ ] (Équipe) Mika : fournir les réponses pour remettre les 4 questions ASBL retirées (seuils grande association, TVA, activités commerciales, registre UBO)
- [ ] (Site) Page Indépendants et startups : 6 questions, bloc de rendez-vous, liens « comptable pour indépendant » depuis 2 articles ; en attente de validation avant publication
- [ ] (Équipe) Mika : réponses pour « indépendant complémentaire » et « que fournir chaque trimestre » (questions non publiées)
- [ ] (Site) Assistant : version v5 (tarifs remisés de 21 %) prête, mise en ligne en attente de l'accord
- [ ] (Site) Page Société en veille : 6 questions fusionnées (4 d'origine + TVA, comptes annuels), bloc de rendez-vous avec « Voir les forfaits », liens « société en veille » depuis Tarifs et Comptabilité ; en attente de validation avant publication
- [ ] (Équipe) Mika : réponses pour « cotisations sociales du dirigeant », « durée maximale de la veille », « veille ou dissolution » (questions non publiées) ; vérifier « trois exercices consécutifs » et « 50 € à 1 250 € » dans la section Risques

## Étape 25 — Mention de validité des chiffres des indépendants (10/12/2026)
- [x] (Site) Mention datée ajoutée aux 3 réponses concernées et aux mêmes chiffres dans leurs 3 articles sources (7 occurrences, dont une réponse directe) ; rendu ordinateur/mobile et FAQPage vérifiés, 23 tests réussis, sans publication

## Étape 26 — Netteté des photos (10/12/2026)
- [x] (Site) Original des indépendants restauré en WebP haute qualité, même photo et même cadrage
- [x] (Site) Accueil : compression additionnelle réduite et taille choisie adaptée au recadrage
- [ ] (Équipe) Fournir l’original haute résolution de la photo actuelle d’accueil (seule la version 800 × 436 est disponible)
- [x] (Site) Sélection des tailles corrigée dans ResponsiveImage, vérifiée sur ordinateur/mobile ; 11 tests ciblés réussis, sans publication
- [x] (Site) Photos d’en-tête des 9 autres pages « Qui nous accompagnons » restaurées depuis leurs originaux (1280 × 720, même photo, même cadrage), vérifiées dans le navigateur, sans publication
- [x] (Site) Photos d’en-tête des 7 pages Services restaurées depuis leurs originaux (même photo, même cadrage), vérifiées sur ordinateur et mobile, sans publication

## Étape 27 — Textes alternatifs et article lié (10/12/2026)
- [x] (Site) Test des dates d'articles : règles (format, pas avant la publication, pas dans le futur) au lieu de dates figées ; 187 tests réussis
- [x] (Site) Textes alternatifs descriptifs sur 92 pages : logo du pied de page, illustration du bandeau de cookies, photos d'en-tête Services et « Qui nous accompagnons », À propos, Contact, Tarifs, Société en veille
- [x] (Site) Article « Inventaire de fin d'année 2026 » passé en ligne (catalogue de l'assistant et llms.txt mis à jour dans le code)
- [x] (Site) Article « Stocks dormants » passé en ligne aussi ; test ajouté : aucun article en ligne ne pointe vers un brouillon
- [x] (Site) Blocage Google (noindex) de l'article « Inventaire de fin d'année 2026 » : venait du statut brouillon, levé par la mise en ligne ; à publier
- [ ] (Site) Catalogue de l'assistant : mise en ligne liée à celle de la version v5, en attente de l'accord
- [x] (Site) Accueil : textes alternatifs précisés (photo d'en-tête, deux portraits de Mika)
- [x] (Site) Trois articles ramenés à 2 clics de l'accueil : deux articles BFR dans « Nos articles trésorerie » (page Trésorerie), « Inventaire de fin d'année 2026 » en « À lire » (page Comptabilité)
- [x] (Site) Dates du sitemap calculées depuis l’historique réel (script + test de fraîcheur), 69 dates corrigées

## Étape 28 — Titres et descriptions Google de 7 pages (10/12/2026)
- [x] (Site) Textes actuels relevés puis remplacés sur 4 pages fixes et 3 articles, sans changement du contenu visible, des H1, du design ou des URL
- [x] (Site) Textes exacts et canonicals vérifiés dans le navigateur sur les 7 pages ; 98 pages contrôlées, aucun titre dupliqué, aucune erreur navigateur ; 227 tests réussis

## Étape 29 — Chemin d'arrivée des demandes (10/12/2026)
- [x] (Site) Ajouter chatbot, formulaire et diagnostic uniquement si utm_content est vide, sans modifier la provenance mémorisée
- [x] (Site) 246 tests réussis ; assistant vérifié après navigation interne avec contenu vide et contenu existant, demandes interceptées sans créer de piste Odoo

## Étape 30 — Adresses inconnues (11/12/2026)
- [x] (Site) Conserver l’adresse inconnue et afficher « introuvable » sans redirection automatique vers l’accueil ; canonical corrigée pour ne plus désigner l’accueil
- [ ] (Équipe) Configurer le vrai statut HTTP 404 dans Encited ou Cloudflare : les deux domaines répondent actuellement HTTP 200 et le site React ne peut pas modifier ce statut
