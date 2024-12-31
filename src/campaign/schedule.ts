// Lịch chiến dịch: chiến dịch nào đang chạy tại một thời điểm.
import { Campaign, isValid } from "./campaign";

export function activeAt(campaigns: Campaign[], now: Date): Campaign[] {
  const t = now.getTime();
  return campaigns.filter((c) => isValid(c) && Date.parse(c.startsAt) <= t && t < Date.parse(c.endsAt));
}


// == ghi chú thay đổi ==
// - Ghi chú định dạng thời gian chiến dịch
// - Kiểm tra phần trăm giảm hợp lệ
// - Kiểm tra phần trăm giảm hợp lệ
// - Thêm test cho chiến dịch chồng nhau
// - Chọn chiến dịch giảm nhiều nhất theo kênh
// - Chọn chiến dịch giảm nhiều nhất theo kênh
// - Kiểm tra phần trăm giảm hợp lệ
