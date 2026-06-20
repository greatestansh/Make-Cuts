import React, { useState } from "react";
import {
  createInitialRegion,
  checkWinCondition,
  calculateCuts,
} from "./utils/gameLogic";

const CELL_SIZE = 60;

export default function App() {
  const [phase, setPhase] = useState("config");
  const [gridSize, setGridSize] = useState({ m: 5, n: 4 });
  const [regions, setRegions] = useState([]);
  const [currentPlayer, setCurrentPlayer] = useState(1);
  const [gameOver, setGameOver] = useState(false);
  const [winner, setWinner] = useState(null);
  const [selectedRegionId, setSelectedRegionId] = useState(null);

  const startSetup = () => {
    setRegions(createInitialRegion(gridSize.m, gridSize.n));
    setPhase("setup");
    setSelectedRegionId(null);
    setGameOver(false);
    setWinner(null);
    setCurrentPlayer(1);
  };

  const startPlaying = () => {
    if (checkWinCondition(regions)) {
      alert("The board is already fully cut. Reset and leave some pieces to play with.");
      return;
    }

    setPhase("playing");
    setCurrentPlayer(1);
    setGameOver(false);
    setWinner(null);
    setSelectedRegionId(null);
  };

  const handleMakeCut = (region, axis, index) => {
    const nextRegions = [
      ...regions.filter((r) => r.id !== region.id),
      ...calculateCuts(region, axis, index),
    ];

    setRegions(nextRegions);
    setSelectedRegionId(null);

    const isFinished = checkWinCondition(nextRegions);

    if (phase === "playing" && isFinished) {
      setGameOver(true);
      setWinner(currentPlayer);
      return;
    }

    if (phase === "playing") {
      setCurrentPlayer((player) => (player === 1 ? 2 : 1));
    }
  };

  if (phase === "config") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-neutral-900 font-sans text-white">
        <h1 className="mb-8 bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent">
          Make Cuts
        </h1>

        <div className="flex w-80 flex-col gap-5 rounded-2xl border border-neutral-700 bg-neutral-800 p-8 shadow-2xl">
          <div>
            <label className="mb-2 block text-sm font-bold text-neutral-300">
              Columns (Width)
            </label>
            <input
              type="number"
              min="1"
              max="12"
              value={gridSize.m}
              onChange={(e) =>
                setGridSize((prev) => ({
                  ...prev,
                  m: Number(e.target.value) || 1,
                }))
              }
              className="w-full rounded-lg border border-neutral-600 bg-neutral-700 p-3 text-white outline-none transition-all focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold text-neutral-300">
              Rows (Height)
            </label>
            <input
              type="number"
              min="1"
              max="12"
              value={gridSize.n}
              onChange={(e) =>
                setGridSize((prev) => ({
                  ...prev,
                  n: Number(e.target.value) || 1,
                }))
              }
              className="w-full rounded-lg border border-neutral-600 bg-neutral-700 p-3 text-white outline-none transition-all focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            onClick={startSetup}
            className="mt-4 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 py-3 font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:from-blue-400 hover:to-blue-500"
          >
            Create Paper
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-neutral-100 p-4 font-sans">
      <div className="mb-8 flex flex-col items-center text-center">
        <h1 className="mb-4 text-4xl font-extrabold text-neutral-800">
          Make Cuts
        </h1>

        {phase === "setup" ? (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-amber-300 bg-amber-100 px-8 py-4 shadow-sm">
            <span className="text-xl font-bold text-amber-800">Setup Mode</span>
            <p className="text-sm text-amber-700">
              Make initial pre-cuts, then start the game.
            </p>
            <button
              onClick={startPlaying}
              className="rounded-full bg-amber-500 px-6 py-2 font-bold text-white shadow transition-colors hover:bg-amber-600"
            >
              Start Game
            </button>
          </div>
        ) : (
          <div className="rounded-full border border-neutral-200 bg-white px-8 py-3 shadow-sm">
            {gameOver ? (
              <span className="text-2xl font-bold text-emerald-600">
                🎉 Player {winner} Wins!
              </span>
            ) : (
              <span className="flex items-center gap-3 text-xl font-bold">
                <span
                  className={`h-4 w-4 rounded-full ${
                    currentPlayer === 1 ? "bg-blue-500" : "bg-rose-500"
                  } animate-pulse`}
                />
                <span
                  className={
                    currentPlayer === 1 ? "text-blue-700" : "text-rose-700"
                  }
                >
                  Player {currentPlayer}&apos;s Turn
                </span>
              </span>
            )}
          </div>
        )}
      </div>

      <div
        className="relative rounded-sm bg-white shadow-2xl ring-8 ring-neutral-800"
        style={{
          width: `${gridSize.m * CELL_SIZE}px`,
          height: `${gridSize.n * CELL_SIZE}px`,
        }}
      >
        {regions.map((region) => {
          const isSelected = selectedRegionId === region.id;
          const isSingleCell = region.w === 1 && region.h === 1;
          const borderColor = phase === "setup" ? "amber" : "blue";

          return (
            <div
              key={region.id}
              onMouseEnter={() => {
                if (!isSingleCell && !gameOver) {
                  setSelectedRegionId(region.id);
                }
              }}
              onMouseLeave={() => setSelectedRegionId(null)}
              className={`absolute flex items-center justify-center transition-all duration-200 ease-out ${
                isSingleCell
                  ? "cursor-not-allowed border border-neutral-300 bg-neutral-200"
                  : "bg-white"
              } ${
                isSelected
                  ? "z-10 scale-[1.02] ring-4 ring-blue-500 shadow-xl"
                  : "z-0 border border-neutral-400"
              }`}
              style={{
                left: `${region.x * CELL_SIZE}px`,
                top: `${region.y * CELL_SIZE}px`,
                width: `${region.w * CELL_SIZE}px`,
                height: `${region.h * CELL_SIZE}px`,
                backgroundImage:
                  "linear-gradient(to right, rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.05) 1px, transparent 1px)",
                backgroundSize: `${CELL_SIZE}px ${CELL_SIZE}px`,
              }}
            >
              {isSelected && (
                <>
                  {Array.from({ length: region.w - 1 }, (_, i) => (
                    <div
                      key={`v-${i}`}
                      className="group absolute top-0 z-20 flex h-full w-6 -ml-3 cursor-crosshair justify-center"
                      style={{ left: `${(i + 1) * CELL_SIZE}px` }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleMakeCut(region, "vertical", i + 1);
                      }}
                    >
                      <div
                        className={`h-full w-1 rounded-full transition-all duration-150 bg-transparent group-hover:bg-${borderColor}-500`}
                      />
                    </div>
                  ))}

                  {Array.from({ length: region.h - 1 }, (_, i) => (
                    <div
                      key={`h-${i}`}
                      className="group absolute left-0 z-20 flex h-6 w-full -mt-3 cursor-crosshair items-center"
                      style={{ top: `${(i + 1) * CELL_SIZE}px` }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleMakeCut(region, "horizontal", i + 1);
                      }}
                    >
                      <div
                        className={`h-1 w-full rounded-full transition-all duration-150 bg-transparent group-hover:bg-${borderColor}-500`}
                      />
                    </div>
                  ))}
                </>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-10">
        <button
          onClick={() => setPhase("config")}
          className="rounded-full bg-neutral-300 px-6 py-2 font-bold text-neutral-700 transition-colors hover:bg-neutral-400"
        >
          Reset Board
        </button>
      </div>
    </div>
  );
}