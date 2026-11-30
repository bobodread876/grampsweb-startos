"""Provision the owner before the HTTP listener accepts connections."""
import json
from pathlib import Path

from gramps_webapi.app import create_app
from gramps_webapi.auth import add_user, get_all_user_details
from gramps_webapi.auth.const import ROLE_ADMIN

with create_app().app_context():
    if not get_all_user_details(tree=None, all_trees=True):
        settings = json.loads(Path("/run/gramps-startos/atoll.json").read_text())
        if not settings.get("initialPassword"):
            raise RuntimeError("No existing users found in the migrated user database. Restore the alpha backup before continuing.")
        add_user("owner", settings["initialPassword"], "Tree owner", None, ROLE_ADMIN, None)
