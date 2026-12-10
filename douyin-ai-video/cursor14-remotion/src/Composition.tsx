import {Composition} from "remotion";
import {Cursor14} from "./Cursor14";
import {TOTAL_FRAMES} from "./timeline";

export const MyComposition = () => {
  return (
    <Composition
      id="Cursor14"
      component={Cursor14}
      durationInFrames={TOTAL_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
