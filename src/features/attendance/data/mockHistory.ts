import {formatDate} from '../hooks/useNow';
import {AttendanceRecord} from '../types';

/** Giờ vào/ra mẫu, xoay vòng cho từng ngày. */
const SAMPLE_TIMES: Array<[string, string]> = [
  ['08:02', '17:31'],
  ['07:58', '17:45'],
  ['08:10', '17:30'],
  ['08:00', '17:35'],
  ['08:05', '17:28'],
  ['07:55', '17:40'],
];

/**
 * Dữ liệu mẫu, chỉ dùng khi config.useMock = true.
 * Ngày lấy theo hôm nay: các ngày làm việc (T2–T6) liền trước hôm nay, mới nhất trước.
 */
export function buildMockHistory(today: Date = new Date()): AttendanceRecord[] {
  const records: AttendanceRecord[] = [];
  const day = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  while (records.length < SAMPLE_TIMES.length) {
    day.setDate(day.getDate() - 1);
    const weekday = day.getDay(); // 0 = Chủ nhật, 6 = Thứ bảy
    if (weekday === 0 || weekday === 6) {
      continue;
    }
    const [checkIn, checkOut] = SAMPLE_TIMES[records.length];
    records.push({
      id: String(records.length + 1),
      date: formatDate(day),
      checkIn,
      checkOut,
    });
  }
  return records;
}
