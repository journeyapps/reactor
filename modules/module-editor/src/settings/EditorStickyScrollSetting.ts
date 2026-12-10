import { BooleanSetting, ioc, PrefsStore, SettingsCategory } from '@journeyapps/reactor-mod';

export class EditorStickyScrollSetting extends BooleanSetting {
  static KEY = '/editor/sticky-scroll';

  static get(): EditorStickyScrollSetting {
    return ioc.get(PrefsStore).getPreference(EditorStickyScrollSetting.KEY);
  }

  constructor() {
    super({
      key: EditorStickyScrollSetting.KEY,
      name: 'Sticky scroll',
      description: 'Keep enclosing scopes, such as functions and XML elements, visible at the top as you scroll.',
      category: SettingsCategory.CODE_EDITOR,
      checked: true
    });
  }
}
