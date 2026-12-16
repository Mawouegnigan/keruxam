# Keruxam

Keruxam (« Kër u Xam », la maison du savoir en wolof) est une plateforme de gestion scolaire SaaS, utilisable par plusieurs établissements et paramétrable pour le système béninois comme pour le système sénégalais.

**Stack :** Python, Django, Django REST Framework, PostgreSQL, Angular, Git/GitHub.

## 1. Prérequis

À installer une seule fois :

- Git
- Anaconda
- Docker Desktop (doit être démarré avant de lancer la base)
- Node 24 (version utilisée par le projet)

## 2. Récupérer le projet

```powershell
git clone https://github.com/Mawouegnigan/keruxam.git
cd keruxam
```

## 3. Configurer les variables secrètes

Le fichier `.env` contient les secrets. Il reste sur votre ordinateur et n'est jamais envoyé sur GitHub.

```powershell
copy .env.example .env
```

Ouvrez `.env` et remplacez les deux valeurs :

- `DB_PASSWORD` : choisissez un mot de passe pour la base de données.
- `DJANGO_SECRET_KEY` : une longue chaîne aléatoire. Pour en générer une :

```powershell
python -c "import secrets; print(secrets.token_urlsafe(50))"
```

## 4. Lancer la base de données

```powershell
docker compose up -d
```

La base PostgreSQL 17 démarre dans Docker, sur le port 54320 de votre ordinateur.

## 5. Lancer le backend (Django)

Dans l'Anaconda Prompt :

```powershell
conda create -n keruxam python=3.12
conda activate keruxam
pip install -r backend/requirements.txt
python backend/manage.py migrate
python backend/manage.py runserver 8001
```

Le backend utilise le port **8001** (et non 8000) : le frontend est configuré pour l'appeler à cette adresse. La première commande (`conda create`) ne se fait qu'une fois.

## 6. Lancer le frontend (Angular)

Dans un second terminal, avec Node 24 actif :

```powershell
cd frontend
npm install
npx ng serve
```

Ouvrez http://localhost:4200.

## 7. Vérifier que tout fonctionne

La page Angular doit afficher **« Keruxam fonctionne »**. Ce message vient du backend (http://127.0.0.1:8001/api/health/). S'il apparaît, la base, le backend et le frontend communiquent correctement.

## 8. Règles de travail avec Git

- Ne jamais travailler directement sur `main`.
- Une branche `develop` regroupe le travail en cours ; chaque module a sa propre branche, créée à partir de `develop` (exemple : `feature/m1-authentification`).
- Ne jamais envoyer sur GitHub un fichier `.env` ni un mot de passe.
- Un commit = une idée, avec un message clair en français.

## 9. Répartition des modules

| Bloc | Modules |
|------|---------|
| Ousmane | M1 Authentification, M2 Élèves, M3 Enseignants/classes/matières |
| Marcellin | M4 Notes/bulletins, M5 Cahier de texte et présence, M6 Tableau de bord/paramètres |
| Grégoire | M7 Frais et paiements, M8 Espace parents/notifications, M9 Emploi du temps, kit commun |