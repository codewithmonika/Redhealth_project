# Smart Discount Allocation Engine

## Overview

This project allocates a fixed discount kitty fairly among sales agents based on performance, seniority, target achievement, and client responsibility.

## Approach

Each agent's attributes are normalized and weighted:
- Performance: 40%
- Seniority: 20%
- Target Achievement: 25%
- Active Clients: 15%

Final allocation is proportional to weighted scores.

## How to Run

```bash
node index.js

##  Run Tests

```bash
node test.js
```

##  Assumptions

- Input is clean and validated.
- Rounding uses `Math.round`.
- Normalization avoids division by 0.

## Sample Output

```json
{
  "allocations": [
    {
      "id": "A1",
      "assignedDiscount": 6000,
      "justification": "high performance, long-term contribution, strong target achievement, high client responsibility"
    },
    {
      "id": "A2",
      "assignedDiscount": 4000,
      "justification": "average performance"
    }
  ]
}
```