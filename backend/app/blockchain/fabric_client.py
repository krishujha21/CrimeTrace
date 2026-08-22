"""
CrimeTrace AI — FabricClient
Hyperledger Fabric Python SDK wrapper.
Same interface as MockBlockchain (log_action, get_logs, get_by_hash).
NEVER REMOVE THIS CLASS.
"""
import logging
from typing import Optional, Dict, Any, List

logger = logging.getLogger(__name__)


class FabricClient:
    """
    Wraps the Hyperledger Fabric Python SDK.
    Exposes the same interface as MockBlockchain so the app can
    transparently switch between the two.
    """

    def __init__(self) -> None:
        try:
            # Attempt to import the Fabric SDK
            # In production, this would be: from hfc.fabric import Client
            raise ImportError(
                "Hyperledger Fabric Python SDK is not installed. "
                "Install it with: pip install fabric-sdk-py "
                "or set FABRIC_ENABLED=false to use MockBlockchain."
            )
        except ImportError as e:
            raise ImportError(str(e))

    def log_action(self, action_type: str, actor: str, data: dict) -> str:
        """Record an action to the Fabric ledger. Returns tx_hash."""
        raise NotImplementedError("FabricClient not connected")

    def get_logs(self, page: int, limit: int) -> List[Dict[str, Any]]:
        """Return paginated ledger entries from Fabric."""
        raise NotImplementedError("FabricClient not connected")

    def get_by_hash(self, tx_hash: str) -> Optional[Dict[str, Any]]:
        """Retrieve a single entry by tx hash from Fabric."""
        raise NotImplementedError("FabricClient not connected")
