import * as React from 'react';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/style.css';
import { styled } from '../../../stores/themes/reactor-theme-fragment';
import { observer } from 'mobx-react';

export interface DatePickerInputWidgetProps {
  date: Date;
  dateChanged: (date: Date) => any;
  className?: string;
  timeZone?: string;
}

namespace S {
  export const Container = styled.div<{}>`
    .rdp-root {
      --rdp-accent-color: ${(p) => p.theme.text.primary};
      --rdp-today-color: ${(p) => p.theme.guide.accent};
      --rdp-accent-background-color: ${(p) => p.theme.header.primary};
      --rdp-day-height: 30px;
      --rdp-day-width: 30px;
      --rdp-day_button-height: 28px;
      --rdp-day_button-width: 28px;
      --rdp-day_button-border-radius: 3px;
      --rdp-selected-border: none;
      --rdp-nav-height: 30px;
      --rdp-weekday-padding: 4px 0;
      font-size: 13px;
      color: ${(p) => p.theme.text.primary};
    }

    .rdp-selected {
      font-size: inherit;
    }

    .rdp-selected .rdp-day_button {
      background-color: ${(p) => p.theme.tabs.selectedAccentSingle};
      color: ${(p) => p.theme.guide.accentText};
      color: contrast-color(${(p) => p.theme.tabs.selectedAccentSingle});
    }
  `;
}

export const DatePickerInputWidget: React.FC<DatePickerInputWidgetProps> = observer((props) => {
  return (
    <S.Container className={props.className}>
      <DayPicker
        timeZone={props.timeZone}
        showOutsideDays={false}
        defaultMonth={props.date}
        selected={props.date}
        mode="single"
        onDayClick={(day) => {
          props.dateChanged(day);
        }}
      />
    </S.Container>
  );
});
