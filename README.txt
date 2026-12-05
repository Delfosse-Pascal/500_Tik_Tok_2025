README - Plateforme vidéo de Pascal Delfosse
=================================================

Structure du projet
-------------------
- index.html         : Page d'accueil avec menu menant vers les tiroirs 001 → 010
- 001.html → 010.html: Pages vidéo, chacune correspondant à un tiroir
- 001/, 002/, ...    : Dossiers contenant les vidéos et miniatures
- style.css          : Feuille de style principale
- basedusite.css     : Base de style (fichier externe déjà lié)
- script.js          : Script JavaScript générique
- menu.js            : Script qui injecte le menu dynamique dans <header>

Emplacements à personnaliser
-----------------------------

1. Favicon
   - La balise suivante est incluse dans chaque <head> :
     <link rel="icon" href="https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/Site_Web/favicondepascal.png" type="image/png">
   - Remplacez l'URL si vous souhaitez un autre favicon.

2. Miniatures (thumbnails)
   - Chaque tiroir (001/, 002/, etc.) contient des fichiers video01.png → video50.png
   - Taille requise : 400x300 pixels.
   - Remplacez les fichiers générés par vos propres miniatures (conservez le même nom).

3. Vidéos
   - Chaque tiroir contient video01.mp4 → video50.mp4 (placeholders vides actuellement).
   - Remplacez-les par vos véritables vidéos en gardant les mêmes noms.

4. Activation YouTube
   - Dans chaque fichier 001.html → 010.html, chaque bloc vidéo contient un code prêt à l’emploi :
     <!-- Intégration YouTube préparée mais désactivée :
     <iframe width="400" height="300" src="https://www.youtube.com/embed/VIDEO_ID" frameborder="0" allowfullscreen></iframe>
     -->
   - Pour activer, supprimez simplement les balises de commentaire <!-- et --> autour de l'iframe.
   - Remplacez VIDEO_ID par l'identifiant de votre vidéo YouTube.

5. Styles et design
   - Personnalisez style.css et basedusite.css pour modifier couleurs, typographie, animations.
   - La mise en page est responsive (s'adapte à mobile, tablette, ordinateur).

6. Arrière-plans aléatoires
   - Le script en fin de page sélectionne un fond au hasard parmi 10 images hébergées.
   - Vous pouvez remplacer les URLs des images dans le tableau "images".

Bonnes pratiques
----------------
- Conservez la même structure de noms pour éviter des erreurs de liens.
- Si vous ajoutez plus de pages (011.html, etc.), copiez une page modèle et adaptez.
- Pour optimiser le SEO, ajoutez des <meta description> et enrichissez les attributs alt des images.

-- Fin du README --
