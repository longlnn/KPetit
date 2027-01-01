import io
import os
from pathlib import Path
import sys

if isinstance(sys.stdout, io.TextIOWrapper):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
if isinstance(sys.stderr, io.TextIOWrapper):
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")

from kpetit.agent.runtime_paths import data_directory
from kpetit.paths import app_root

project_dir = app_root()
data_dir = data_directory(project_dir)

if not os.environ.get("MAAFW_BINARY_PATH"):
    for maafw_dir in (project_dir / "maafw", Path.cwd() / "maafw"):
        if maafw_dir.is_dir():
            os.environ["MAAFW_BINARY_PATH"] = str(maafw_dir)
            break

from maa.agent.agent_server import AgentServer
from maa.tasker import Tasker

from kpetit.agent.log_rotation import configure_agent_log_rotation

import kpetit.agent.action.auto_recovery
import kpetit.agent.action.bazaar_bridge_fishing
import kpetit.agent.action.beachcombing
import kpetit.agent.action.claim_tasks
import kpetit.agent.action.close_game
import kpetit.agent.action.coastal_fishing
import kpetit.agent.action.coastal_route_test
import kpetit.agent.action.custom_movement
import kpetit.agent.action.daily_config
import kpetit.agent.action.daily_tasks
import kpetit.agent.action.exploration
import kpetit.agent.action.flower_placement
import kpetit.agent.action.game_key
import kpetit.agent.action.glenn_food
import kpetit.agent.action.glenn_sell
import kpetit.agent.action.inland_lake_fishing
import kpetit.agent.action.pond_route
import kpetit.agent.action.island_map
import kpetit.agent.action.map_player_locate
import kpetit.agent.action.minimap_goto
import kpetit.agent.action.motion_calibrate_action
import kpetit.agent.action.music_play
import kpetit.agent.action.npc_chat
import kpetit.agent.action.npc_visit
import kpetit.agent.action.open_meteors
import kpetit.agent.action.recipe_explore
import kpetit.agent.action.recipe_hint
import kpetit.agent.action.shop_bulk_buy
import kpetit.agent.action.shop_item_scan
import kpetit.agent.action.star_visit
import kpetit.agent.action.start_game
import kpetit.agent.action.tree_chopping
import kpetit.agent.action.tree_chopping_pickup
import kpetit.agent.album.wiring.album_scan  # refactored edition (kpetit.agent.layers)
import kpetit.agent.backpack.wiring.backpack_scan  # refactored edition (kpetit.agent.layers)
import kpetit.agent.neighbors.wiring.neighbor_scan  # refactored edition (kpetit.agent.layers)
import kpetit.agent.cooking.wiring.inventory_scan  # refactored edition (kpetit.agent.layers)
import kpetit.agent.cooking.wiring.recipe_scan  # refactored edition (kpetit.agent.layers)
import kpetit.agent.cooking.wiring.auto_cook  # refactored edition (kpetit.agent.layers)
import kpetit.agent.cooking.wiring.value_cook  # refactored edition (kpetit.agent.layers)
import kpetit.agent.crafting.wiring.craft_queue  # refactored edition (kpetit.agent.layers)
import kpetit.agent.recognition.ui_template


def main():
    agent_log_dir = data_dir / "debug" / "agent"
    agent_log_dir.mkdir(parents=True, exist_ok=True)
    Tasker.set_log_dir(str(agent_log_dir))
    configure_agent_log_rotation(agent_log_dir, Tasker.set_log_dir)
    if len(sys.argv) < 2:
        print("Usage: python main.py <socket_id>")
        print("socket_id is provided by AgentIdentifier.")
        sys.exit(1)
    socket_id = sys.argv[-1]
    if not AgentServer.start_up(socket_id):
        raise RuntimeError("AgentServer failed to start")
    if os.environ.get("KPETIT_NOTIFY_READY") == "1":
        print("KPETIT_AGENT_READY", flush=True)
    AgentServer.join()
    AgentServer.shut_down()


if __name__ == "__main__":
    main()
