import { ioc, PrefsStore, SetSetting, SettingsCategory } from '@journeyapps/reactor-mod';

enum WhitespaceMode {
  OFF = 'none',
  SELECTION = 'selection',
  ALL = 'all'
}

export class EditorWhitespaceSetting extends SetSetting {
  static KEY = '/editor/show-whitespace';

  static get(): EditorWhitespaceSetting {
    return ioc.get(PrefsStore).getPreference(EditorWhitespaceSetting.KEY);
  }

  constructor() {
    super({
      key: EditorWhitespaceSetting.KEY,
      name: 'Show whitespace',
      description: 'Mark spaces and tabs throughout the file or only in selected text.',
      category: SettingsCategory.CODE_EDITOR,
      value: WhitespaceMode.SELECTION,
      options: [
        { key: WhitespaceMode.OFF, label: 'Off' },
        { key: WhitespaceMode.SELECTION, label: 'Selection' },
        { key: WhitespaceMode.ALL, label: 'All' }
      ]
    });
  }

  get mode(): WhitespaceMode {
    if (this.value === WhitespaceMode.OFF || this.value === WhitespaceMode.ALL) return this.value;
    return WhitespaceMode.SELECTION;
  }
}
