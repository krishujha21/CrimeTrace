"""
CrimeTrace AI — ML Pipeline Tests
"""
import pytest
from app.ml.pipeline import get_live_heatmap


def test_get_live_heatmap_fallback():
    """
    Assert ML pipeline successfully returns a valid list of hotspots
    even without a database session (triggering fallback/synthetic logic).
    """
    heatmap = get_live_heatmap(db=None)
    assert isinstance(heatmap, list)
    assert len(heatmap) > 0

    # Verify expected dictionary fields
    for item in heatmap:
        assert "lat" in item
        assert "lng" in item
        assert "intensity" in item
        assert "risk_score" in item
        assert "district" in item
        assert "state" in item
        assert "crime_type" in item
        assert "predicted_window" in item

        # Verify values are reasonable
        assert 0.0 <= item["risk_score"] <= 1.0
        assert isinstance(item["lat"], float)
        assert isinstance(item["lng"], float)
