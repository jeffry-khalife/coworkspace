# Base de données

PostgreSQL 16, lancé avec Docker.

| Fichier | Rôle |
|---|---|
| `init.sql` | crée les types, les tables, les relations et les contraintes |
| `sample-data-seed.sql` | ajoute le compte admin, 50 postes et 4 salles de démonstration |

## Lancer la base

Depuis la racine du projet :

```bash
docker compose up -d db
```

Au premier démarrage, Docker exécute `init.sql` puis `sample-data-seed.sql`.
Pour ajouter l'administrateur à une base déjà initialisée, exécuter :

```bash
docker compose exec -T db psql -U coworkspace -d coworkspace -f /docker-entrypoint-initdb.d/02-sample-data.sql
```

| Paramètre | Valeur |
|---|---|
| Hôte | `localhost` |
| Port | `5432` |
| Base | `coworkspace` |
| Utilisateur | `coworkspace` |
| Mot de passe | `coworkspace` |

Pour le backend Node, copier `backend/node-express/.env.example` en `.env`.

## Se connecter en ligne de commande

```bash
docker exec -it coworkspace-db psql -U coworkspace -d coworkspace
```

## Repartir de zéro

Les scripts ne sont exécutés que si le volume est vide. Après une modification de `init.sql` ou `sample-data.sql` :

```bash
docker compose down -v
docker compose up -d db
```

`-v` supprime le volume, donc **toutes les données**.

## Comptes de test

Mot de passe pour tous : `Password123!`

| Email | Rôle | Statut |
|---|---|---|
| `admin@coworkspace.fr` | ADMIN | ACTIVE |

Les dates des réservations sont calculées par rapport au jour où la base est créée.
