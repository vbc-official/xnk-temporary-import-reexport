#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="267"
SKILL_SLUG="xnk-temporary-import-reexport"
REPO_URL="https://github.com/vbc-official/xnk-temporary-import-reexport.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Mục đích TNTX / TXTN" "Kinh doanh TNTX, hay tạm nhập phục vụ dự án/hội chợ, hay tạm xuất để sửa chữa/bảo hành."
  printf '  - %s: %s\n' "Thông tin định danh hàng hóa" "Tên hàng, mã HS, số Serial/Model (rất quan trọng để hải quan đối chiếu khi tái xuất/tái nhập lại đúng hàng cũ)."
  printf '  - %s: %s\n' "Thời hạn dự kiến lưu lại" "Số ngày dự kiến hàng ở Việt Nam hoặc ở nước ngoài (để xin gia hạn nếu cần)."
  printf '  - %s: %s\n' "Hợp đồng/Thỏa thuận bảo hành hoặc thuê mượn" "Căn cứ pháp lý chứng minh hàng không mua bán đứt đoạn."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Bảng xác định đúng mã loại hình (nhóm G) và chính sách thuế áp dụng."
  printf '%s\n' "2. [ ] Bộ hồ sơ khai báo TNTX/TXTN kèm bảng kê chi tiết số Serial/Model."
  printf '%s\n' "3. [ ] Lịch theo dõi thời hạn tái xuất/tái nhập và quy trình xin gia hạn."
  printf '%s\n' "4. [ ] Checklist thủ tục thanh khoản tờ khai và hoàn thuế (nếu có)."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
