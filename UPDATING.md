# Updating Gramps Web

Check the stable frontend release at https://github.com/gramps-project/gramps-web/releases. Inspect the matching ghcr.io/gramps-project/grampsweb tag for both Linux architectures and pin its index digest in startos/manifest/index.ts. The combined image embeds the Python API; record the installed gramps-webapi version from inside the image. Compare the deployment services and environment against the upstream example at https://github.com/gramps-project/gramps-web-docs/tree/main/examples/docker-compose-base. Verify the Valkey pin on both architectures.
