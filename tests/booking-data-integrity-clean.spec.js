// @ts-check
const { test, expect } = require('@playwright/test');
const { bookingTable, scheduleTable } = require('../data/mockDataClean');
const {
  findPriceMismatches,
  findDoubleBookings,
} = require('../utils/bookingValidator');

/**
 * Pembanding untuk `booking-data-integrity.spec.js`.
 * Expected: PASSED.
 */
test.describe('Pembanding - dengan Data Bersih (Expected: PASSED)', () => {
  test('CLEAN 1: Tidak boleh ada price mismatch', () => {
    const mismatches = findPriceMismatches(bookingTable, scheduleTable);
    expect(mismatches).toHaveLength(0);
  });

  test('CLEAN 2: Tidak boleh ada double booking', () => {
    const doubleBookings = findDoubleBookings(bookingTable);
    expect(doubleBookings).toHaveLength(0);
  });
});
