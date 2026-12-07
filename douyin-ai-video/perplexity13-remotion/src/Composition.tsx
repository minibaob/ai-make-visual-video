import {Composition} from "remotion";
import {Perplexity13} from "./Perplexity13";
import {TOTAL_FRAMES} from "./timeline";

export const MyComposition = () => {
  return (
    <Composition
      id="Perplexity13"
      component={Perplexity13}
      durationInFrames={TOTAL_FRAMES}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
