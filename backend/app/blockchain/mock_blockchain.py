"""
CrimeTrace AI — MockBlockchain
In-memory blockchain ledger for development and SIH demo.
Same interface as FabricClient — NEVER REMOVE THIS CLASS.
"""
import hashlib
import uuid
from datetime import datetime, timezone
from typing import Optional, Dict, Any, List


class MockBlockchain:
    """In-memory mock of a permissioned blockchain ledger."""

    def __init__(self) -> None:
        self.ledger: List[Dict[str, Any]] = []

    def log_action(self, action_type: str, actor: str, data: dict) -> str:
        """Record an action to the in-memory ledger. Returns tx_hash."""
        entry = {
            "tx_hash": self._generate_hash(),
            "action_type": action_type,
            "actor": actor,
            "data": data,
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "status": "committed",
        }
        self.ledger.append(entry)
        return entry["tx_hash"]

    def get_logs(self, page: int, limit: int) -> List[Dict[str, Any]]:
        """Return paginated ledger entries, newest first."""
        start = max(0, len(self.ledger) - page * limit)
        end = start + limit
        return list(reversed(self.ledger[start:end]))

    def get_by_hash(self, tx_hash: str) -> Optional[Dict[str, Any]]:
        """Retrieve a single ledger entry by its transaction hash."""
        return next((e for e in self.ledger if e["tx_hash"] == tx_hash), None)

    def _generate_hash(self) -> str:
        """Generate a SHA-256 hash to simulate a blockchain tx hash."""
        return hashlib.sha256(str(uuid.uuid4()).encode()).hexdigest()[:64]
