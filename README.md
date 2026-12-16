# CoWork'Space

## Lancer le projet avec Docker

Prérequis : Docker Desktop avec Docker Compose.

Depuis la racine du dépôt :

```bash
docker compose up --build
```

Une fois les conteneurs démarrés :

- Application : <http://localhost:5173>
- API : <http://localhost:3001/api>
- Santé de l'API : <http://localhost:3001/api/health>

La base PostgreSQL est initialisée au premier démarrage avec les scripts de
`database/` et ses données sont conservées dans le volume `pgdata`.
L'API utilise une clé JWT de développement par défaut. Pour la remplacer,
définissez `JWT_SECRET` dans un fichier `.env` à la racine du dépôt avant le
lancement. Cette configuration est destinée au développement local, pas à la
production.

Pour arrêter les services sans supprimer les données :

```bash
docker compose down
```

Pour consulter les journaux :

```bash
docker compose logs -f
```

La suppression des données nécessite `docker compose down -v`. Elle efface
définitivement le volume PostgreSQL.

Pour les détails de la base et des comptes de test, voir [database/README.md](database/README.md).