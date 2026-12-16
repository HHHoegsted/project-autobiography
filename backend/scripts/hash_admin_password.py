"""Print a scrypt hash for the administration password environment variable."""

import getpass

from app.auth import hash_password


def main() -> None:
    """Read a password without echoing it and print its encoded hash."""
    print(hash_password(getpass.getpass("Administration password: ")))


if __name__ == "__main__":
    main()
