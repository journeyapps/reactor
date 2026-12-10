import { ioc, PrefsStore, SetSetting, SettingsCategory } from '@journeyapps/reactor-mod';
import type { editor } from 'monaco-editor';
import { computed } from 'mobx';

enum MinimapMode {
  OFF = 'off',
  HOVER = 'hover',
  ALWAYS = 'always'
}

export class EditorMinimapSetting extends SetSetting {
  static KEY = '/editor/minimap';

  static get(): EditorMinimapSetting {
    return ioc.get(PrefsStore).getPreference(EditorMinimapSetting.KEY);
  }

  constructor() {
    super({
      key: EditorMinimapSetting.KEY,
      name: 'Minimap',
      category: SettingsCategory.CODE_EDITOR,
      description: 'Show a miniature overview at the edge of the editor. Click or drag it to navigate the file.',
      value: MinimapMode.OFF,
      options: [
        { key: MinimapMode.OFF, label: 'Off' },
        { key: MinimapMode.HOVER, label: 'On hover' },
        { key: MinimapMode.ALWAYS, label: 'Always' }
      ]
    });
  }

  @computed get minimap(): editor.IEditorMinimapOptions {
    return {
      enabled: this.value === MinimapMode.HOVER || this.value === MinimapMode.ALWAYS,
      autohide: this.value === MinimapMode.HOVER ? 'mouseover' : 'none'
    };
  }
}
