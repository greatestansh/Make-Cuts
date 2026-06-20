const generateId = () => crypto.randomUUID();

export const createInitialRegion = (width, height) => [
  {
    id: generateId(),
    x: 0,
    y: 0,
    w: width,
    h: height,
  },
];

export const checkWinCondition = (regions) =>
  regions.every(({ w, h }) => w === 1 && h === 1);

export const calculateCuts = (region, axis, cutPosition) => {
  const isVertical = axis === "vertical";

  const firstRegion = {
    id: generateId(),
    x: region.x,
    y: region.y,
    w: isVertical ? cutPosition : region.w,
    h: isVertical ? region.h : cutPosition,
  };

  const secondRegion = {
    id: generateId(),
    x: isVertical ? region.x + cutPosition : region.x,
    y: isVertical ? region.y : region.y + cutPosition,
    w: isVertical ? region.w - cutPosition : region.w,
    h: isVertical ? region.h : region.h - cutPosition,
  };

  return [firstRegion, secondRegion];
};