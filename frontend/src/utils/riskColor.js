// Owner: Frontend Lead | Last modified: 2026-08-22

/**
 * Returns color classes and label for a given risk score (0.0 to 1.0)
 * Red > 0.8, Orange > 0.6, Green <= 0.6
 */
export function getRiskProperties(score) {
  const numericScore = parseFloat(score) || 0;
  
  if (numericScore >= 0.8) {
    return {
      label: 'High Risk',
      color: 'red',
      textColor: 'text-red-400',
      bgColor: 'bg-red-500/10',
      borderColor: 'border-red-500/30',
      badgeClass: 'bg-red-950/70 text-red-400 border border-red-800/60 shadow-sm shadow-red-950/50',
      markerColor: '#ef4444',
      glowClass: 'shadow-red-500/20'
    };
  }
  
  if (numericScore >= 0.6) {
    return {
      label: 'Medium Risk',
      color: 'orange',
      textColor: 'text-orange-400',
      bgColor: 'bg-orange-500/10',
      borderColor: 'border-orange-500/30',
      badgeClass: 'bg-orange-950/70 text-orange-400 border border-orange-800/60 shadow-sm shadow-orange-950/50',
      markerColor: '#f97316',
      glowClass: 'shadow-orange-500/20'
    };
  }
  
  return {
    label: 'Low Risk',
    color: 'green',
    textColor: 'text-emerald-400',
    bgColor: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/30',
    badgeClass: 'bg-emerald-950/70 text-emerald-400 border border-emerald-800/60 shadow-sm shadow-emerald-950/50',
    markerColor: '#22c55e',
    glowClass: 'shadow-emerald-500/20'
  };
}

export function getSeverityBadge(severity) {
  const sev = (severity || '').toLowerCase();
  if (sev === 'high') {
    return 'bg-red-500/15 text-red-400 border border-red-500/30';
  }
  if (sev === 'medium') {
    return 'bg-amber-500/15 text-amber-400 border border-amber-500/30';
  }
  return 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30';
}
