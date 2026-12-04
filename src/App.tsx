import { useState } from 'react';
import DiscordEditor from './editors/discord/DiscordEditor';
import WebsiteEditor from './editors/website/WebsiteEditor';

export default function App() {
  const [workspace, setWorkspace] = useState<'discord' | 'website'>('website');

  return (
    <div className={workspace === 'website' ? 'onyx-website-workspace' : undefined}>
      <nav className="app-navigation">
        <strong style={{ marginRight: 15 }}>◆ ONYX STUDIO</strong>
        <button
          className={`workspace-tab${workspace === 'website' ? ' active' : ''}`}
          onClick={() => setWorkspace('website')}
        >
          Website Studio
        </button>
        <button
          className={`workspace-tab${workspace === 'discord' ? ' active' : ''}`}
          onClick={() => setWorkspace('discord')}
        >
          Discord Studio
        </button>
      </nav>
      {workspace === 'website' ? <WebsiteEditor /> : <DiscordEditor />}
    </div>
  );
}
