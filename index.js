const fs = require('fs');

// Weights for normalization (tune these as needed)
const weights = {
  performanceScore: 0.4,
  seniorityMonths: 0.2,
  targetAchievedPercent: 0.25,
  activeClients: 0.15,
};

function normalizeAgents(agents) {
  const max = {
    performanceScore: Math.max(...agents.map(a => a.performanceScore)),
    seniorityMonths: Math.max(...agents.map(a => a.seniorityMonths)),
    targetAchievedPercent: Math.max(...agents.map(a => a.targetAchievedPercent)),
    activeClients: Math.max(...agents.map(a => a.activeClients)),
  };

  return agents.map(agent => {
    return {
      ...agent,
      normalizedScore:
        (agent.performanceScore / max.performanceScore || 0) * weights.performanceScore +
        (agent.seniorityMonths / max.seniorityMonths || 0) * weights.seniorityMonths +
        (agent.targetAchievedPercent / max.targetAchievedPercent || 0) * weights.targetAchievedPercent +
        (agent.activeClients / max.activeClients || 0) * weights.activeClients
    };
  });
}

function allocateDiscount(input) {
  const agents = normalizeAgents(input.salesAgents);
  const totalScore = agents.reduce((sum, a) => sum + a.normalizedScore, 0);

  const allocations = agents.map(agent => {
    const share = (agent.normalizedScore / totalScore) * input.siteKitty;
    let justification = [];

    if (agent.performanceScore >= 85) justification.push("high performance");
    if (agent.seniorityMonths >= 12) justification.push("long-term contribution");
    if (agent.targetAchievedPercent >= 75) justification.push("strong target achievement");
    if (agent.activeClients >= 10) justification.push("high client responsibility");

    return {
      id: agent.id,
      assignedDiscount: Math.round(share),
      justification: justification.length > 0 ? justification.join(", ") : "average performance"
    };
  });

  return { allocations };
}

// Run script with input.json if executed directly
if (require.main === module) {
  const input = JSON.parse(fs.readFileSync('input.json', 'utf-8'));
  const result = allocateDiscount(input);
  console.log(JSON.stringify(result, null, 2));
}

module.exports = { allocateDiscount };
