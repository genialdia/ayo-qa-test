// @ts-check
const { test, expect } = require('@playwright/test');
const { bookingTable, scheduleTable } = require('../data/mockData');
const {
  findPriceMismatches,
  findDoubleBookings,
} = require('../utils/bookingValidator');

/**
 * STUDI KASUS 1
 * Normal Case, expect ada fail jika tidak sesuai
 */

test.describe('Studi Kasus 1 - Price Consistency & No Double Booking', () => {
  test('TEST 1: Setiap booking harus memiliki price yang sama dengan price master schedule-nya', () => {
    const mismatches = findPriceMismatches(bookingTable, scheduleTable);

    if (mismatches.length > 0) {
      console.log(
        '[FAILED] Ditemukan booking dengan price tidak sesuai master schedule:',
        JSON.stringify(mismatches, null, 2)
      );
    }

    expect(
      mismatches,
      `Ditemukan ${mismatches.length} booking dengan price tidak sesuai master schedule: ` +
        mismatches.map((m) => `${m.booking_id} (booking=${m.bookingPrice}, expected=${m.expectedPrice})`).join(', ')
    ).toHaveLength(0);
  });

  test('TEST 2: Tidak boleh ada double booking pada kombinasi venue_id + date + start_time + end_time yang sama', () => {
    const doubleBookings = findDoubleBookings(bookingTable);

    if (doubleBookings.length > 0) {
      console.log(
        '[FAILED] Ditemukan slot dengan lebih dari 1 booking (double booking):',
        JSON.stringify(doubleBookings, null, 2)
      );
    }

    expect(
      doubleBookings,
      `Ditemukan ${doubleBookings.length} slot dengan double booking: ` +
        doubleBookings
          .map((d) => `[${d.key}] -> ${d.bookings.map((b) => b.booking_id).join(' vs ')}`)
          .join(' | ')
    ).toHaveLength(0);
  });

  test('TEST 3: Setiap booking harus punya jadwal master yang valid', () => {
    const mismatches = findPriceMismatches(bookingTable, scheduleTable);
    const orphanBookings = mismatches.filter((m) => m.reason === 'NO_MATCHING_SCHEDULE');

    expect(
      orphanBookings,
      `Ditemukan ${orphanBookings.length} booking tanpa jadwal master yang cocok: ` +
        orphanBookings.map((o) => o.booking_id).join(', ')
    ).toHaveLength(0);
  });

  test('TEST 4: Seluruh booking harus lolos validasi price & double booking secara bersamaan', () => {
    const mismatches = findPriceMismatches(bookingTable, scheduleTable);
    const doubleBookings = findDoubleBookings(bookingTable);

    const totalViolation = mismatches.length + doubleBookings.length;

    const report = {
      status: totalViolation === 0 ? 'PASSED' : 'FAILED',
      totalBookingChecked: bookingTable.length,
      totalPriceViolation: mismatches.length,
      totalDoubleBookingViolation: doubleBookings.length,
      detailPriceViolation: mismatches,
      detailDoubleBookingViolation: doubleBookings,
    };

    console.log('=== DATA INTEGRITY REPORT ===');
    console.log(JSON.stringify(report, null, 2));

    expect(totalViolation, JSON.stringify(report, null, 2)).toBe(0);
  });
});
