import {Composition} from "remotion";
import {Qbot11} from "./Qbot11";
import {TOTAL_FRAMES} from "./timeline";

export const MyComposition = () => {
  return (
    <Composition
      id="Qbot11"
      component={Qbot11}
      durationInFrames={TOTAL_FRAMES}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
