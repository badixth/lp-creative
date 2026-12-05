import { createSeaFluid, transfers } from "./fluid.js";
const fluid = createSeaFluid();
self.onmessage = ({ data }) => {
  if (data.kind === "size") {
    fluid.resize(data.width, data.height, data.floor, data.level);
    fluid.pour(data.share);
  } else {
    for (let i = 0; i < data.nudges.length; i += 5)
      fluid.nudge(...data.nudges.slice(i, i + 5));
    fluid.pour(data.share);
    fluid.step(data.gx, data.gy, data.kickX, data.kickY);
  }
  const frame = fluid.frame();
  self.postMessage(frame, transfers(frame));
};
