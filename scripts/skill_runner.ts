import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
