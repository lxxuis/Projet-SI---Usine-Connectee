# Projet-SI---Usine-Connectee
Projet SI - Usine Connectee ; sur le développement d’une Solution de Relevé de Données Process.


Afin de pouvoir réaliser ce projet, nous nous devons d'être connecté au réseau WiFi API 2.4Hz dans le but de se connecter au réseau de l'automate.

L'idéal ici est d'utiliser un ordinateur de l'école, mais l'utilisation de tout autre ordinateur reste une possibilité.

-----------------------------------------------------------------------------------------------------------------------------
Notre équipe se compose de 2 personnes :
- NGUEMA ASLAN & PECQUET LOUIS, élève I5 PAUC à l'école polytechnique UniLaSalle Amiens.

                                                        TAG Tracker

  Notre application TAG Tracker est un prototype de suivi de variables automates développé dans le cadre de notre projet SI en Usine Connectée à UniLaSalle Amiens. Depuis un navigateur, un opérateur que&l qu'il soit doit pouvoir se connecter et accéder aux écrans de configuration. Le serveur lit un registre Modbus TCP et fournit une API pour gérer les automates, les varaibles à surveiller et les mesures enregistrées dans MariaDB afin d'avoir une historisation des états des varaibles.

                                                          ETAT ACTUEL
  
| Fonction | Comportement actuel |
| --- | --- |
| Accès opérateur | La connexion, la déconnexion et la protection des pages et de l’API passent par une session de huit heures. |
| Lecture automate | Une requête vers `/temperature` déclenche la lecture d’un registre sur l’automate configuré dans le code. Le résultat est une valeur brute. |
| Configuration | L’API permet de lister et d’ajouter des automates et des variables en base. Dans l’interface, le bouton de la page automate ouvre la page des variables. Le raccordement des formulaires à l’API reste à réaliser. |
| Historique | L’API permet d’enregistrer une mesure et de relire les mesures par date décroissante. La collecte périodique reste à réaliser. Le graphique de l’interface utilise des données de démonstration et charge Chart.js depuis Internet. |


                                                        Architecture 

{Schéma architecture}


                                                          Prérequis
Démarrer sur Windows
                                                    
Prévoir Node.js 22.12 ou ultérieur, npm et une instance MariaDB démarrée. L’automate est nécessaire uniquement pour tester la lecture terrain.
1. Ouvrir PowerShell dans le dossier contenant package.json, puis installer les dépendances et créer la configuration locale.

npm ci
Copy-Item .env.example .env

2. Dans un client MariaDB, exécuter comptes.sql. Ce script crée la base TAGTRACKER et les tables d’accès tag_comptes et tag_sessions. Pour utiliser le suivi, importer également le schéma métier de l’équipe. Les trois tables attendues figurent ci-dessous. Leur script de création reste à ajouter au projet.
3. Dans .env, renseigner DB_USER et DB_PASSWORD avec les identifiants du compte MariaDB utilisé par le serveur. Vérifier DB_HOST, DB_PORT et DB_NAME. Garder ce fichier hors du dépôt. Les valeurs par défaut de HOST et PORT dans le modèle donnent un accès depuis le poste local.
4. Vérifier la connexion à la base, créer un compte opérateur avec sa propre adresse, puis démarrer le serveur.

npm run db:test
npm run compte -- ajouter operateur@exemple.fr
npm start

5. Ouvrir http://localhost:3000 et se connecter avec le mot de passe affiché lors de la création du compte. Pour retirer l’accès à cet opérateur, exécuter npm run compte -- retirer operateur@exemple.fr.

                                                    Tester le prototype

| Vérification | Manipulation | Résultat attendu |
| --- | --- | --- |
| Base de données | Exécuter `npm run db:test`. | Le terminal affiche la connexion réussie et le nom de la base sélectionnée. |
| Protection des pages | Ouvrir `http://localhost:3000/automate.html` en navigation privée. Se connecter, puis se déconnecter et rouvrir cette adresse. | La page automate s’ouvre pendant la session. Avant la connexion et après la déconnexion, le navigateur revient au formulaire. |
| Lecture Modbus | Avec une session ouverte et l’automate accessible, ouvrir `http://localhost:3000/temperature`. | Le JSON contient `variable` et `valeur`. Comparer la valeur au registre observé dans l’automate. Une valeur de zéro est une lecture valide. En cas d’erreur de lecture, `valeur` vaut `null`. |
| Historique | Avec une session ouverte et les tables métier installées, ouvrir `http://localhost:3000/valeurs`. | Le serveur renvoie un tableau JSON, vide si aucune mesure n’a été enregistrée. |



Si tu vois ce message c'est quoi la mise à jour du projet de Vscode à Github à été effectué.