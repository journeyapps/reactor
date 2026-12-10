import * as React from 'react';
import styled from '@emotion/styled';
import { TimeInputWidget } from './TimeInputWidget';
import { DateTime } from 'luxon';
import { DatePickerInputWidget } from './DatePickerInputWidget';

export enum DateTimePickerType {
  DATE = 'date',
  TIME = 'time',
  DATETIME = 'datetime'
}

export interface DateTimePickerWidgetProps<T extends Date | DateTime = Date> {
  date: T;
  dateChanged: (date: Date) => any;
  validityChanged?: (valid: boolean) => any;
  className?: any;
  type?: DateTimePickerType;
  timeZone?: string;
}

export const DateTimePickerWidget: React.FC<DateTimePickerWidgetProps<Date | DateTime>> = (props) => {
  let dt = DateTime.isDateTime(props.date) ? props.date : DateTime.fromJSDate(props.date);
  if (props.timeZone) dt = dt.setZone(props.timeZone);
  const type = props.type || DateTimePickerType.DATETIME;
  return (
    <S.Container className={props.className}>
      {type !== DateTimePickerType.DATE && (
        <TimeInputWidget
          value={dt}
          onChange={(value) => props.dateChanged(value.toJSDate())}
          validityChanged={props.validityChanged}
        />
      )}
      {type !== DateTimePickerType.TIME && (
        <DatePickerInputWidget
          date={dt.toJSDate()}
          timeZone={dt.zoneName}
          dateChanged={(value) => {
            const { year, month, day } = DateTime.fromJSDate(value, { zone: dt.zone });
            props.dateChanged(dt.set({ year, month, day }).toJSDate());
          }}
        />
      )}
    </S.Container>
  );
};

namespace S {
  export const Container = styled.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
  `;
}
