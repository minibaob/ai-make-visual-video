import {Composition} from "remotion";
import {Magpie10} from "./Magpie10";
import {TOTAL_FRAMES} from "./timeline";

export const MyComposition = () => {
  return (
    <Composition
      id="Magpie10"
      component={Magpie10}
      durationInFrames={TOTAL_FRAMES}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
