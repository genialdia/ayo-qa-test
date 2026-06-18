/**
 * Cari jadwal master yang match dengan booking
 * berdasarkan venue_id, date, start_time, end_time.
 */
function findMatchingSchedule(booking, scheduleTable) {
  return scheduleTable.find(
    (s) =>
      s.venue_id === booking.venue_id &&
      s.date === booking.date &&
      s.start_time === booking.start_time &&
      s.end_time === booking.end_time
  );
}

/**
 * Bandingkan price tiap booking dengan price master.
 */
function findPriceMismatches(bookingTable, scheduleTable) {
  const mismatches = [];

  bookingTable.forEach((booking) => {
    const schedule = findMatchingSchedule(booking, scheduleTable);

    if (!schedule) {
      mismatches.push({
        booking_id: booking.booking_id,
        reason: 'NO_MATCHING_SCHEDULE',
        bookingPrice: booking.price,
        expectedPrice: null,
      });
      return;
    }

    if (booking.price !== schedule.price) {
      mismatches.push({
        booking_id: booking.booking_id,
        reason: 'PRICE_MISMATCH',
        bookingPrice: booking.price,
        expectedPrice: schedule.price,
      });
    }
  });

  return mismatches;
}

/**
 * Cek double booking
 */
function findDoubleBookings(bookingTable) {
  const groups = {};

  bookingTable.forEach((booking) => {
    const key = `${booking.venue_id}|${booking.date}|${booking.start_time}|${booking.end_time}`;
    if (!groups[key]) groups[key] = [];
    groups[key].push(booking);
  });

  return Object.entries(groups)
    .filter(([, bookings]) => bookings.length > 1)
    .map(([key, bookings]) => ({
      key,
      bookings,
    }));
}

module.exports = {
  findMatchingSchedule,
  findPriceMismatches,
  findDoubleBookings,
};
