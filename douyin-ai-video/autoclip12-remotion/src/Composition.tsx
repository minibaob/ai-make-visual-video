import {Composition} from "remotion";
import {Autoclip12} from "./Autoclip12";
import {TOTAL_FRAMES} from "./timeline";

export const MyComposition = () => {
  return (
    <Composition
      id="Autoclip12"
      component={Autoclip12}
      durationInFrames={TOTAL_FRAMES}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
