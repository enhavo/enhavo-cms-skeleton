Enhavo CMS Skeleton
===================

Project skeleton for [enhavo](https://github.com/enhavo/enhavo) 0.15 (Symfony 6.4).

Requirements
------------

- PHP >= 8.3
- Composer
- Node.js with Corepack enabled (`corepack enable`), Yarn 4 is bundled in `.yarn/releases`
- A database (e.g. MySQL/MariaDB)
- Optional: [enhavo-cli](https://github.com/enhavo/enhavo-cli)

Create a project
----------------

```
$ composer create-project enhavo/cms-skeleton [PROJECT-NAME]
$ cd [PROJECT-NAME]
```

Configuration
-------------

Create a `.env.local` and set up your configuration

```
$ touch .env.local
```

For example, you can configure the `DATABASE_URL`

```
DATABASE_URL="mysql://db_user:db_password@127.0.0.1:3306/db_name?serverVersion=8.0&charset=utf8"
```

Or if you like the template mode use

```
APP_ENV=template
```

Generate a secret and add it to your `.env.local`

```
$ echo "APP_SECRET=$(php -r 'echo bin2hex(random_bytes(16));')" >> .env.local
```

Install
-------

With the [enhavo-cli](https://github.com/enhavo/enhavo-cli):

```
$ enhavo init -a
```

Or manually:

```
$ composer install
$ yarn install
$ bin/console doctrine:database:create
$ bin/console doctrine:migrations:migrate
$ yarn build
```

Docker
------

The project comes with a `Dockerfile` based on the
[enhavo-app](https://hub.docker.com/r/enhavo/enhavo-app) image and a `compose.yaml`
with a MariaDB database. The project directory is mounted into the container and
the database is stored in `var/mysql`.

```
$ docker compose up -d
$ docker compose exec app composer install
$ docker compose exec app yarn install
$ docker compose exec app yarn build
$ docker compose exec app bin/console doctrine:migrations:migrate
```

Open [http://localhost:8080](http://localhost:8080). The database is available
on `localhost:3306` (user `enhavo`, password `enhavo`, database `enhavo`).
Change the ports with `HTTP_PORT` and `DB_PORT` if they are already in use.

For development with hot module replacement, run the vite dev servers inside the container

```
$ docker compose exec app yarn admin:dev
$ docker compose exec app yarn theme:dev
```

The dev server ports are taken from `VITE_ADMIN_PORT` and `VITE_THEME_PORT` in `.env`
and published with the same port number, because the browser and PHP use the same URL.
Run `yarn install` inside the container, native modules are compiled for Linux there.

Add packages or other changes for the container to the `Dockerfile` and rebuild
with `docker compose up -d --build`.

Frontend
--------

```
$ yarn admin:dev     # dev server for the admin
$ yarn theme:dev     # dev server for the theme
$ yarn build         # production build of admin and theme
```
