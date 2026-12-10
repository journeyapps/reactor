import { BooleanSetting, ioc, PrefsStore, SettingsCategory } from '@journeyapps/reactor-mod';

export class EnableVimSetting extends BooleanSetting {
  static KEY = '/editor/vim-enabled';

  constructor() {
    super({
      name: 'Enable Vim keybindings',
      description: 'Use Vim modes and keyboard commands in the code editor.',
      category: SettingsCategory.CODE_EDITOR,
      checked: false,
      key: EnableVimSetting.KEY
    });
  }

  static enabled() {
    return EnableVimSetting.get().checked;
  }

  static get(): EnableVimSetting {
    return ioc.get(PrefsStore).getPreference(EnableVimSetting.KEY);
  }
}
