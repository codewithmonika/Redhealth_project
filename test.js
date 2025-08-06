const { allocateDiscount } = require('./index');

function testCase(name, input, expectedSum) {
  const result = allocateDiscount(input);
  const sum = result.allocations.reduce((acc, a) => acc + a.assignedDiscount, 0);
  console.log(`${name}: ${sum === expectedSum ? "✅ Passed" : "❌ Failed"}`);
}

// Test 1: Normal Case
testCase("Normal Case", {
  siteKitty: 10000,
  salesAgents: [
    { id: "A1", performanceScore: 90, seniorityMonths: 18, targetAchievedPercent: 85, activeClients: 12 },
    { id: "A2", performanceScore: 70, seniorityMonths: 6, targetAchievedPercent: 60, activeClients: 8 }
  ]
}, 10000);

// Test 2: All same scores
testCase("All Same Scores", {
  siteKitty: 6000,
  salesAgents: [
    { id: "B1", performanceScore: 50, seniorityMonths: 12, targetAchievedPercent: 50, activeClients: 5 },
    { id: "B2", performanceScore: 50, seniorityMonths: 12, targetAchievedPercent: 50, activeClients: 5 }
  ]
}, 6000);

// Test 3: Rounding edge case
testCase("Rounding Case", {
  siteKitty: 3,
  salesAgents: [
    { id: "C1", performanceScore: 100, seniorityMonths: 12, targetAchievedPercent: 90, activeClients: 10 },
    { id: "C2", performanceScore: 90, seniorityMonths: 10, targetAchievedPercent: 80, activeClients: 8 },
    { id: "C3", performanceScore: 80, seniorityMonths: 8, targetAchievedPercent: 70, activeClients: 6 }
  ]
}, 3);
