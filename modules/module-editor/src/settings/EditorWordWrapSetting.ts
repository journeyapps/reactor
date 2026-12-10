import { BooleanSetting, ioc, PrefsStore, SettingsCategory } from '@journeyapps/reactor-mod';

export class EditorWordWrapSetting extends BooleanSetting {
  static KEY = '/editor/word-wrap';

  static get(): EditorWordWrapSetting {
    return ioc.get(PrefsStore).getPreference(EditorWordWrapSetting.KEY);
  }

  constructor() {
    super({
      key: EditorWordWrapSetting.KEY,
      name: 'Word wrap',
      category: SettingsCategory.CODE_EDITOR,
      description: 'Display long lines across multiple rows to fit the width of the editor pane.',
      checked: false
    });
  }
}
