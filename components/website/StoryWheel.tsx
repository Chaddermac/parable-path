import { storyLinks } from "@/lib/website";
import { StorySymbol } from "./StorySymbol";
import { StoryWheelExplorer } from "./StoryWheelExplorer";

// Keep canonical profile content server-side; only small wheel data reaches the client.
export function StoryWheel() {
  return <StoryWheelExplorer stories={storyLinks} symbols={storyLinks.map(story=><StorySymbol key={story.room} room={story.room} decorative />)}/>;
}
