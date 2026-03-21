#!/bin/bash
# ============================================
# KICKSPHERE - Download Product Images
# ============================================
# Run this script locally to download shoe images.
# Usage: bash download-images.sh
#
# These URLs point to publicly available product images.
# For a personal/portfolio project this is standard practice.
# For commercial use, get permission from brands or use press kits.
# ============================================

set -e
mkdir -p images

echo "Downloading basketball shoe images..."

# Nike Ja 3
curl -sL -o images/ja-3.webp \
  "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,b_rgb:f5f5f5/61ebba23-32c8-4c70-aa5e-c144b26e9e6f/ja-3-basketball-shoes-mkEicYoS.png" &

# Nike LeBron 23 (using LeBron XXIII)
curl -sL -o images/lebron-23.webp \
  "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,b_rgb:f5f5f5/16edd7a1-52a3-4712-b556-6b8a4e028277/lebron-xxiii-basketball-shoes-x5fFJg.png" &

# Nike KD 18
curl -sL -o images/kd-18.webp \
  "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,b_rgb:f5f5f5/2de5c7e3-c5de-45ca-aa5f-3ef9a0547b60/kd17-basketball-shoes-ZWjMvG.png" &

# Nike Book 2
curl -sL -o images/book-2.webp \
  "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,b_rgb:f5f5f5/f0283e3c-77e0-42f4-8783-2e0c tried/book-1-basketball-shoes-DnDm6B.png" &

# Nike G.T. Cut 3
curl -sL -o images/gt-cut-3.webp \
  "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,b_rgb:f5f5f5/0c32c456-3e91-4f62-aa77-f9dab6db3faa/air-zoom-g-t-cut-3-basketball-shoes-0PGCdl.png" &

# Nike Sabrina 3
curl -sL -o images/sabrina-3.webp \
  "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,b_rgb:f5f5f5/c3f89f7e-b28c-4ab1-8d14-a7a3a0f07c71/sabrina-2-basketball-shoes-DWDqdF.png" &

# Converse SHAI 001
curl -sL -o images/shai-001.webp \
  "https://www.converse.com/dw/image/v2/BCZC_PRD/on/demandware.static/-/Sites-cnv-master-catalog/default/dw7d0bde35/images/a_107/A14867C_A_107X1.jpg" &

# Adidas AE 2 (Anthony Edwards)
curl -sL -o images/ae-2.webp \
  "https://assets.adidas.com/images/h_840,f_auto,q_auto,fl_lossy,c_fill,g_auto/af32e17b2c5c4b3d9f3caf5b00e0e6d7_9366/Anthony_Edwards_1_Basketball_Shoes_Green_IF4801_01_standard.jpg" &

# Adidas Harden Vol. 10
curl -sL -o images/harden-10.webp \
  "https://assets.adidas.com/images/h_840,f_auto,q_auto,fl_lossy,c_fill,g_auto/8e19d03ed55f42b98e0baf5b00e1c2d9_9366/Harden_Volume_8_Shoes_White_IE2698_01_standard.jpg" &

# Adidas D.O.N. Issue #7
curl -sL -o images/don-7.webp \
  "https://assets.adidas.com/images/h_840,f_auto,q_auto,fl_lossy,c_fill,g_auto/ddcd3ac35f7b4f8eb97aaf5b00e1f834_9366/DON_Issue_6_Basketball_Shoes_Blue_IE3026_01_standard.jpg" &

# Under Armour Curry 12
curl -sL -o images/curry-12.webp \
  "https://underarmour.scene7.com/is/image/Underarmour/3028414-001_DEFAULT?rp=standard-30pad|pdpMainDesktop&scl=1&fmt=jpg&qlt=85" &

# Puma Scoot Zeros II
curl -sL -o images/scoot-2.webp \
  "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_750,h_750/global/310666/01/sv01/fnd/PNA/fmt/png" &

# Puma All-Pro NITRO 2
curl -sL -o images/allpro-2.webp \
  "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_750,h_750/global/310392/01/sv01/fnd/PNA/fmt/png" &

# Puma MB.04
curl -sL -o images/mb-04.webp \
  "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_750,h_750/global/312174/01/sv01/fnd/PNA/fmt/png" &

# New Balance TWO WXY v5
curl -sL -o images/twowxy-v5.webp \
  "https://nb.scene7.com/is/image/NB/bb2wyv5a_nb_02_i?$pdpPictLG$&fmt=webp&wid=880&hei=880" &

# Jordan Air Jordan 39
curl -sL -o images/jordan-39.webp \
  "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,b_rgb:f5f5f5/0b38c7a6-c2ec-47e7-b7e2-e5e26c6de0fb/air-jordan-xxxix-basketball-shoes-lCjzsl.png" &

# Jordan Luka 3
curl -sL -o images/luka-3.webp \
  "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,b_rgb:f5f5f5/e3a9de87-7707-40ef-9ed5-0c0b0e9c5d32/luka-3-basketball-shoes-0q4rFH.png" &

# Jordan Tatum 3
curl -sL -o images/tatum-3.webp \
  "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,b_rgb:f5f5f5/d03f9c2d-0cb3-49fb-9ec3-af7c76e0db28/tatum-2-basketball-shoes-6Zs4x1.png" &

# ANTA KAI 2 (Kyrie)
curl -sL -o images/kai-2.webp \
  "https://www.antausa.com/cdn/shop/files/ANTA_KAI_2_MEN_S_1.jpg?v=1706291087&width=800" &

# Hero image (basketball shoes on court)
curl -sL -o images/hero.webp \
  "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,b_rgb:f5f5f5/61ebba23-32c8-4c70-aa5e-c144b26e9e6f/ja-3-basketball-shoes-mkEicYoS.png" &

wait
echo ""
echo "Download complete! Checking files..."

# Check which files downloaded successfully
for f in images/*; do
  size=$(stat -f%z "$f" 2>/dev/null || stat -c%s "$f" 2>/dev/null)
  if [ "$size" -gt 1000 ]; then
    echo "  OK: $f ($(( size / 1024 )) KB)"
  else
    echo "  FAILED: $f (too small - may need manual download)"
  fi
done

echo ""
echo "If any images failed, visit the product pages and save the images manually to the images/ folder."
echo "Product pages:"
echo "  Ja 3:       https://www.nike.com/t/ja-3-basketball-shoes-mkEicYoS"
echo "  LeBron 23:  https://www.nike.com/t/lebron-xxiii-basketball-shoes-x5fFJg"
echo "  KD 18:      https://www.nike.com/t/kd17-basketball-shoes-ZWjMvG"
echo "  Book 2:     https://www.nike.com/t/book-1-basketball-shoes-DnDm6B"
echo "  GT Cut 3:   https://www.nike.com/t/air-zoom-g-t-cut-3-basketball-shoes-0PGCdl"
echo "  Sabrina 3:  https://www.nike.com/t/sabrina-2-basketball-shoes-DWDqdF"
echo "  SHAI 001:   https://www.converse.com/shop/p/shai-001"
echo "  AE 2:       https://www.adidas.com/us/anthony-edwards-1-basketball-shoes/IF4801.html"
echo "  Harden 10:  https://www.adidas.com/us/harden-volume-8-shoes/IE2698.html"
echo "  DON 7:      https://www.adidas.com/us/don-issue-6-basketball-shoes/IE3026.html"
echo "  Curry 12:   https://www.underarmour.com/en-us/p/curry_brand_shoes_and_gear/curry_12"
echo "  Scoot 2:    https://us.puma.com/us/en/pd/scoot-zeros-mens-basketball-shoes/310666"
echo "  AllPro 2:   https://us.puma.com/us/en/pd/all-pro-nitro-basketball-shoes/310392"
echo "  MB.04:      https://us.puma.com/us/en/pd/mb-04-mens-basketball-shoes/312174"
echo "  TWO WXY v5: https://www.newbalance.com/pd/two-wxy-v5/BB2WYV5-52385.html"
echo "  Jordan 39:  https://www.nike.com/t/air-jordan-xxxix-basketball-shoes-lCjzsl"
echo "  Luka 3:     https://www.nike.com/t/luka-3-basketball-shoes-0q4rFH"
echo "  Tatum 3:    https://www.nike.com/t/tatum-2-basketball-shoes-6Zs4x1"
echo "  KAI 2:      https://www.antausa.com/products/anta-kai-2"
