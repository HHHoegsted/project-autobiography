"""Run the standard backend checks."""

import subprocess
import sys


def main() -> None:
    """Run lint, type and test checks."""
    for command in (["ruff", "check", "."], ["mypy", "app"], ["pytest"]):
        subprocess.run([sys.executable, "-m", *command], check=True)


if __name__ == "__main__":
    main()
