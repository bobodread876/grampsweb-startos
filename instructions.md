# Open your family tree

On a fresh install, in **Actions & Config**, open **Initial owner login** and copy the password. Launch Gramps Web, sign in as `owner`, then change the password in your account settings.

Create a person to start a new tree, or open the administration page and import an existing Gramps XML file. Upload its photographs and scans as well. Check that each media link opens its original file.

Before inviting anyone, mark sensitive people, sources and media records **Private**. Gramps Web treats living people as visible by default. Give a relative the **Guest** role to share only non-private records. **Members** can view private records. [User roles](https://www.grampsweb.org/install_setup/users/)

Choose a StartOS backup target and include Gramps Web in the backup. The package backs up family records, original media, accounts and settings together. The backup available inside Gramps Web covers tree data and omits media files. [Gramps Web backups](https://www.grampsweb.org/administration/backups/)


## Upgrading the February alpha

The direct upgrade is for squarmkt’s `26.2.0:0-alpha` with a named local tree, local accounts and the default media location. Keep a StartOS backup. The alpha’s backup omits its package settings, so also record the tree name and keep a secure copy of the alpha configuration if you need to return to it. It contains the application’s signing secret.

After updating, sign in with your existing account and password. Open the family tree and check a familiar relationship and photo. The **Initial owner login** action is for fresh installations.

Keep the alpha installed if you use custom paths, external sign-in, mail, AI or a multi-tree configuration. These setups need a separate migration.
