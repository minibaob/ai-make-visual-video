import {Composition} from "remotion";
import {Gemini07} from "./Gemini07";
import {TOTAL_FRAMES} from "./timeline";

export const MyComposition = () => {
  return (
    <Composition
      id="Gemini07"
      component={Gemini07}
      durationInFrames={TOTAL_FRAMES}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
