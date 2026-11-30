# Gramps Web for StartOS

Collaborate on a family tree, document relationships and sources, and attach scans and photographs. This StartOS package is based on squarmkt’s Gramps Web alpha. [Upstream](https://github.com/gramps-project/gramps-web) · [Original StartOS port](https://git.disroot.org/squarmkt/gramps-startos) · [User instructions](instructions.md)

## Runtime and dependencies

The package uses the upstream Gramps Web image on x86_64 and aarch64. The web process and Celery worker share files and communicate with a private Valkey process bound to loopback. StartOS supplies HTTPS for the web interface on internal port 5000. No external database, email account or subscription is required. The initial package supports one tree and local user accounts.

## Setup and actions

StartOS generates a random initial password on installation. An initialization step creates the owner before the web listener starts. **Initial owner login** reveals the original password to the StartOS administrator. Change it in Gramps Web after signing in. **Set web address** selects the address used in generated links.

## Storage, health and recovery

The tree database, user database, authentication secret, original media, search index, stored tree backups and StartOS settings have persistent volumes. The settings file holds the initial login and selected address. StartOS backups include these volumes. Temporary files and generated reports can be recreated. Restrict access to backup drives because the tree can contain private records and original documents.

The **Family tree** check requests the web interface. **Background jobs** pings the named Celery worker through Valkey. If imports or exports stop progressing, check that worker status and the service log before submitting the same job again.

## Building

Develop inside a StartOS packaging workspace. Run `npm ci`, then `make x86` and `make arm`. The original packaging history is retained.

### Upgrading squarmkt’s alpha

The direct upgrade covers `26.2.0:0-alpha` with a named local SQLite tree, local accounts and the default media location. The package retains the selected tree, accounts and media. Sign in with your existing password. See the [upgrade instructions](instructions.md#upgrading-the-february-alpha) for the backup steps and configuration limits.
