# Guide de dépannage - Erreur MIME Type

## Problème
Erreur: "Refused to execute script because its MIME type ('application/json') is not executable"

## Solutions

### 1. Nettoyer le cache et redémarrer
```bash
# Arrêter le serveur Expo (Ctrl+C)
# Puis exécuter:
npx expo start --clear
```

### 2. Supprimer les caches et node_modules
```bash
# Supprimer les caches
rm -rf node_modules
rm -rf .expo
rm -rf .metro
npm cache clean --force

# Réinstaller les dépendances
npm install

# Redémarrer
npx expo start --clear
```

### 3. Vérifier la configuration
- Vérifiez que `babel.config.js` a `react-native-reanimated/plugin` en dernier
- Vérifiez que `metro.config.js` existe et est correctement configuré
- Vérifiez que tous les imports sont corrects

### 4. Vérifier les erreurs dans la console
L'erreur MIME type signifie souvent qu'il y a une erreur JavaScript. Vérifiez:
- La console du terminal où Expo tourne
- La console du navigateur (F12)
- Les logs Metro pour voir l'erreur réelle

### 5. Si le problème persiste
Essayez de démarrer sans le web:
```bash
npx expo start --android
# ou
npx expo start --ios
```

Puis testez sur le web séparément.

