import * as React from 'react';
import { DateTime } from 'luxon';
import { useKeyboardContext } from '../../../hooks/useKeyboardContext';
import { getReactorControlBorderRadius, size, Size, useReactorSize } from '../../../hooks/useReactorSize';
import { CommonKeys } from '../../../stores/KeyboardStore';
import { styled } from '../../../stores/themes/reactor-theme-fragment';

enum TimeSegment {
  HOUR = 'hour',
  MINUTE = 'minute'
}

type TimeParts = Record<TimeSegment, string>;

export interface TimeInputWidgetProps {
  value: DateTime;
  onChange: (value: DateTime) => void;
  validityChanged?: (valid: boolean) => void;
}

export const TimeInputWidget: React.FC<TimeInputWidgetProps> = ({ value, onChange, validityChanged }) => {
  const controlSize = useReactorSize(undefined, Size.LARGE);
  const [draft, setDraft] = React.useState<TimeParts | null>(null);
  const [focused, setFocused] = React.useState<TimeSegment | null>(null);
  const parts = draft ?? { hour: value.toFormat('HH'), minute: value.toFormat('mm') };

  function resolve(next: TimeParts) {
    const time = DateTime.fromFormat(`${next.hour}:${next.minute}`, 'H:m', { zone: 'UTC' });
    if (!time.isValid) return null;
    const result = value.set({ hour: time.hour, minute: time.minute });
    // Reject 24:00 and local times skipped by a daylight-saving transition.
    if (result.hour !== Number(next.hour) || result.minute !== Number(next.minute)) return null;
    return result;
  }

  const valid = !!resolve(parts);
  React.useEffect(() => {
    validityChanged?.(valid);
  }, [valid, validityChanged]);

  function edit(next: TimeParts) {
    setDraft(next);
    const result = resolve(next);
    if (result) onChange(result);
  }

  function step(delta: number) {
    if (!focused) return;
    const count = focused === TimeSegment.HOUR ? 24 : 60;
    const current = Number(parts[focused]);
    const next = ((Number.isFinite(current) ? current : value[focused]) + delta + count) % count;
    edit({ ...parts, [focused]: String(next).padStart(2, '0') });
  }

  useKeyboardContext({
    enabled: focused !== null,
    handlers: {
      [CommonKeys.UP]: () => step(1),
      [CommonKeys.DOWN]: () => step(-1)
    }
  });

  function segment(unit: TimeSegment) {
    return (
      <input
        aria-label={unit === TimeSegment.HOUR ? 'Hour' : 'Minute'}
        aria-invalid={!valid}
        inputMode="numeric"
        maxLength={2}
        value={parts[unit]}
        onFocus={(event) => {
          setFocused(unit);
          event.currentTarget.select();
        }}
        onBlur={() => {
          setFocused(null);
          if (valid) setDraft(null);
        }}
        onChange={(event) => edit({ ...parts, [unit]: event.target.value })}
        onPaste={(event) => {
          // Accept a complete 24-hour time, e.g. "9:05" or "23:45".
          const match = /^(\d{1,2}):(\d{2})$/.exec(event.clipboardData.getData('text').trim());
          if (!match) return;
          event.preventDefault();
          edit({ hour: match[1], minute: match[2] });
        }}
      />
    );
  }

  return (
    <S.Container>
      <S.Row role="group" aria-label="Time (24-hour)">
        <span>Time (24h)</span>
        <S.Segments $size={controlSize}>
          {segment(TimeSegment.HOUR)}
          <span aria-hidden="true">:</span>
          {segment(TimeSegment.MINUTE)}
        </S.Segments>
      </S.Row>
      {!valid && !focused && <S.Error>Enter a valid time (HH:mm)</S.Error>}
    </S.Container>
  );
};

namespace S {
  export const Container = styled.div`
    color: ${(p) => p.theme.text.primary};
    font-size: 13px;
  `;

  export const Row = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
  `;

  export const Segments = styled.div<{ $size: Size }>`
    display: inline-flex;
    align-items: center;
    background: ${(p) => p.theme.forms.inputBackground};
    color: ${(p) => p.theme.forms.inputForeground};
    border: 1px solid ${(p) => p.theme.forms.inputBorder};
    border-radius: ${(p) => getReactorControlBorderRadius(p.$size)}px;
    font-size: ${(p) => size(p, [13, 15, 17])}px;
    padding: 0 ${(p) => size(p, [6, 8, 10])}px;
    input {
      width: 3ch;
      padding: ${(p) => size(p, [5, 7, 9])}px 2px;
      text-align: center;
      color: inherit;
      background: transparent;
      border: 0;
      font: inherit;
      line-height: ${(p) => size(p, [18, 21, 24])}px;
      font-variant-numeric: tabular-nums;
    }
  `;

  export const Error = styled.div`
    margin-top: 4px;
    color: ${(p) => p.theme.status.failed};
  `;
}
