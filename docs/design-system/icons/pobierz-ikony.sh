#!/usr/bin/env bash
# Pobiera ikony Material Symbols Outlined (24 px) z listy docs/design-system/icons/ikony-material-symbols.md
# do folderu ikony-material/ (outline) i ikony-material/fill/ (wersja wypełniona).
set -euo pipefail
OUT="${1:-ikony-material}"
mkdir -p "$OUT/fill"
BASE="https://raw.githubusercontent.com/google/material-design-icons/master/symbols/web"
ICONS=(
  # A. używane
  chevron_right chevron_left keyboard_arrow_down keyboard_arrow_up check check_circle
  calendar_month schedule location_on school paid monetization_on business_center
  design_services computer alt_route deployed_code diamond_shine account_circle radio_button_checked
  # B. zamiany
  history verified receipt_long assignment palette menu_book web view_in_ar storefront person
  # C. brakujące
  download call mail videocam payments workspace_premium star star_half menu close groups
  work account_balance savings handshake percent edit_document photo_camera forum contract
  event credit_card mark_email_read
)
if [[ "${2:-}" == "--brakujace" ]]; then
  # tylko ikony, których nie ma jeszcze w pliku Figma
  ICONS=(
    history verified receipt_long assignment workspace_premium
    download videocam payments star_half groups work account_balance savings handshake
    percent edit_document photo_camera forum contract event credit_card mark_email_read
  )
fi
for n in "${ICONS[@]}"; do
  curl -fsSL "$BASE/$n/materialsymbolsoutlined/${n}_24px.svg" -o "$OUT/${n}.svg"
  curl -fsSL "$BASE/$n/materialsymbolsoutlined/${n}_fill1_24px.svg" -o "$OUT/fill/${n}.svg" || true
done
echo "Pobrano ${#ICONS[@]} ikon do $OUT/"
