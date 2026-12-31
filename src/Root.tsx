import React from 'react';
import { Composition } from 'remotion';
import { CharacterShowcase } from './scenes/CharacterShowcase';
import { EpicCombat10s } from './scenes/EpicCombat10s';
import { FightDemo } from './scenes/FightDemo';
import { ItadoriVsLuffyGear3 } from './scenes/ItadoriVsLuffyGear3';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ItadoriVsLuffyGear3"
        component={ItadoriVsLuffyGear3}
        durationInFrames={300}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="EpicCombat10s"
        component={EpicCombat10s}
        durationInFrames={300}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="FightDemo"
        component={FightDemo}
        durationInFrames={150}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="CharacterShowcase"
        component={CharacterShowcase}
        durationInFrames={150}
        fps={30}
        width={1280}
        height={720}
      />
    </>
  );
};
