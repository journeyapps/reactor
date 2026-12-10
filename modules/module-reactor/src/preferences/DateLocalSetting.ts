import { SettingsCategory } from '../settings/SettingsCategory';
import { ioc } from '../inversify.config';
import { PrefsStore } from '../stores/PrefsStore';
import { BooleanSetting } from '../settings/BooleanSetting';

export class DateLocalSetting extends BooleanSetting {
  static KEY = '/dates/local-time';

  constructor() {
    super({
      name: 'Display dates in local time',
      description: 'Use your device’s time zone when displaying and editing dates. Turn off to use UTC.',
      key: DateLocalSetting.KEY,
      category: SettingsCategory.DATE_AND_TIME,
      checked: true
    });
  }

  static get() {
    return ioc.get(PrefsStore).getPreference<DateLocalSetting>(DateLocalSetting.KEY);
  }
}
