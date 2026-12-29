from __future__ import annotations

from maa.custom_action import CustomAction

from kpetit.agent.daily.exploration import Exploration
from kpetit.agent.registration import agent_action


@agent_action("kpetit.exploration")
class ExplorationAction(CustomAction):
    def run(self, context, argv):
        del argv
        return Exploration(context).run_assist()
