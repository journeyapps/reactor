import { SettingsCategory } from '../settings/SettingsCategory';
import { ioc } from '../inversify.config';
import { PrefsStore } from '../stores/PrefsStore';
import { BooleanSetting } from '../settings/BooleanSetting';

export class DateShowZoneSetting extends BooleanSetting {
  static KEY = '/dates/show-zone';

  constructor() {
    super({
      name: 'Display time zone alongside dates',
      description: 'Append the zone name to displayed dates, for example UTC or America/Denver.',
      key: DateShowZoneSetting.KEY,
      category: SettingsCategory.DATE_AND_TIME,
      checked: false
    });
  }

  static get() {
    return ioc.get(PrefsStore).getPreference<DateShowZoneSetting>(DateShowZoneSetting.KEY);
  }
}
