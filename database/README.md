# Base de données

PostgreSQL 16, lancé avec Docker.

| Fichier | Rôle |
|---|---|
| `init.sql` | crée les types, les tables, les relations et les contraintes |
| `sample-data.sql` | ajoute les données de test (1 admin, 80 membres, 4 salles, 50 postes, des réservations) |

## Lancer la base

Depuis la racine du projet :

```bash
docker compose up -d db
```

Au premier démarrage, Docker exécute `init.sql` puis `sample-data.sql`.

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
| `alice.martin@example.com` | MEMBER | ACTIVE |
| `farid.benali@example.com` | MEMBER | PENDING (à valider par l'admin) |
| `gaelle.petit@example.com` | MEMBER | PENDING (email non validé) |
| `hugo.roux@example.com` | MEMBER | INACTIVE |

Les dates des réservations sont calculées par rapport au jour où la base est créée.
