import { SettingsCategory } from '../settings/SettingsCategory';
import { BooleanSetting } from '../settings/BooleanSetting';
import { PrefsStore } from '../stores/PrefsStore';
import { ioc } from '../inversify.config';

export class RestoreOpenPanelsSetting extends BooleanSetting {
  static KEY = '/workspace/restore-open-panels';

  static get(): RestoreOpenPanelsSetting {
    return ioc.get(PrefsStore).getPreference(RestoreOpenPanelsSetting.KEY);
  }

  constructor() {
    super({
      key: RestoreOpenPanelsSetting.KEY,
      name: 'Restore open panels on startup',
      description:
        'Reopen the previous panel layout. Turn off to start built-in workspaces with their default panels. Custom workspaces keep their saved layouts.',
      category: SettingsCategory.WORKSPACE,
      checked: true
    });
  }
}
