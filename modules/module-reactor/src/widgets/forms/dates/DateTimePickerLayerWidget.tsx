import * as React from 'react';
import { useState } from 'react';
import { DateTime } from 'luxon';
import { computeDateTimeParts } from '@journeyapps/reactor-lib-utils';
import { useDisplayDateOptions } from '../../../hooks/useDisplayDateOptions';
import { MousePosition, SmartPositionWidget } from '../../../layers/combo/SmartPositionWidget';
import { DateTimePickerType, DateTimePickerWidget, DateTimePickerWidgetProps } from './DateTimePickerWidget';
import { FloatingPanelWidget } from '../../floating/FloatingPanelWidget';
import { FloatingPanelButtonWidget } from '../../floating/FloatingPanelButtonWidget';
import { styled } from '../../../stores/themes/reactor-theme-fragment';

export interface DateTimePickerLayerWidgetProps extends DateTimePickerWidgetProps {
  position: MousePosition;
  label: string;
  close: () => any;
}

export const DateTimePickerLayerWidget: React.FC<DateTimePickerLayerWidgetProps> = (props) => {
  const [date, setDate] = useState(props.date);
  const [valid, setValid] = useState(true);
  const [calendarRevision, setCalendarRevision] = useState(0);
  const options = useDisplayDateOptions();
  const { datetime, display, display_date, display_time } = computeDateTimeParts({
    ...options,
    date,
    timeZone: props.timeZone
  });
  let preview = display;
  if (props.type === DateTimePickerType.DATE) preview = display_date;
  if (props.type === DateTimePickerType.TIME) preview = display_time;
  return (
    <SmartPositionWidget position={props.position}>
      <S.FloatingPanel center={false}>
        <S.FloatingLabel>
          {props.label} [{datetime.zoneName}]
        </S.FloatingLabel>
        <DateTimePickerWidget
          key={calendarRevision}
          type={props.type}
          validityChanged={setValid}
          date={datetime}
          dateChanged={setDate}
        />
        <S.Preview aria-label="Selected value">
          {valid && preview}
          {valid && options.zone && ` [${datetime.zoneName}]`}
        </S.Preview>
        <S.FloatingButtons>
          {props.type !== DateTimePickerType.TIME && (
            <S.Today>
              <S.FloatingButton
                btn={{
                  label: 'Today',
                  disabled: !valid,
                  action: () => {
                    const { year, month, day } = DateTime.now().setZone(datetime.zone);
                    setDate(datetime.set({ year, month, day }).toJSDate());
                    setCalendarRevision((revision) => revision + 1);
                  }
                }}
              />
            </S.Today>
          )}
          <S.FloatingButton
            btn={{
              label: 'Cancel',
              action: () => {
                props.close?.();
              }
            }}
          />
          <S.FloatingButton
            btn={{
              label: 'Apply',
              disabled: !valid,
              submitButton: true,
              action: () => {
                props.dateChanged(date);
              }
            }}
          />
        </S.FloatingButtons>
      </S.FloatingPanel>
    </SmartPositionWidget>
  );
};

namespace S {
  export const Preview = styled.output`
    display: block;
    min-height: 1.4em;
    margin: 8px 0 4px;
    color: ${(p) => p.theme.text.secondary};
    font-size: 13px;
  `;

  export const FloatingLabel = styled.div`
    font-size: 16px;
    padding-bottom: 10px;
    color: ${(p) => p.theme.text.primary};
  `;

  export const FloatingPanel = styled(FloatingPanelWidget)`
    padding: 10px;
  `;

  export const FloatingButton = styled(FloatingPanelButtonWidget)`
    margin: 5px;
  `;

  export const FloatingButtons = styled.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
  `;

  export const Today = styled.div`
    margin-right: auto;
  `;
}
