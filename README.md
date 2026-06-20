## Task 2: Make Cuts
This is a very simple strategic game where two players take turns making cuts on a grid until everything is reduced to tiny $1 \times 1$ squares.

**System Overview:**
Players alternate turns, making full-length cuts in either direction on the grid, working towards completely breaking it down.

**Implementation Details:**
* **Interface Mechanics:** The game features a dynamic display that shows possible cutting options based on where the player's cursor is hovering over the grid.
* **Configuration State:** At the start, players can make a set number of predefined cuts before switching to the regular turn-based gameplay.
* **Algorithmic Evaluation:** The game is designed to be deterministic, meaning the outcome can be calculated in $\mathcal{O}(1)$ time. Each valid cut increases the total number of regions by one. Therefore, who wins is determined solely by the parity of the initial grid size and the number of initial cuts made.
### Website: https://make-cuts.vercel.app/