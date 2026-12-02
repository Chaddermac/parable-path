import { publicStories } from "@/lib/website";
import { StorySymbol } from "./StorySymbol";
import { StoryWheelExplorer } from "./StoryWheelExplorer";

// Keep canonical profile content server-side; only small wheel data reaches the client.
export function StoryWheel() {
  return <StoryWheelExplorer stories={publicStories.map(({room,slug,label,field,ink,profile,roomData})=>({room,slug,label,field,ink,storyName:profile.storyName,trueStory:roomData.trueStory,practice:profile.practices[0]}))} symbols={publicStories.map(story=><StorySymbol key={story.room} room={story.room} decorative />)}/>;
}
