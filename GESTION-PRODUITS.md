# Gérer les produits d’AKIM BOUTIQUE

Les produits affichés dans la section Boutique sont désormais centralisés dans le fichier `products.json`.

## Ajouter un produit
Ajoutez un nouvel objet dans la liste du fichier, en respectant les mêmes champs que les produits existants :
- `id` : identifiant unique, sans espace ;
- `active` : `true` pour afficher le produit ;
- `category`, `title`, `description` : textes affichés ;
- `price`, `commission` : prix et commission vérifiés ;
- `discoveryUrl`, `checkoutUrl` : liens exacts fournis par la plateforme ;
- `visual` : `video`, `web` ou `digital` ;
- `visualLabel` : petit libellé visuel ;
- `featured` : `true` pour mettre la carte en avant, sinon `false`.

## Modifier un produit
Modifiez les champs concernés directement dans son objet de `products.json`.

## Retirer temporairement un produit
Passez simplement `"active": true` à `"active": false`. Le produit reste dans le fichier mais n’apparaît plus sur le site.

## Supprimer définitivement
Retirez l’objet complet correspondant du tableau JSON. Attention à conserver une virgule correcte entre les objets.

Les changements se font dans GitHub, dans le dépôt `akimboutique/Akim-boutique-`, branche `main`. Après validation et déploiement du site, la boutique affichera la nouvelle liste.

**Important :** cette première version est une gestion centralisée dans GitHub, pas encore un tableau de bord administrateur sur le site. Ne publiez que des liens, prix et commissions vérifiés.
