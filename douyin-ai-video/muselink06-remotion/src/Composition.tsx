import {Composition} from "remotion";
import {MuseLink06} from "./MuseLink06";
import {TOTAL_FRAMES} from "./timeline";

export const MyComposition = () => {
  return (
    <Composition
      id="MuseLink06"
      component={MuseLink06}
      durationInFrames={TOTAL_FRAMES}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
