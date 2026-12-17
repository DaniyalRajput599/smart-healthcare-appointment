import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SlotPicker } from '../components/common/SlotPicker';
import { TimeSlot } from '../mocks/mockData';

const mockSlots: TimeSlot[] = [
  { id: '1', time: '09:00 AM', period: 'morning', available: true },
  { id: '2', time: '09:30 AM', period: 'morning', available: false },
  { id: '3', time: '02:00 PM', period: 'afternoon', available: true },
];

describe('SlotPicker Component', () => {
  it('renders available and booked slot items', () => {
    render(
      <SlotPicker
        slots={mockSlots}
        selectedSlot={null}
        onSelectSlot={() => {}}
      />
    );

    expect(screen.getByText('09:00 AM')).toBeDefined();
    expect(screen.getByText('09:30 AM')).toBeDefined();
    expect(screen.getByText('02:00 PM')).toBeDefined();
    expect(screen.getByText('Booked')).toBeDefined();
  });

  it('triggers onSelectSlot when clicking an available slot', () => {
    const handleSelect = vi.fn();
    render(
      <SlotPicker
        slots={mockSlots}
        selectedSlot={null}
        onSelectSlot={handleSelect}
      />
    );

    const slotBtn = screen.getByText('09:00 AM').closest('button');
    if (slotBtn) fireEvent.click(slotBtn);

    expect(handleSelect).toHaveBeenCalledWith('09:00 AM');
  });

  it('does not trigger onSelectSlot when clicking a disabled/booked slot', () => {
    const handleSelect = vi.fn();
    render(
      <SlotPicker
        slots={mockSlots}
        selectedSlot={null}
        onSelectSlot={handleSelect}
      />
    );

    const bookedBtn = screen.getByText('09:30 AM').closest('button');
    if (bookedBtn) fireEvent.click(bookedBtn);

    expect(handleSelect).not.toHaveBeenCalled();
  });
});
