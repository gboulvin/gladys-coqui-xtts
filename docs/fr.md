# Coqui XTTS

Synthèse vocale locale avec clonage de voix, sur votre propre GPU.

## Installation

1. Lancez un serveur Coqui XTTS sur votre réseau, par exemple [xtts-api-server](https://github.com/daswer123/xtts-api-server) (un GPU est recommandé). Placez l'échantillon de la voix à cloner dans son dossier des voix.
2. Dans Gladys, ouvrez **Intégrations**, puis le magasin des intégrations externes, cherchez **Coqui XTTS** et cliquez sur **Installer**.

## Configuration

Ouvrez l'onglet **Configuration** et renseignez l'**URL du serveur** (ex. `http://192.168.1.20:8020`), la **Voix** (nom de la voix clonée) et une **Langue par défaut**. Le bouton **Tester le serveur XTTS** vérifie la connexion et la voix.

## Utilisation

Dans la carte **Voix** de la page Intelligence artificielle de Gladys, sélectionnez cette intégration. Gladys parle alors avec elle : action de scène _jouer une notification_ et réponses de l'assistant vocal. Tout reste sur votre réseau. Les textes sont limités à 2 000 caractères et le clip à 5 Mo.

Cette intégration n'a ni appareils, ni déclencheurs de scène, ni widgets : elle fournit seulement la voix.

## Aide

Une question ou un problème ? Demandez sur le [forum de la communauté Gladys](https://community.gladysassistant.com) ou ouvrez une issue sur le [dépôt GitHub](https://github.com/gboulvin/gladys-coqui-xtts/issues).
