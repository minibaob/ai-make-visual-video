import {Composition} from "remotion";
import {Orca08} from "./Orca08";
import {TOTAL_FRAMES} from "./timeline";

export const MyComposition = () => {
  return (
    <Composition
      id="Orca08"
      component={Orca08}
      durationInFrames={TOTAL_FRAMES}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
