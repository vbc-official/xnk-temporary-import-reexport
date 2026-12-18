# Thực hiện thủ tục Tạm nhập - Tái xuất và Tạm xuất - Tái nhập

> **Nhóm chuyên môn:** Xuất Nhập Khẩu, Hải quan & Logistics | **Kho độc lập:** `vbc-official/xnk-temporary-import-reexport` | **Giấy phép:** MIT

Hướng dẫn thủ tục hải quan, chính sách miễn/tạm thu thuế, thời hạn lưu giữ và thanh khoản hồ sơ đối với hàng hóa Tạm nhập - Tái xuất (TNTX) và Tạm xuất - Tái nhập (TXTN) phục vụ bảo hành, sửa chữa, triển lãm hoặc kinh doanh.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Thực hiện thủ tục Tạm nhập - Tái xuất và Tạm xuất - Tái nhập** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Khi doanh nghiệp tạm nhập máy móc thiết bị phục vụ dự án, hội chợ triển lãm, thử nghiệm rồi tái xuất trả lại nước ngoài.
- Khi doanh nghiệp tạm xuất hàng hóa, thiết bị ra nước ngoài để sửa chữa, bảo hành, kiểm định rồi tái nhập trở lại Việt Nam.
- Khi thực hiện kinh doanh tạm nhập tái xuất (hàng chịu điều kiện giấy phép đặc biệt theo Nghị định 69/2018/NĐ-CP).

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `xnk-temporary-import-reexport` để thực hiện: Thực hiện thủ tục Tạm nhập - Tái xuất và Tạm xuất - Tái nhập."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Thực hiện thủ tục Tạm nhập - Tái xuất và Tạm xuất - Tái nhập."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Thực hiện thủ tục Tạm nhập - Tái xuất và Tạm xuất - Tái nhập."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Luật Thuế xuất khẩu, thuế nhập khẩu 2016 (Điều 16 về miễn thuế hàng TNTX, TXTN trong thời hạn nhất định) và Nghị định 134/2016/NĐ-CP.
- Nghị định 69/2018/NĐ-CP quy định chi tiết Luật Quản lý ngoại thương (quy định kinh doanh TNTX).
- Thông tư 38/2015/TT-BTC và Thông tư 39/2018/TT-BTC (Điều 49, 50, 51, 52, 53, 54 về thủ tục hải quan TNTX/TXTN).

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Mục đích TNTX / TXTN** | Kinh doanh TNTX, hay tạm nhập phục vụ dự án/hội chợ, hay tạm xuất để sửa chữa/bảo hành. |
| **Thông tin định danh hàng hóa** | Tên hàng, mã HS, số Serial/Model (rất quan trọng để hải quan đối chiếu khi tái xuất/tái nhập lại đúng hàng cũ). |
| **Thời hạn dự kiến lưu lại** | Số ngày dự kiến hàng ở Việt Nam hoặc ở nước ngoài (để xin gia hạn nếu cần). |
| **Hợp đồng/Thỏa thuận bảo hành hoặc thuê mượn** | Căn cứ pháp lý chứng minh hàng không mua bán đứt đoạn. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Mục đích TNTX / TXTN": "<Kinh doanh TNTX, hay tạm nhập phục vụ dự án/hội >",
  "Thông tin định danh hàng hóa": "<Tên hàng, mã HS, số Serial/Model (rất quan trọng>",
  "Thời hạn dự kiến lưu lại": "<Số ngày dự kiến hàng ở Việt Nam hoặc ở nước ngoà>",
  "Hợp đồng/Thỏa thuận bảo hành hoặc thuê mượn": "<Căn cứ pháp lý chứng minh hàng không mua bán đứt>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Phân loại đúng bản chất và mã loại hình TNTX / TXTN
  - Chọn đúng mã loại hình theo QĐ 1357/QĐ-TCHQ: G11 (Tạm nhập kinh doanh), G12 (Tạm nhập khác - máy móc, bảo hành), G13 (Tạm nhập miễn thuế), G21/G22/G23 (Tái xuất tương ứng), G51 (Tạm xuất), G61 (Tái nhập).
  - Kiểm tra mặt hàng có thuộc danh mục cấm/tạm ngừng kinh doanh TNTX hoặc cần mã số kinh doanh TNTX của Bộ Công Thương không.

### Bước 2: Xử lý nghĩa vụ thuế và bảo lãnh khi Tạm nhập / Tạm xuất
  - Với hàng tạm nhập tái xuất trong thời hạn nhất định (hội chợ, dự án, bảo hành): Nộp hồ sơ miễn thuế theo Nghị định 134/2016/NĐ-CP hoặc nộp thuế tạm thu/bảo lãnh ngân hàng (đối với kinh doanh TNTX).
  - Kiểm tra điều kiện nộp thuế bảo lãnh hoặc đặt cọc tiền thuế vào tài khoản tạm thu của cơ quan hải quan nếu thuộc diện phải đảm bảo nghĩa vụ thuế.

### Bước 3: Mở tờ khai Tạm nhập hoặc Tạm xuất và ghi nhận dấu vết định danh
  - Khai báo chi tiết số Serial, Model, chụp ảnh sản phẩm hoặc niêm phong hải quan (nếu cần) để làm cơ sở đối chiếu đúng hàng khi tái xuất/tái nhập.
  - Phối hợp kiểm tra thực tế hàng hóa (nếu phân luồng Đỏ) để cơ quan hải quan xác nhận hiện trạng ban đầu của thiết bị.

### Bước 4: Theo dõi thời hạn và làm thủ tục gia hạn (nếu quá hạn dự kiến)
  - Theo dõi sát thời hạn được phép lưu giữ (ví dụ: 60 ngày cho kinh doanh TNTX, gia hạn tối đa 2 lần mỗi lần 30 ngày; hoặc theo thời hạn dự án/hội chợ).
  - Nộp đơn xin gia hạn TRƯỚC khi hết hạn ít nhất 5-10 ngày.

### Bước 5: Mở tờ khai Tái xuất / Tái nhập và Thanh khoản hoàn thuế
  - Khai báo tham chiếu đúng số tờ khai Tạm nhập/Tạm xuất ban đầu.
  - Lưu ý khi tái nhập hàng sau sửa chữa có mất phí sửa chữa hoặc thay linh kiện mới: phải khai báo và nộp thuế trên phần giá trị linh kiện thay thế/phí sửa chữa (nếu không thuộc bảo hành miễn phí).

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Nguyên tắc 'Đúng hàng - Đúng hạn': Hàng tái xuất/tái nhập phải đúng là hàng đã tạm nhập/tạm xuất ban đầu (trừ phần linh kiện thay thế trong sửa chữa).
- Nếu quá thời hạn mà không tái xuất hoặc không gia hạn: Hải quan sẽ chuyển sang diện tiêu thụ nội địa, truy thu đủ thuế NK, VAT và phạt vi phạm hành chính.
- Hàng kinh doanh TNTX chỉ được lưu giữ tại Việt Nam tối đa 60 ngày kể từ ngày hoàn thành thủ tục tạm nhập (gia hạn tối đa 2 lần, mỗi lần không quá 30 ngày).

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Quên ghi số Serial/Model trên tờ khai Tạm xuất nên khi Tái nhập về hải quan không chứng minh được là cùng một máy móc, buộc phải đóng thuế như hàng nhập mới.
- [!] Để quá hạn 60 ngày (kinh doanh TNTX) hoặc quá hạn dự án mà quên nộp đơn xin gia hạn.
- [!] Tái xuất hoặc tái nhập khác cửa khẩu nhưng không kiểm tra quy định về giám sát hải quan hoặc hoàn thuế.

### Checklist đầu ra bắt buộc
- [ ] Bảng xác định đúng mã loại hình (nhóm G) và chính sách thuế áp dụng.
- [ ] Bộ hồ sơ khai báo TNTX/TXTN kèm bảng kê chi tiết số Serial/Model.
- [ ] Lịch theo dõi thời hạn tái xuất/tái nhập và quy trình xin gia hạn.
- [ ] Checklist thủ tục thanh khoản tờ khai và hoàn thuế (nếu có).

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/xnk-temporary-import-reexport.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\xnk-temporary-import-reexport` (Windows) hoặc `~/.gemini/config/plugins/xnk-temporary-import-reexport` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/xnk-temporary-import-reexport/` vào `.agents/skills/xnk-temporary-import-reexport` hoặc `.claude/skills/xnk-temporary-import-reexport`.

### Cấu trúc tệp trong Repository
```text
xnk-temporary-import-reexport/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/xnk-temporary-import-reexport/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
├── templates/mau-van-ban-a4-nd30.html  # Mẫu in A4 chuẩn NĐ 30/2020/NĐ-CP
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
