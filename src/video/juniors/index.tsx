// Remotion entry for the videos in the post "A junior was out for two weeks".
// Re-render with `npm run video:juniors`; the output goes to public/videos/blog/.
import { Composition, registerRoot } from "remotion";
import { Drive, DRIVE_FRAMES } from "./Drive";
import { Ladder, LADDER_FRAMES } from "./Ladder";
import { FPS, HEIGHT, WIDTH } from "./theme";

function Root() {
  return (
    <>
      <Composition id="Ladder" component={Ladder} durationInFrames={LADDER_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />
      <Composition id="Drive" component={Drive} durationInFrames={DRIVE_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />
    </>
  );
}

registerRoot(Root);
