import { SettingsCategory } from '../settings/SettingsCategory';
import { ioc } from '../inversify.config';
import { PrefsStore } from '../stores/PrefsStore';
import { BooleanSetting } from '../settings/BooleanSetting';

export class LargerCMDPalletSetting extends BooleanSetting {
  static KEY = '/advanced/larger-cmd-pallet';

  constructor() {
    super({
      name: 'Use a larger command palette',
      description: 'Widen the desktop palette and show more results at once.',
      key: LargerCMDPalletSetting.KEY,
      category: SettingsCategory.APPEARANCE,
      checked: false
    });
  }

  static get() {
    return ioc.get(PrefsStore).getPreference<LargerCMDPalletSetting>(LargerCMDPalletSetting.KEY);
  }
}
