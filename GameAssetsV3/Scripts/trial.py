"""Session directories. Samples are always resolved by packs.examples()."""
from control import *
S=V/'Scripts'
T=V/'Tests'
def init(d):
 for k in 'QA Models Blender Textures Animations Videos Sprites Renders Materials Scripts'.split():(d/k).mkdir(parents=True,exist_ok=True)
