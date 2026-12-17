"""Keep the original messaging update command working from a linked skill."""
from pathlib import Path
import runpy

runpy.run_path(str(Path(__file__).resolve().parents[3] / "sync.py"), run_name="__main__")
