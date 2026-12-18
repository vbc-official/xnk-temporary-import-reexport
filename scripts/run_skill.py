#!/usr/bin/env python3
"""Python runner and input validator for xnk-temporary-import-reexport."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "267",
  "slug": "xnk-temporary-import-reexport",
  "title": "Thực hiện thủ tục Tạm nhập - Tái xuất và Tạm xuất - Tái nhập",
  "description": "Hướng dẫn thủ tục hải quan, chính sách miễn/tạm thu thuế, thời hạn lưu giữ và thanh khoản hồ sơ đối với hàng hóa Tạm nhập - Tái xuất (TNTX) và Tạm xuất - Tái nhập (TXTN) phục vụ bảo hành, sửa chữa, triển lãm hoặc kinh doanh.",
  "category": "Xuất Nhập Khẩu, Hải quan & Logistics",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Mục đích TNTX / TXTN",
      "detail": "Kinh doanh TNTX, hay tạm nhập phục vụ dự án/hội chợ, hay tạm xuất để sửa chữa/bảo hành."
    },
    {
      "field": "Thông tin định danh hàng hóa",
      "detail": "Tên hàng, mã HS, số Serial/Model (rất quan trọng để hải quan đối chiếu khi tái xuất/tái nhập lại đúng hàng cũ)."
    },
    {
      "field": "Thời hạn dự kiến lưu lại",
      "detail": "Số ngày dự kiến hàng ở Việt Nam hoặc ở nước ngoài (để xin gia hạn nếu cần)."
    },
    {
      "field": "Hợp đồng/Thỏa thuận bảo hành hoặc thuê mượn",
      "detail": "Căn cứ pháp lý chứng minh hàng không mua bán đứt đoạn."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Phân loại đúng bản chất và mã loại hình TNTX / TXTN",
      "actions": [
        "Chọn đúng mã loại hình theo QĐ 1357/QĐ-TCHQ: G11 (Tạm nhập kinh doanh), G12 (Tạm nhập khác - máy móc, bảo hành), G13 (Tạm nhập miễn thuế), G21/G22/G23 (Tái xuất tương ứng), G51 (Tạm xuất), G61 (Tái nhập).",
        "Kiểm tra mặt hàng có thuộc danh mục cấm/tạm ngừng kinh doanh TNTX hoặc cần mã số kinh doanh TNTX của Bộ Công Thương không."
      ]
    },
    {
      "stepTitle": "Xử lý nghĩa vụ thuế và bảo lãnh khi Tạm nhập / Tạm xuất",
      "actions": [
        "Với hàng tạm nhập tái xuất trong thời hạn nhất định (hội chợ, dự án, bảo hành): Nộp hồ sơ miễn thuế theo Nghị định 134/2016/NĐ-CP hoặc nộp thuế tạm thu/bảo lãnh ngân hàng (đối với kinh doanh TNTX).",
        "Kiểm tra điều kiện nộp thuế bảo lãnh hoặc đặt cọc tiền thuế vào tài khoản tạm thu của cơ quan hải quan nếu thuộc diện phải đảm bảo nghĩa vụ thuế."
      ]
    },
    {
      "stepTitle": "Mở tờ khai Tạm nhập hoặc Tạm xuất và ghi nhận dấu vết định danh",
      "actions": [
        "Khai báo chi tiết số Serial, Model, chụp ảnh sản phẩm hoặc niêm phong hải quan (nếu cần) để làm cơ sở đối chiếu đúng hàng khi tái xuất/tái nhập.",
        "Phối hợp kiểm tra thực tế hàng hóa (nếu phân luồng Đỏ) để cơ quan hải quan xác nhận hiện trạng ban đầu của thiết bị."
      ]
    },
    {
      "stepTitle": "Theo dõi thời hạn và làm thủ tục gia hạn (nếu quá hạn dự kiến)",
      "actions": [
        "Theo dõi sát thời hạn được phép lưu giữ (ví dụ: 60 ngày cho kinh doanh TNTX, gia hạn tối đa 2 lần mỗi lần 30 ngày; hoặc theo thời hạn dự án/hội chợ).",
        "Nộp đơn xin gia hạn TRƯỚC khi hết hạn ít nhất 5-10 ngày."
      ]
    },
    {
      "stepTitle": "Mở tờ khai Tái xuất / Tái nhập và Thanh khoản hoàn thuế",
      "actions": [
        "Khai báo tham chiếu đúng số tờ khai Tạm nhập/Tạm xuất ban đầu.",
        "Lưu ý khi tái nhập hàng sau sửa chữa có mất phí sửa chữa hoặc thay linh kiện mới: phải khai báo và nộp thuế trên phần giá trị linh kiện thay thế/phí sửa chữa (nếu không thuộc bảo hành miễn phí)."
      ]
    }
  ],
  "rules": [
    "Nguyên tắc 'Đúng hàng - Đúng hạn': Hàng tái xuất/tái nhập phải đúng là hàng đã tạm nhập/tạm xuất ban đầu (trừ phần linh kiện thay thế trong sửa chữa).",
    "Nếu quá thời hạn mà không tái xuất hoặc không gia hạn: Hải quan sẽ chuyển sang diện tiêu thụ nội địa, truy thu đủ thuế NK, VAT và phạt vi phạm hành chính.",
    "Hàng kinh doanh TNTX chỉ được lưu giữ tại Việt Nam tối đa 60 ngày kể từ ngày hoàn thành thủ tục tạm nhập (gia hạn tối đa 2 lần, mỗi lần không quá 30 ngày)."
  ],
  "pitfalls": [
    "Quên ghi số Serial/Model trên tờ khai Tạm xuất nên khi Tái nhập về hải quan không chứng minh được là cùng một máy móc, buộc phải đóng thuế như hàng nhập mới.",
    "Để quá hạn 60 ngày (kinh doanh TNTX) hoặc quá hạn dự án mà quên nộp đơn xin gia hạn.",
    "Tái xuất hoặc tái nhập khác cửa khẩu nhưng không kiểm tra quy định về giám sát hải quan hoặc hoàn thuế."
  ],
  "checklist": [
    "Bảng xác định đúng mã loại hình (nhóm G) và chính sách thuế áp dụng.",
    "Bộ hồ sơ khai báo TNTX/TXTN kèm bảng kê chi tiết số Serial/Model.",
    "Lịch theo dõi thời hạn tái xuất/tái nhập và quy trình xin gia hạn.",
    "Checklist thủ tục thanh khoản tờ khai và hoàn thuế (nếu có)."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
