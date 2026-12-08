# Le Bal de Noël — site de candidatures
React + Vite + TS + Tailwind + Framer Motion + FormSubmit. Aucun backend.

## Lancer
npm install && npm run dev   # build : npm run build

## FormSubmit
1. Envoie une 1re candidature test depuis le site déployé.
2. FormSubmit envoie un e-mail d'activation à l'adresse de réception : clique le lien. Ensuite chaque candidature arrive par e-mail.
3. Les pièces jointes ne sont pas garanties : teste avec 1 image. Sinon, demande aux candidats de les envoyer séparément.

## Vercel
Pousse sur GitHub → vercel.com → Import → preset Vite (build `npm run build`, sortie `dist`). Aucune variable d'environnement.

## Réutiliser pour un autre événement
Tout se change dans `src/config/event.ts` : nom, slogan, textes, palette, e-mail, objet, étapes, champs, règles (min/max lignes/mots).
