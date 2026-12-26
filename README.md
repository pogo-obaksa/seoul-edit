# SEOUL EDIT — K-뷰티·K-패션 룩북 MVP 시안

`unsegol.com`에 얹을 영어권(북미·글로벌) 타겟 **K-뷰티 · K-패션 룩북 & 가성비 듀프** 사이트의 로컬 시안입니다.
`fitcheckmag.com`의 "아이템 분해 + 원본 vs 듀프 가격 비교" 공식을 영어 매거진 톤으로 옮겼습니다.

- 사이트 전체가 정적 파일입니다. 빌드 도구·서버 코드·외부 라이브러리 없음.
- 외부로 배포하지 않았습니다(GitHub 푸시·도메인 연결 없음). 검토용 로컬 빌드입니다.
- **2026-12-26 36차 개편 (대량 20룩 확장 249 → 269 · v=20261226a)**: K-뷰티·크리에이터 12편 + K-패션 8편. 크리에이터 픽 1편 — **이별미 Byeolmii(@2byeolmii) Joy to the world, Santa is here(`AjOS_GkOo_M`, 12-13 업로드, 8아이템 — Hebestem Cream Wrapping Mask, MISSHA Glow Skin Balm, VDL Rose PDRN Prep Base, ABOUT TONE Skin Layer Fit Foundation, glow not dry concealer, Urban Decay Eyeshadow Primer Potion, CORINGCO Toktok Hara lashes, Piccasso PROEIGHT Stay On Gel Eyeliner)**. 브랜드 11편 — TOCOBO(Cotton Airy Sun Stick·Cica Calming Aqua Toner·Cica Calming Serum·Vita Glazed Lip Mask)·KAHI(Wrinkle Bounce Multi Balm Duo·Multi Balm Max·Caviar PDRN EGF Ampoule·Airy Fit Sun Stick S)·SKINFOOD(Carrot Toner Pads·Royal Honey Propolis Essence·Barrier Cream·Rice Brightening Toner)·BENTON(Aloe Skin Toner·Snail Bee Essence·Fermentation Eye Cream·Deep Green Tea Serum)·BIOHEAL BOH(Probioderm Toner·Ampoule·Cream·Panthecell Cica Cream)·Holika Holika(Good Cera Toner·Mist·Cream·Pure Essence Mask Sheet Rice)·The Saem(Jeju Aloe Gel·Iceland Hydrating Toner·Saemmul Perfect Pore Pink Pact·Candy Syrup Gloss)·BBIA(Last Blush·Over Glaze Lip Gloss·Nudy Lip Pencil·Downy Cheek)·K-SECRET SEOUL1988(Snail Mucin 97% Essence·Retinal Serum·Retinal Eye Cream·Retinal Refining Pads)·Dr.Ceuracle(Vegan Kombucha Tea Essence·Gel Cream·Vegan BHA & Matcha Ampoule·Hyal Reyouth Moist Sun)·Arencia(Rice Mochi Cleanser Fresh Green·Black Tea·Vitamin C Booster Shot·Rice Mucin Overnight Glow Mask Serum). 패션 8편(readytofashion.com 12/18~12/24 착장) — aespa Winter 크리스마스 이브 Miu Miu(Flannel Shirt·Pleated Flannel Skirt·Miu Miu x New Balance 530 SL Mule), IVE Wonyoung Berry's Live(ROLAROLA CEST ROLA Fleece Half Zip Up), aespa Karina(AS YOU ARE High-Neck Biker Leather Jacket·MIDNIGHT MOVE wool short pants), IU SBS 틈만 나면,(OVERDUE FLAIR Raccoon Semi-Crop Cardigan), Song Ji-hyo Running Man 832회(RAIVE Maxi Fur Coat), TWICE Mina 크리스마스 화보(ANDNEEDS Snow knit kerchief·SWEETCHILLING Reindeer Jacquard set·ROCKFISH WEATHERWEAR Curly Braided Long Boots), IVE Leeseo 2026 SBS 가요대전 30th(JADED LONDON Sequin Bootcut Cooper Jeans), KARA Heo Young-ji 인천공항(SATUR Wool Blend Earflap Beanie). 아이템 76개(original/dupe 실측가·`matchScore`·`compareNote`·`checkedAt`, 신규 듀프 전원 아마존 US `/dp/{ASIN}?tag=kim09f4-20` 직링크·실존 브랜드명·용량 단가 역전 0 — 1건은 smaller size 명시), 이미지 20장 4:5 895×1120(Amazon 1000~1500px 제품컷 12장 + READY TO FASHION 스틸 8장), `BRAND_STORES` 9곳 추가(ROLAROLA·AS YOU ARE·MIDNIGHT MOVE·RAIVE·ANDNEEDS·SWEETCHILLING·ROCKFISH WEATHERWEAR·JADED LONDON·SATUR), `build_seo.py` 재빌드로 `/looks/*.html` 269개·`/products/*.html` 1,894개·`/brands/` 507·`/celebs/` 82·`/shows/` 42·`sitemap.xml` **2,449 URL**·canonical OK, 품질 감사 **심각 0 · 품질 플래그 0**.
- **2026-12-25 아마존 /dp/ 직링크 전환 (듀프 31아이템 · 30 ASIN · v=20261225g)**: 12-25 두 차례 정비로 바뀐 듀프 아이템(1차 25 + 2차 8, `dalba` #2·#3 2건 중복 제외 = **31아이템 · 24룩**)의 링크를 아마존 검색(`/s?k=...`)에서 **제품 페이지 직링크 `https://www.amazon.com/dp/{ASIN}?tag=kim09f4-20`**으로 바꿨다(30 ASIN, TOCOBO Cotton Airy는 2개 룩 공용). `app.js`·`build_seo.py`는 이미 `dupe.url`을 우선하고 없을 때만 검색 링크로 폴백하도록 돼 있었고, 혹시 빠진 `COMPARISONS` 행 링크도 `url` 우선으로 맞췄다. 전환 후 `looks/*.html`의 `/dp/` 링크 4 → **99개**(24룩), `products/*.html`은 2 → **64개**(32제품). 빌드 산출물 재생성·전 페이지 `?v=20261225g` 통일(첫 배포 f는 Cloudflare 엣지가 배포 전 요청을 옛 app.js로 캐시해 g로 올림).
- **2026-12-25 용량단가 정비 (Save 0% 1건 · 용량단가 역전 1.5x+ 7건 교체 · 가벼운 역전 13건 투명 표기 · v=20261225e)**: 총액은 쌉니다만 용량당 단가($/ml·g)가 정품보다 비싼 듀프 8건을 다른 브랜드의 아마존 US 실존 제품으로 교체했다 — COSRX Snail 92 → Cetaphil Moisturizing Cream 16 oz $14.44 ($0.03/ml vs $0.18/ml, Save 20%) · COSRX 6 Peptide $22 → Jumiso Snail Mucin 95% + 5 Peptide Essence 140 ml $18.20 ($0.13/ml vs $0.15/ml, 17%) · Sungboon Editor Green Tomato Clay Mask $14.39 → Queen Helene Mint Julep Masque 8 oz $8.39 ($0.04/ml vs $0.12/ml, 42%) · d'Alba Double Serum & Cream $29 → Good Molecules Super Peptide Serum 1 fl oz $12.00 ($0.41/ml vs $0.41/g, 59%) · d'Alba Vita Toning Capsule Serum $25.99 → Advanced Clinicals Brightening Vitamin C Serum 1.75 fl oz $9.46 ($0.18/ml vs $0.26/ml, 64%) · Luxe Cosmetics Under Eye Balm Stick $21.99 → The Ordinary Caffeine Solution 5% + EGCG 1 fl oz $9.20 ($0.31/ml vs $0.53/ml, 58%) · Medicube Age-R Booster Gel Serum $14.60 → Holika Holika Aloe 99% Soothing Gel 8.45 fl oz $8.99 ($0.04/ml vs $0.15/ml, 38%) · Etude Ginger Sugar Overnight Lip Mask $13.99 → Vaseline Original Petroleum Healing Jelly 13 oz $5.97 ($0.02/g vs $0.61/g, 57%). `compareNote`·`note`에 절약액·용량·$/ml을 함께 적고, 8개 룩 blurb 합계를 새 금액으로 갱신. 가벼운 용량단가 역전 13건은 듀프를 유지하되 `compareNote`·`note`에 smaller size와 `$/ml` 비교(예: $0.60/ml vs $0.44/ml)를 명시했다. `ASSET_V`·정적 HTML `?v=` `20261225c` → `20261225e` (Cloudflare가 배포 완료 전 `?v=20261225d` 요청을 옛 app.js 본문으로 선캐시해 한 번 더 올림), `build_seo.py` 재빌드로 `/products/` 1,754 → 1,756(옛 듀프 6개 정리 · 신규 8개) · `/brands/` 453 → 456(Jumiso·Queen Helene·Advanced Clinicals) · `sitemap.xml` **2,277 → 2,278 URL**, 빌드 `price audit: OK`, canonical OK, 데이터 품질 감사 **심각 0 · 품질 플래그 0**.
- **2026-12-25 듀프 정비 (가격 역전 7건 · 같은 브랜드 19건 · 듀프 Exact match 4건 → 다른 브랜드 실존 듀프 25아이템 교체 · 19룩 · v=20261225c)**: 249룩 1,136아이템 전수 감사에서 나온 가격 역전 7건(모두 `alternative:true`)과 품질 플래그 23건(같은 브랜드 비교 19건 · 듀프 Exact match 4건, Abib Quick Sunstick·COLORGRAM Aegyo-sal Maker 2건은 두 목록에 겹침)을 한 번에 정리했다. **19룩 25아이템**의 듀프를 정품과 다른 브랜드이면서 실제로 더 싼 아마존 US 실존 제품으로 교체하고 `alternative` 플래그를 제거, `matchScore`(80%+ Similar / 80% 미만 Inspired)·`compareNote`("Same: … · Diff: …")·`note`·`checkedAt`을 새 제품 기준으로 다시 썼다 — Abib Quick Sunstick → TOCOBO Cotton Airy Sun Stick $11.99 · Anua Cleansing Oil → KOSE Softymo Speedy 200 ml refill $9.99 · BOJ Rice-honey mask → NACIFIC Rice Pepta Collagen Gelato Pack $9.99 · COLORGRAM Aegyo-sal Maker → wet n wild Color Icon Multi-Stick Snowy Skies $1.94 · rom&nd Contour → e.l.f. Contour Palette $9.00 · Peripera Brow Mascara → Milani Brow Tint Stay Put Brow Mousse $3.75 · SKIN1004 Tone-up Sunscreen → ROUND LAB Birch Juice Mild-up UV LOCK $9.99 · Medicube PDRN jelly serum/exosome shot/toner pad → COSRX 5 PDRN Collagen Serum $17.50 · VT CICA Reedle Shot 50 $17.99 · celimax Pore+Dark Spot Brightening Pad $15.11 · Anua Brightening collagen mask → celimax Pore+Dark Spot Cream Mask $18.50 · BOJ Revive Eye Serum → Haruharu Wonder Black Rice Bakuchiol Eye Cream $10.39 · d'Alba spray/double/vita → Medicube Jelly Mist Serum $14.90 · The Ordinary Multi-Peptide + HA $19.90 · Medicube Deep Vitamin C Capsule Serum $19.80 · DREAM PAIRS Mary Janes → OKJ Mary Jane Flats $20.95 · DREAM PAIRS heeled boots → Amazon Essentials Low Heel Ankle Boots $30.80 · New Balance 574 → adidas Run 70s 2.0 $62.24 · Nike Air Monarch → New Balance 608 V5 $59.99 · Medicube Collagen Jelly Cream → SUNGBOON EDITOR Deep Collagen 7GF Night Cream $13.00 · COSRX Snail 96 → BENTON Snail Bee High Content Essence $15.30 · BOJ Green Tea calming serum → Pyunkang Yul Calming Moisture Serum $13.99 · COSRX Blue Copper Peptide → Good Molecules Copper Peptide Serum $11.99 · Abib Airy Sunstick → TOCOBO Cotton Airy $11.99 · Biodance (dupe Exact) → SUNGBOON EDITOR Deep Collagen Overnight Mask $19.00. 룩 19개 blurb의 듀프 합계 문구도 새 합계로 갱신. `ASSET_V`·정적 HTML `?v=` `20261225a` → `20261225c`, `build_seo.py` 재빌드로 `/products/` 1,743 → 1,754(옛 듀프 10개 정리 · 신규 22개) · `/brands/` 450 → 453(KOSE COSMEPORT·NACIFIC·OKJ) · `sitemap.xml` **2,264 → 2,277 URL**, 빌드 `price audit: OK`, canonical OK, 품질 감사 **심각 0 · 품질 플래그 0**.
- **2026-12-25 35차 개편 (대량 20룩 확장 229 → 249 · v=20261225a)**: K-뷰티·크리에이터 12편 + K-패션 8편. 크리에이터 픽 1편 — **미아 Mia(@hermia24) 살까말까 12월호: 연말 신상 8개 써봤는데 4개만 살게요(`d5HUBzZkuhQ`, 8아이템 — Etude Ginger Sugar Overnight Lip Mask·Lip Serum Balm, Alternative Stereo Lip Potion Caramel Glaze, Holika Holika Soft Rolling Gloss, IPKN Clay Blur Tint, NARS Blush Amuse de, Isa Knox Vitamin C 42% Mela-Off Balm, Banila Co Sheer Blur Pot)**. 브랜드 11편 — Krave Beauty Barrier Reset·Glow Recipe Watermelon Glow·Peach & Lily Glass Skin·Heimish All Clean·IOPE PDRN & Retinol·The History of Whoo Cheongidan·O HUI Miracle Moisture Ceramide·Centellian24 Madeca Cream·AGE 20's Signature Essence Pact·Rejuran c-PDRN·Dr.Melaxin Calcium. 패션 8편(readytofashion.com 12/17~12/22 착장·아이템 가격) — Song Hye-kyo 경주 브이로그(CLOVE Striped Fleece·LLEGE JUBANGWOL Outline Cap·AVIE MUAH Applique Cap·WEATHER HAUS SIENNE glasses), Karina 인천공항(Prada Reversible Re-Nylon Down Jacket·Route Large Leather Tote), Wonyoung Dr. Althea 팝업(NANA JACQUELINE Claudette Collar Rib Knit·BLACKUP Delo Check Pleats), aespa Winter KISS N TELL 챌린지(ATELIER NAIN JP-626 Reversible Fur Trim Blouson·DAUSPICE Hooligan Wide Track Pants), ILLIT Wonhee BABY ANGEL 챌린지(GLOWNY G Loose Deep V-Neck Knit), Red Velvet Seulgi Marie Claire 성수 마르쉐 오픈 행사(MARIE CLAIRE Rabbit Jacquard Wool Knit Zip-Up·Fuzzy Solid Muffler), MEOVV Gawon 인스타(FRANTICSERVICE Mellow Half Fur Coat·ETMON Boat-Neck Cable Knit Pullover), Suzy 유 퀴즈 온 더 블럭(ERDEM Floral Embroidered Cardigan). 아이템 76개(original/dupe 실측가·`matchScore`·`compareNote`·`checkedAt`, **신규 역전 0건** — 빌드 `[price-audit]` unflagged 0), 이미지 20장 4:5 895×1120(Amazon 1500px급 제품컷 12장 + READY TO FASHION 1080px급 스틸 8장), `BRAND_STORES` 10곳 추가(CLOVE·LLEGE·ÀVIE MUAH·WEATHER HAUS·NANA JACQUELINE·ATELIER NAIN·DAUSPICE·GLOWNY·MARIE CLAIRE·FRANTICSERVICE), `build_seo.py` 재빌드로 `/looks/*.html` 249개·`/products/*.html` 1,742개·`/brands/` 450·`/celebs/` 79·`/shows/` 38·`sitemap.xml` **2,264 URL**·canonical OK·`/copyright/` 유지, `ASSET_V`·정적 HTML `?v=` `20261225a`, JS esprima 파싱 OK.
- **2026-12-24 34차 개편 (홈 룩 카드 그리드 정적 출력 · v=20261224i)**: JS 부팅 전(크롤러·초기 HTML)에도 홈 룩 카드가 보이도록 `index.html`의 `div#grid` 안 `SEO:HOME:LOOKS` 마커에 **정적 룩 카드 16장**을 출력한다. 선정 기준은 JS 기본 화면(ALL → `EDIT_SECTIONS[0]`)이 여는 **Beauty Edit 첫 16장을 `LOOKS` 배열 순서 그대로** — Wonyoung×Innisfree · Karina×Chanel · Winter×espoir · rom&nd 립 콤보 · Biodance · Medicube AGE-R · fwee · 3CE · ILLIT · MEOVV · Go Youn-jung · Wonyoung Glass Skin · Anua×Suzy · Amuse Wonyoung · Go Youn-jung Clean Glow · Kim Yoo-jung(100 Days of Deception). 각 카드는 `<a class="card" href="looks/{slug}.html">` 직링크 + `img`(첫 줄 3장 `loading="eager" fetchpriority="high"`, 나머지 `lazy`, 895×1120, alt) + 셀럽명·작품(`card-name`·`card-scene`) + `from $dupe`·`Save n%` + **원본 vs 듀프 가격 줄** `.card-prices`(Original <s>$orig</s> → dupe $dupe) + `sr-only` 전체 제목·크레딧. 섹션 껍데기(`edit-section[data-edit=beauty]`·`edit-head`·`edit-track`)와 `#grid.is-sectioned`를 JS 렌더 결과와 똑같이 맞춰 부팅 시 `render()`가 `#grid.innerHTML`을 전체 229룩(Beauty Edit 114 · Creator Picks 21 · Fashion Edit 94 + 루틴 빌더 + promo)으로 교체해도 중복 카드·깜빡임이 최소다(`build_seo.py` `home_static_looks_block()`·`update_index_home_looks()`, `style.css` `.card-prices`). 검증: **JS OFF** 데스크톱·모바일 16장·`looks/` 링크 16·가격 줄 16·깨진 이미지 0·overflowX 0·중복 id 0 / **JS ON** 카드 229 · `#grid` 안 정적 `<a>` 0 · `.card-prices` 0 · 콘솔·페이지 오류 0 · Glass Skin 퀵필터 130룩 · 검색 `wonyoung` 10룩 · 카드 클릭 모달 정상 · CLS 데스크톱 0.0785(1 shift, 가격 줄 사라짐분)·모바일 0. `index.html` 143,266 → 161,606 bytes(+18.3KB), `ASSET_V`·`?v=` `20261224h` → `20261224i`, `[price-audit]` unflagged 0(대안 7건 그대로)·canonical OK·`sitemap.xml` 2,108 URL·`brands/` 419개 그대로.
- **2026-12-24 33차 개편 (중복 브랜드 10쌍 표기 통합 · 브랜드 429 → 419 · v=20261224h)**: 433개 브랜드 키를 정규화(소문자·구두점·공백·악센트·`&`) 비교해 표기만 다른 동일 브랜드 10쌍을 공식 표기 하나로 합쳤다. `A.H.C`→`AHC`, `Fanci Club`→`Fanciclub`, `JUNG SAEM MOOL`(→슬러그 `jungsaemmool`), `MAC`→`M.A.C`(→슬러그 `mac`), `HARUHARU`→`Haruharu Wonder`, `Amuse`→`Amuse Seoul`(→슬러그 `amuse`), `Purito`→`Purito Seoul`(→슬러그 `purito`), `Benefit`→`Benefit Cosmetics`, `Sea`→`Sea NY`, `SUNLOVETOUR`→`SUNLOVE`. `assets/app.js`·`scripts/build_seo.py`의 `BRAND_CANON`(런타임·빌드 정규화), `BRAND_SLUG_OVERRIDE`(기존 대형 페이지 슬러그 유지 4건), `K_BEAUTY_BRANDS`(새 키 `amuse seoul`·`jung saem mool`·`purito seoul` 추가)를 갱신하고 `ASSET_V` 20261224e → 20261224h. `assets/brands.js` 검색은 구두점을 무시하는 보조 키를 함께 비교해 `mac`→M.A.C, `elf`→e.l.f., `manyo`→ma:nyo, `loreal`→L'Oréal Paris가 모두 잡히게 했다(앞글자 일치만 허용해 `mac`→Derma Care Pro 같은 오탐 없음). 고아가 된 옛 브랜드 HTML 10개(`a-h-c`·`fanci-club`·`jung-saem-mool`·`m-a-c`·`haruharu`·`amuse-seoul`·`purito-seoul`·`benefit`·`sea`·`sunlovetour`)와 옛 브랜드명이 접두어인 제품 HTML 29개는 빌드가 정리·재생성했다. `brands/` 429 → 419, `sitemap.xml` 2,105 → 2,108 URL(2룩 이상으로 승격된 `benefit-cosmetics`·`fanciclub`·`sea-ny`·`sunlove` 편입, `haruharu` 제거), `[price-audit]` unflagged 0·canonical OK, 내부 `brands/`·`products/` 링크 깨짐 0. 보류(별도 라인·콜라보·안전): `Dolce & Gabbana`/`Dolce & Gabbana Beauty`, `adidas`/`adidas originals`/`adidas x avavav`, `Max Mara`/`Weekend Max Mara`, `Polo Ralph Lauren`/`Ralph Lauren`, `RE RHEE`/`RERHEE MEN`, `YSL`(뷰티)/`Saint Laurent`(패션), `Carhartt`·`Dr. Martens` 콜라보 3종, `amazon`/`amazon essentials`, `American Vintage`/`vintage`.
- **2026-12-24 32차 개편 (브랜드 디렉토리 필웨이식 개편 · 홈 허브 링크 상위 24 압축 · v=20261224e)**: 홈 `BROWSE BRANDS`의 429개 텍스트 벽(`SEO:HUB:BRANDS`)을 **상위 24개 브랜드 + `All 429 brands →` 버튼**으로 압축하고, 24개를 넘던 `STYLE FROM THE SHOWS`(32)·`BROWSE CELEBRITIES`(75)도 상위 24개 + `All N … →` 버튼으로 맞췄다. `/brands/`는 `assets/brands.js`(신규)로 **실시간 검색창**(`Search 429 brands…`, 대소문자·악센트 무시, “6 of 429 brands for ‘cos’”, 빈 결과 안내·Clear, `?q=` 딥링크) + **sticky A–Z·0–9 점프 바**(결과 없는 글자는 흐리게 비활성) + **Top brands 16 카드**(순위·pieces·looks) + **알파벳 27개 섹션의 4열(태블릿 3·모바일 2) 디렉토리**(브랜드명 왼쪽·piece 수 오른쪽, Instrument Serif·DM Sans·헤어라인 보더 유지)로 개편. 전체 429개 링크는 정적 HTML에 그대로 유지(크롤 가능, JS 없이도 동작). `build_brand_index_page()`·`render_hub_page(scripts=)`·`update_index_hub_links()`(top_block) 수정, `assets/style.css`에 `.brand-*`·`.hub-all-btn` 추가, `asset_v` 20261224d → 20261224e(정적 HTML 13개 포함 `?v=` 갱신). `/brands/{slug}.html` URL·얇은 허브 `noindex, follow` 271개·`sitemap.xml` 2,105 URL·제휴 링크는 그대로. `build_seo.py` `[price-audit]` unflagged 0·canonical OK, Playwright 데스크톱 1440×1000·모바일 390×844 콘솔 오류 0·가로 오버플로 0, 검색(`cos` 6건·`l'oreal` 1건·`zzzz` 빈 결과)·A–Z 점프(sticky 위치 일치)·429개 링크 파일 존재 확인.
- **2026-12-24 31차 개편 (야간 대량 20룩 확장 209 → 229 · v=20261224d)**: K-뷰티·크리에이터 12편 + K-패션 8편. 크리에이터 픽 1편 — **RISABAE(@RISABAE) 10년 찐 보습템 추천(`vS_8IpWSNqo`, 7아이템)**. 브랜드 11편 — Peripera Ink Mood Glow Lip·Banila Co Clean It Zero·Sulwhasoo First Care·AMOREPACIFIC Time Response·su:m37 Secret·belif Aqua Bomb·CNP Laboratory Propolis·Hanyul Artemisia & Yuja·Make P:rem Safe Me·AHC Hydra B5·P.CALM Cato. 패션 8편(readytofashion.com 공식 스틸/아이템 가격) — LE SSERAFIM Kim Chaewon Incheon Airport(Matin Kim), BTS J-Hope Incheon Airport(Junya Watanabe MAN x Carhartt·Dr. Martens), SEVENTEEN Jeonghan Incheon Airport(Mardi Mercredi), KARA Jiyoung Incheon Airport(Studio Tomboy), IVE Leeseo Incheon Airport(ILLIGO·dimanche), IVE Wonyoung Incheon Airport(MAJE·UGG·PLEASENOFOLLOW), Park Min-young Nine to Six Ep.3(BAU by Bride And You)·Ep.2(HANAVO·SAINTLUXURE). 아이템 81개(original/dupe 실측가·`matchScore`·`compareNote`·`checkedAt`, **신규 역전 0건** — 빌드 `[price-audit]` unflagged 0), 이미지 20장 4:5 895×1120(Amazon 1500px급 제품컷 12장 + READY TO FASHION 1080px급 스틸 8장), `build_seo.py` 재빌드로 `/looks/*.html` 229개·`/products/*.html` 1,614개·`sitemap.xml` **2,105 URL**·canonical OK, 정적 HTML 13개의 `?v=` `20261224d`로 갱신, JS esprima 파싱 OK. `BRAND_STORES` 110→125곳: Dolce & Gabbana·Gucci·Tom Ford·Maison Margiela·Jimmy Choo·Nº21·Christian Louboutin·Diesel·Louis Vuitton·Saint Laurent·Max Mara·Sézane·Dr. Martens·UGG·BAU by Bride And You.
- **2026-12-24 30차 개편 (야간 대량 20룩 확장 189 → 209 · v=20261224c)**: K-뷰티·크리에이터 12편 + K-패션 8편. 크리에이터 픽 2편 — **PONY(@PONYMakeup) 인스타그램 메이크업 GRWM(`9wlRFcFy92E`, 9아이템)**·**ANDA(@ANDA) 친구와 10년 만의 데이트 GRWM(`4JoP3dWyvLE`, 12아이템)**. 브랜드 10편 — Goodal Green Tangerine Vita C·AESTURA Atobarrier 365·klairs Midnight Blue·Torriden DIVE IN·beplain Mung Bean·Too Cool For School Artclass by Rodin·Real Barrier Extreme·iUNIK Centella & Beta-Glucan·hince Glow Edit·Wakemake Soft Sheer Edit. 패션 8편(inkistyle.com 착장 분해) — Hong Hwa-Yeon Filing For Love Ep.1–6(IvanaHelsinki·L’Agence·BIBYSEOB), Kim Hye-yoon No Tail To Tell(Self-Portrait·Christian Louboutin·BAU by Bride And You), Single’s Inferno 5 Park Hee-Sun finale(Dolce & Gabbana), BABYMONSTER Ahyeon ‘Choom’ MV(HUDIEGONGZHU·Bupbes·Marc Jacobs x Dr. Martens), IVE Wonyoung ‘Bang Bang’ MV(Jaded London·Diesel·Faithfull The Brand·Fallett), IVE Leeseo Incheon Airport Jan 9 2026(Nº21·PAINORPLEASURE·Jimmy Choo), BLACKPINK Jennie Incheon Airport Jan 9 2026(Maison Margiela), Im Ji-yeon & Heo Nam-jun ‘My Royal Nemesis’ Press Conference(Tom Ford·Gucci). 아이템 101개(original/dupe 실측가·`matchScore`·`compareNote`·`checkedAt`, **신규 역전 0건** — 빌드 `[price-audit]` unflagged 0), 이미지 20장 4:5 895×1120(Amazon 1500px급 제품컷 12장 + YouTube 1080p 프레임 8장), `build_seo.py` 재빌드로 `/looks/*.html` 209개·`/products/*.html` 1,476개·`/brands/` 396·`/celebs/` 71·`/shows/` 32·`sitemap.xml` **1,936 URL**·canonical OK, 정적 HTML 13개의 `?v=` `20261224c`로 갱신, JS esprima 파싱 OK.
- **2026-12-24 29차 개편 (야간 대량 20룩 확장 169 → 189 · v=20261224b)**: K-뷰티·크리에이터 12편 + K-패션 8편. 크리에이터 픽 2편 — **Byeolmii(@2byeolmii) 겨울 베이스 메이크업(`a71Y7zin8r0`, 8아이템)**·**ANDA(@ANDA) 웹툰 '현혹' 송정화 커버 메이크업(`oXbcwbw4XeU`, 12아이템)**. 브랜드 10편 — Isntree Green Tea & Yam Root·Pyunkang Yul Essence Toner·klairs Supple Preparation·Dr.G R.E.D. Blemish·Dr.Jart+ Cicapair & Ceramidin·MISSHA Time Revolution Night Repair·innisfree Green Tea Seed·Illiyoon Ceramide Ato·Mary&May Idebenone & Blackberry·Axis-Y Dark Spot Correcting Glow. 패션 8편(inkistyle.com 착장 분해) — IU Perfect Crown Ep.11–12(Dolce & Gabbana·Alaïa), Kim Go-eun Yumi's Cells 3 Ep.5–8(EENK·RE RHEE·LEMAIRE·MARDI MERCREDI·LEVAR), Park Shin-hye Undercover Miss Hong Ep.9–16(CITYBREEZE·SIYAZU·LEVAR·MAISONMARAIS·HANAVO), Shin Hye-sun The Art of Sarah(Max Mara·UGG·EENK·Balmain·Saint Laurent), Im Ji-yeon My Royal Nemesis Ep.13–14(Sézane·Bibiy·Ermanno Firenze·M Jade), aespa Ningning 'WDA' MV(Rick Owens), IVE Yujin Incheon Airport Jan 9 2026(Louis Vuitton), ENHYPEN Sunghoon 'Knife' MV(KAMIYA). 아이템 104개(original/dupe 실측가·`matchScore`·`compareNote`·`checkedAt`, **신규 역전 0건** — 빌드 `[price-audit]` unflagged 0), 이미지 20장 4:5 895×1120(Amazon 1500px급 제품컷 12장 + YouTube 1080p 프레임 8장, 확대 ≤1.19배), **BRAND_STORES 10곳 추가**(ROTATE Birger Christensen·Chaumet·Gianvito Rossi·LSOUL·Bardot·Melissa·Vivienne Westwood·Lucky Chouette·Oakley·CURETTY), `build_seo.py` 재빌드로 `/looks/*.html` 189개·`/products/*.html` 1,327개·`/brands/` 368·`/celebs/` 67·`/shows/` 29·`sitemap.xml` **1,755 URL**·canonical OK, 정적 HTML 13개의 `?v=` `20261224b`로 갱신, JS esprima 파싱 OK.
- **2026-12-24 28차 개편 (야간 대량 20룩 확장 149 → 169 · v=20261224a)**: K-뷰티·크리에이터 12편 + K-패션 8편. 크리에이터 픽 2편 — **Haeni(@haenibeauty) 우아하고 지적인 어른여자 메이크업(`A2lyNzbXxaI`, 13아이템)**·**Hyojin Cho(@hyojin94517) 눈에만 힘주는 연말 글램 메이크업(`YtMq9gQPz6E`, 12아이템)**. 브랜드 10편 — mixsoon Bean Glass Skin·Some By Mi 30 Days Miracle·Sungboon Editor Green Tomato Pore·ma:nyo Galactomy Bifida·i'm from Rice Mugwort·Etude SoonJung Barrier·SKIN1004 Centella Ampoule·Haruharu Wonder Black Rice Barrier·Celimax Vita A Retinal·Purito Wonder Releaf Centella. 패션 8편(inkistyle.com 착장 분해) — Park Eun-bin Spooky in Love Ep.9–10(Valentino Garavani·Balmain), Park Ji-hyun See You At Work Tomorrow Ep.9–12(Sea·ETMON·Loewe·Weekend Max Mara·Self-Portrait), Ha Young Our Sticky Love(Valentino·ANDROS), Chae Soo-bin Take Charge of My Heart 제작발표회(ROTATE Birger Christensen·Chaumet·Gianvito Rossi), TUIDE Seoyeon 'Sun Kiss' MV(Adrian Cashmere·CURETTY·Oakley), BABYMONSTER Asa 'Sugar Honey Ice Tea' MV(August Barron·Praying·Lucky Chouette·C-Fierce), aespa Winter 'Lemonade' MV(LSOUL·Fanci Club), ITZY Chaeryeong 'Motto' MV(Bardot·Nodress×Roomservice888·Melissa·Vivienne Westwood). 아이템 104개(original/dupe 실측가·`matchScore`·`compareNote`·`checkedAt`, **신규 역전 0건** — 빌드 `[price-audit]` unflagged 0), 이미지 20장 4:5 895×1120(Amazon 1500px급 제품컷 12장 + YouTube 1080p 프레임 8장, 확대 ≤1.26배), `build_seo.py` 재빌드로 `/looks/*.html` 169개·`/products/*.html` 1,173개·`/brands/` 337·`/celebs/` 59·`/shows/` 24·`sitemap.xml` **1,571 URL**·canonical OK, 정적 HTML 13개(len `?v=` `20261223d`)까지 `20261224a`로 갱신, JS esprima 파싱 OK.
- **2026-12-23 27차 개편 (가이드 구매 링크·`/looks/` 직링크 · 얇은 허브 noindex · 브랜드 표기 통합 · 홈 dupe ledger 정적 출력 · v=20261223c)**: ① **가이드 4편 전환 누수 수리** — `high-end-vs-k-beauty-dupes`·`korean-glass-skin-routine-under-50`·`warm-vs-cool-undertone-korean-lip-tints`·`where-to-buy-k-beauty`의 표에 `Shop` 컬럼을 더하고 표·본문 제품명을 해당 `/looks/<slug>.html` 룩 페이지로 연결했다. 구매 링크는 `build_seo.py`의 실제 오퍼(`amazon` `tag=kim09f4-20`, Stylevana AWIN `awinmid=90791&awinaffid=3192348`, 공식몰, 대기 중 YesStyle 일반 검색)만 사용하고 `data-affiliate`·`data-shop`·`data-look-slug`·`data-item`·`data-query`로 GA4 `affiliate_click` 추적을 붙였다. 유리피부 가이드 하단에 `Shop this routine` 8셀 `hub-directory` 블록 추가. 가이드 안의 `../#look-*` 앵커 24개를 전부 `/looks/*.html` 직링크로 교체. 생성 리포트 `most-worn-k-drama-beauty-brands`의 패션·뷰티·듀프 브랜드 표에도 `Shop` 컬럼(Amazon·Stylevana·공식몰)을 추가해 34 Amazon·17 AWIN 링크가 생겼다. ② **얇은 허브 noindex** — `build_seo.py`에 `THIN_HUB_MAX_LOOKS = 1`·`is_thin_hub()` 규칙을 넣어 `brands/` 185개·`celebs/` 30개·`shows/` 7개 페이지에 `<meta name="robots" content="noindex, follow">`를 붙이고 `sitemap.xml`에서 제외했다(`/products/` 1,018개는 그대로 유지). 홈·허브 내부 링크는 유지(`follow`). `audit_canonicals()`는 noindex 페이지의 사이트맵 부재를 허용한다. ③ **브랜드 표기 8쌍 통합** — `rom&nd`·`espoir`·`Peripera`·`Medicube`·`Biodance`·`dasique`·`Laneige`·`Self-Portrait`로 `assets/app.js`의 `brand` 필드 80곳을 정리하고, `BRAND_CANON`(JS 런타임 정규화 + Python `BRAND_CANON`/`BRAND_DISPLAY`)을 추가해 다음 확장 때도 유지되게 했다. 슬러그는 종전과 동일(`romand`·`medicube`·`biodance` 등)해 URL 변경·중복 파일 없음. ④ **홈 dupe ledger 정적 출력** — `comparison_static_rows()`가 `COMPARISONS` 8행을 `index.html`의 `tbody#compare-body` 안 `SEO:COMPARE` 마커로 정적 HTML 출력(제목·가격·차이·절약률·제휴 링크·`looks/<slug>.html` 링크). JS `renderComparisons()`는 부팅 시 종전처럼 `innerHTML`로 동일 행을 교체한다. `sitemap.xml` **1,595 → 1,373 URL**(허브 222개 제외), `ASSET_V`·`?v=` `20261223b` → `20261223c` → `20261223d`, 재빌드 149룩·제품 1,018·canonical OK. ⑤ **GA4 `affiliate_click` 공통 위임** — `assets/ga-events.js`(전 정적 페이지 로드)에 캡처 리스너 1개를 두고 `a[data-affiliate]`뿐 아니라 Amazon(`amzn.to`·`amazon.com` tag `kim09f4-20`)·AWIN(`awin1.com` → `ued`로 Stylevana/YesStyle 판별)·Stylevana·YesStyle·Olive Young·medicube·elfcosmetics 및 `target="_blank"` 구매 버튼 클릭에 `gtag('event','affiliate_click',{merchant, look_slug, side, link_url, item_brand, item_name, button_type, retail_site, link_query})`를 전송한다. `preventDefault`·지연 없이 링크 이동·새 탭을 그대로 두며, `assets/app.js`에도 같은 폴백 위임(공용 설치 가드 `__seoulEditAffiliateClickBound`)을 넣어 한 클릭에 한 이벤트만 보낸다.
- **2026-12-23 26차 개편 (홈 소개 중복 정리 · Exact match / Similar / Inspired 일치도 라벨 · v=20261223b)**: 외부 리뷰의 ① 홈 소개 문단 중복(텍스트 추출 시 `149 looks from the Ol…` 2회)은 `index.html` `.lede` 안에 데스크톱용 `.lede-long`과 모바일용 `.lede-short`를 둘 다 넣어 둔 것이 원인이었다 — 문단을 **하나로 합치고** 모바일에서는 3줄 클램프(`-webkit-line-clamp:3`)로 줄여 크롤러·화면 모두 1회만 노출. 룩 상세·제품 페이지·홈 모달의 원본/듀프 카드에 **일치도 라벨**(`Exact match` / `Similar` / `Inspired`)을 추가했다. 규칙은 데이터에서 자동 파생: 룩 제목·출처(`credit`)·`episode`에 브랜드가 명시된 쪽(크레딧 캠페인 브랜드)만 `EXACT`, 크레딧 브랜드의 듀프 쪽은 제품명 고유어 4개 이상이 출처에 나올 때만 `EXACT`, 브랜드 미확인 원본은 `SIMILAR`, 듀프는 `matchScore` 80% 이상 `SIMILAR`·미만 `INSPIRED`. 개별 덮어쓰기 `original.match`/`dupe.match` 지원(`assets/app.js`·`scripts/build_seo.py` 동일 함수). MATCH KEY 범례를 룩·제품 페이지에 함께 표시. 가격 기준일은 실제 재확인 없이 갱신하지 않고 `18 December 2026` 유지. `ASSET_V`·`?v=` `20261223a` → `20261223b`, 재빌드(149룩·제품 1,018·`sitemap.xml` 1,595 URL·canonical OK).
- **2026-12-23 25차 개편 (대량 20룩 확장 129 → 149 · 퀵 필터 스트립 B안·상세 패널 기본 접힘 · v=20261223a)**: K-뷰티·크리에이터 12편 + K-패션 8편을 추가했습니다. 크리에이터 픽 1편 — **해니 haeni `@haenibeauty` 연말 투명 글리터 메이크업(12아이템, 12-14 업로드, `gVv-PmSPVB4`)**. 브랜드 11편 — Biodance Caviar PDRN·Medicube PDRN Glow Ritual Gift Set·Anua Azelaic Acid PDRN·Beauty of Joseon Green Tea Calm·Laneige Cream Skin·COSRX Alpha Arbutin·Amuse Seoul Dew·rom&nd Bare Fig·Unleashia Glitterpedia·Abib Glutathiosome·numbuzin No.9 NAD+. 패션 8편(inkistyle.com 착장 분해) — Jennie 'Less than a Lover' MV, Stray Kids Hyunjin 'This & That' MV, Red Velvet Joy 'Surfin' Boy' MV, KATSEYE Daniela 'Pinky Up' MV, Park Eun-bin Spooky in Love Ep.11–12, Kim Hye-jun My Bias My Boss Ep.1–6, Song Kang·Lee Jun-young Four Hands Two Sonatas Ep.1–6. 아이템 93개(original/dupe 실측가·`matchScore`·`compareNote`·`checkedAt`), `BRAND_STORES` 공식몰 25개 추가, 이미지 20장 4:5 895×1120(아마존 1500px+ 제품컷 11장 + YouTube 1080p 프레임 9장, 확대 ≤1.21배). **필터 UI B안** — `.toolbar` 바로 아래 가로 1줄 퀵 필터 스트립 `#quick-strip`(All·Glass Skin·Clean Girl·Under $25·Dry·Warm·Cool·Creator Video·Office Chic·`+ More`, 실제 `LOOKS` 건수 표시·선택 시 버건디 `#96382b` 밑줄·가로 스크롤 `scrollbar-width:none`)을 추가하고, 상세 `#toolbar-filters` 패널은 기본 `is-collapsed`(`aria-expanded="false"`, 스크롤 자동 펼침 제거)로 두어 `FILTERS`·`+ More`를 눌러야 열리게 했습니다. 열린 패널에서 `CELEBRITY`(39개)·`SHOW / SCENE`(17개)은 건수 상위 8개만 보이고 나머지는 `+ N more` / `Show less` 토글. `build_seo.py` 재빌드로 `/looks/*.html` 149개·`/products/*.html` 1,018개·허브(55 celebs·22 shows·300 brands·13 items)·`sitemap.xml` 1,595 URL 갱신, Playwright 데스크톱 1440×900·모바일 390×844 콘솔 오류 0·가로 오버플로 0·신규 이미지 20장 로드 확인, 캐시 버스팅 `20261222e` → `20261223a`.
- **2026-12-22 24차 개편 (퍼스널컬러 4계절 옷 소재·질감 가이드 · v=20261222e)**: 사용자 동생분이 퍼스널컬러 진단을 해보고 "컬러에 맞는 옷의 질감도 들었다 — 핑크면 코트 재질" 피드백을 줘 승인된 추가분. `personal-color.html`의 `SEASONS` 4계절 각각에 `fabric` 데이터(에디토리얼 영문 문구)를 넣고 `fabricMarkup()`으로 결과 카드 바로 아래 `Wardrobe · Fabrics & textures` 섹션을 렌더한다 — ① **Best fabrics & textures** 6종(시즌별 소재명 + 한 줄 설명), ② **Fabrics to skip** 2~3종, ③ **Color × texture** 팁(스와치 사각 칩 + "Wear it in …" + 왜 맞는지 한 줄), ④ 하단에 해당 계절 허브(`style/spring.html`·`style/summer.html`·`style/fall.html`·`style/winter.html`) 링크. 시즌별 요약 — Spring Warm: crisp cotton·fine linen·chiffon·sheer silk·lightweight cashmere·smooth cotton twill, skip heavy chalky matte wool·thick distressed denim, peach/coral pink → lightweight silk blouse or smooth cotton trench. Summer Cool: powdery brushed wool coat·airy chiffon·modal/cotton jersey·fine lace·soft linen blend·muted cashmere, skip high-gloss patent leather·harsh chunky tweed·shiny metallic satin, dusty/soft pink → brushed wool coat or powdery cashmere knit. Autumn Warm: suede·corduroy·heritage tweed·heavy brushed wool/camel coat·matte leather·chunky cable knit, skip thin glossy nylon·icy mirror satin, salmon/terracotta pink → suede jacket or textured wool-blend coat. Winter Cool: smooth melton wool coat·sleek leather·liquid satin·crisp gabardine·tightly woven silk·structured twill, skip slubbed raw linen·overly distressed vintage cotton·fuzzy boho knits, magenta/berry pink → crisp structured melton coat or sleek satin blouse. `Copy result` 텍스트에도 소재 3줄 추가, `assets/style.css`에 `.cq-fabric*` 추가(흰 종이·헤어라인 규칙·네모 스와치·둥근 배지/이모지 없음, 780px 이하 1열). `ASSET_V`·`?v=` `20261222d` → `20261222e`, `build_seo.py` 재빌드(129룩·866제품·`sitemap.xml` 1,387 URL·canonical OK), Playwright 데스크톱 1440×900·모바일 390×844 4계절(데스크톱)/2계절(모바일) 검수 — 콘솔·페이지 오류 0, 가로 오버플로 0, 중복 ID 0, 깨진 이미지 0, 허브 링크 4개 로컬 HTTP 200.
- **2026-12-22 23차 개편 (히어로 룩 카운트 129룩 수정 · 자동 동기화 · v=20261222d)**: 히어로 문구에 남아 있던 옛 룩 수 하드코딩을 실제 `LOOKS` 129룩으로 수정 — `index.html` `.lede-long` "Sixty-eight looks" → "129 looks", `.lede-short` "89 winter looks" → "129 looks", `guides/index.html` "all 89 look pages" → "all 129 look pages", `assets/search.js` 인기 검색 "all 109 looks" → `LOOKS.length` 동적 표기. `scripts/build_seo.py`에 `update_look_count()` 추가: `data-look-count` 표식이 붙은 `<span>/<b>`와 메타 문구("N Seoul looks")를 빌드 때마다 `len(site.looks)`로 자동 갱신. `ASSET_V`·`?v=` `20261222c` → `20261222d`, `build_seo.py` 재빌드(129룩·`sitemap.xml` 1,387 URL·canonical OK).
- **2026-12-22 22차 개편 (필터 패널 스크롤 접힘 · 슬림 스티키 바 · 헤더 네비 1줄 · v=20261222c)**: 사용자 스크린샷 지적 반영. ① **필터 영역이 스크롤 시 화면을 가리지 않도록 재구성** — `#toolbar-filters` 상세 칩 패널을 sticky `.toolbar` 밖(자연 흐름)으로 분리하고, `.toolbar`에는 `ALL / K-BEAUTY / K-FASHION` + 검색 + `FILTERS (n)` 토글 + 활성 필터 칩(`#active-filters`, 각 칩 `×` 제거 + `Clear`)만 남긴 1줄 슬림 스티키 바(47px)로 축소. 데스크톱은 페이지 최상단에서 패널이 열려 있다가 `scrollY > 120` 스크롤 다운 시 `grid-template-rows: 1fr → 0fr` + `opacity: 0` + `translateY(-16px)`로 스르르 접힘(스크롤 백업 시 y ≤ 80에서 다시 펼쳐짐), `FILTERS` 버튼은 스크롤 중 어디서든 열고 닫기 가능(패널이 위로 지나갔으면 슬림 바 바로 아래로 스무스 스크롤). 스크롤 앵커 싸움 방지를 위해 `html { overflow-anchor: none }`, 앵커 점프는 `--panel-h`로 보정. 모바일(≤900px)은 종전처럼 접힘 상태에서 토글. ② **상단 네비 1줄 유지** — `.header-link`에 `white-space: nowrap`·`flex: 0 0 auto`, `.header-right gap: clamp(10px, 1.05vw, 16px)`, `letter-spacing: 0.12em`(≤1120px 0.06em/9.5px, ≤980px 0.03em/9px), `.header-top`을 `minmax(0,1fr) auto minmax(max-content,1fr)`로 바꿔 `DUPE TABLE · GUIDES · HOW WE PRICE IT · CONTACT · COLOR QUIZ`가 901~1440px 전 구간에서 1줄. ③ **0건 조합 UX** — `paintChipCounts()`가 0건 칩에 `.is-zero`(`opacity: .38`, title 안내) 부여, 빈 상태 `No looks match that combo`에 `RESET ALL FILTERS` 버튼(`[data-empty-reset]`) 추가. Kit 폼(`10363867`)·GA4·Stylevana AWIN(`90791`)·Amazon(`kim09f4-20`)·`BRAND_STORES`·`ITEMS` 866·129룩·`sitemap.xml` 1,387 URL 유지, 캐시 버스팅 `20261222c`.
- **2026-12-22 21차 개편 (대량 20개 룩 확장 109 → 129 · v=20261222b)**: K-뷰티·크리에이터 12편 + K-드라마 패션 8편. 크리에이터 픽 3편 — **Hyojin Cho 3그늘 컨실러 영상(12아이템, 27:35, 12-21 업로드)**, **해니 haeni 크리스마스 20분 무편집 메이크업(12아이템)**, **민스코 Minsco 그래비티 퀵 드라이 샴푸·노워시 앰플(4아이템)**. 브랜드 9편 — Medicube Collagen Night Wrapping Mask·Zero Pore Pad 2.0, Anua Heartleaf 77% Toner·Pore Control Cleansing Oil, Beauty of Joseon Revive Eye Serum·Dynasty Cream, Laneige Lip Sleeping Mask·Water Bank, COSRX Snail 96·92, Abib Sedum Hyaluron Creme·Quick Calming Pad, TIRTIR Mask Fit Red Cushion, CLIO Kill Cover Mesh Glow Cushion, Unleashia Glacier Lip Balm·Dazzle Tint. 패션 8편(inkistyle.com 착장 분해 기반) — Kim Ji-won Doctor X Ep.2–4(FRITUR·DOFFJASON·AMI PARIS), Go Youn-jung Can This Love Be Translated? Ep.2–3(BALMAIN·Alexander McQueen·Sandro), Seol In-ah Love in Disguise Ep.1–6(JEEP·NOMANUAL·ECORR), Ahn Eun-jin A Love Other Than Yours Ep.5–8·Ep.1–4(DRAWFIT·PVCS·STUDIO TOMBOY·Fendi), Lee Jun-young·Song Kang Four Hands Two Sonatas Ep.7–12(UNGIMMICK·TONYWACK·LOEWE·LMOOD), Kim Hye-jun My Bias My Boss Ep.7–12(TNGT·RE RHEE·AllSaints·Grace U). 전부 1080p 프레임 크롭(895×1120, 확대 1.19배 이하) 또는 아마존 1500px+ 제품컷, 아이템 102개, `BRAND_STORES` 공식몰 25개 추가. `build_seo.py`로 `/looks/*.html` 129개·`/products/*.html` 866개·허브(51 celebs·21 shows·269 brands·13 items)·`sitemap.xml` 1,387 URL 갱신, 캐시 버스팅 `20261222b`.
- **2026-12-22 20차 개편 (theworne P1 3종: 제품 DB 709 · 다차원 허브 21 · 전용 검색 · v=20261222a)**: 2026-12-21 `theworne.com` 전수 조사에서 도출한 P1 3종을 일괄 적용. ① **제품 단위 DB `/products/{slug}.html` 709개 + `/products/` A–Z 인덱스** — `assets/app.js`의 `LOOKS[].items[]` 원본·듀프 950개를 `productSlug(brand, name)` 기준 공용 `ITEMS` 사전(JS) / `ProductIndex`(py)으로 정규화(`id·slug·brand·name·category·priceUSD·offersKR[]·offersGlobal[]·notes·sourceUrl·usedIn[]`). `itemMarkup()`(모달·정적 룩 페이지)에 제품 상세 링크 + CSS 전용 `Shop in Korea / Shop globally` 라디오 탭(올리브영 KR 검색, W Concept·29CM·Musinsa 검색, `src`에 인용된 한국 브랜드몰, Amazon 태그·Stylevana AWIN·YesStyle·공식몰) 추가. 기존 `originalLink`·`affiliateUrl`·Stylevana AWIN(`aid 90791`)·`rel="noopener noreferrer nofollow sponsored"`·Amazon `kim09f4-20` 유지. 각 제품 페이지에 `Product`(설명 채움·`AggregateOffer`+`Offer`, 가짜 리뷰/평점 없음)+`BreadcrumbList` JSON-LD, 2단 레이아웃, "Also worn / used in" 교차 링크, 관련 제품. ② **다차원 탐색 허브 21개** — `LOOKS` 109개에 `mood[]·season[]·occasion[]·concern[]` 태그 주입(규칙은 `derive_facets()`, 태그 없는 미래 룩도 자동 파생). `/style/{mood}.html` 6(Old Money·Office·Date Night·Stage & Red Carpet·Seoul Street·Cozy Winter) · `/style/{season}.html` 4(Winter·Fall·Spring·Summer) · `/beauty/concern/{concern}.html` 4(Dryness·Redness·Brightening·Anti-Aging) · `/celebs/{celeb}/{mood}.html` 5(Kim Ji-won·Wonyoung·Seol In-ah·ILLIT·IVE) + `/style/`·`/beauty/concern/` 인덱스. 각 페이지 `CollectionPage`+`ItemList`+`BreadcrumbList`+`FAQPage` JSON-LD·관련 칩·대표 룩 카드. 홈 필터 칩에 `facetCounts()` 기반 건수 표시(`aria-pressed` 유지), `renderDiscovery()` 아래 `#facet-links` 교차 탐색 블록(`assets/facets.js` 생성) + `index.html` `SEO:HUB:FACETS` 정적 링크. ③ **전용 검색 `/search.html?q=`** — `assets/search.js`가 `LOOKS`·`ITEMS`·`facets.js`에서 셀럽·작품·브랜드·스타일/고민·제품 그룹 결과와 인기 검색어 12개를 렌더, `<meta name="robots" content="noindex, follow">`·사이트맵 제외, 홈 헤더 검색창을 `<form action="search.html">`로 연결(즉시 필터 유지), `WebSite SearchAction` target을 `https://unsegol.com/search.html?q={search_term_string}`으로 갱신. `scripts/build_seo.py`에 `ProductIndex`·`FacetIndex`·`build_product_page()`·`render_product_page()`·`build_facet_pages()`·`build_search_page()`·`build_facets_js()` 추가, `sitemap.xml` **408 → 1,139 URL**. `/find`(사진으로 찾기)는 서버리스 API 비용이 필요해 이번 범위에서 제외. Playwright 데스크톱 1440×900·모바일 390×844 콘솔 오류 0·가로 오버플로 0·이미지 깨짐 0·중복 ID 0, 내부 링크 HTML 1,142개 전수 검사 통과.
- **2026-12-21 19차 개편 (대량 20개 룩 확장 89 → 109 · v=20261221b)**: K-뷰티·크리에이터 12편 + K-드라마·K-팝 패션 8편. 뷰티·크리에이터: **Minsco 12월 신상 12아이템 영상 분해**, **Hyojin Cho 연말 데이트 메이크업 11아이템 영상 분해(Torriden 광고 편)**, **2026 Olive Young Awards #1 위너 12종(EuniUnni 정리 영상)**, **SKIN1004 Tone Brightening Capsule Ampoule**, **Aestura Atobarrier 365 Cream**, **Mediheal × KAI Derma Pad**, **numbuzin No.3 × NCT WISH**, **VT Reedle Shot 50/100/300 가이드**, **hince Jam to Glide Lip Balm**, **LAKA Kiss Proof Gloss × Minsco**, **TIRTIR Catch My Glow Lip Balm**, **beplain Mung Bean Cleansing Foam**. 패션: **Im Si-wan Love in Disguise Ep.7–12(BODE·EENK)**, **Park Min-young Nine to Six Ep.1–4 블랙 수트(Khaite 포함)**, **Ahn Eun-jin A Love Other Than Yours Ep.9–14**, **Chae Soo-bin Take Charge of My Heart(SUNLOVETOUR·Self-Portrait)**, **Go Youn-jung Can This Love Be Translated(Self-Portrait·Lemaire)**, **NCT WISH 'I SPY' MV Y2K 스트리트**, **Seol In-ah Love in Disguise Ep.7–12(INSILENCE·RHEME)**, **Im Si-wan Love in Disguise Ep.1–6(EENK Drape Shirt·Polo Ralph Lauren)** — inkistyle.com 착장 분해 기반. 전부 공식 유튜브 1080p 프레임 크롭(895×1120), 아이템 116개, Amazon(`tag=kim09f4-20`) 실측가, `BRAND_STORES`에 BODE·EENK·Khaite·American Vintage·OSTKAKA·ETMON·RE RHEE·SUNLOVETOUR·L'H.A.S·Lemaire·Sea NY·Palace·Noon Goons·Chopova Lowena·14th Addiction·RHEME·Overdue Flair·SNAPPY CUDDLE·SIECLE·UNGIMMICK·Brooks Brothers·LMOOD·Polo Ralph Lauren·SIYAZU 공식몰 24개 추가. `build_seo.py`로 `/looks/*.html` 109개·`sitemap.xml` 408 URL·허브(47 celebs·19 shows·204 brands·13 items) 갱신, 캐시 버스팅 `20261221b`.
- **2026-12-21 18차 개편 (Stylevana AWIN 소급 적용 · v=20261221a)**: 2026-12-21 11:59 승인된 **Stylevana (AWIN aid `90791`, 퍼블리셔 `3192348`, 미국, 5%·60일 쿠키)**를 소급 적용. `assets/app.js` `AFFILIATE`에 `stylevanaMid: "90791"`·`stylevanaLive: true`·`awinAffid: "3192348"`, `awinMid: "63156"`(YesStyle, 대기)를 넣고 `stylevanaSearchUrl`·`stylevanaAwinUrl`(`cread.php?awinmid=90791&awinaffid=3192348&ued=<encoded /en_US/catalogsearch/result/?q=...>`) 추가. 아마존 US 매칭이 없거나 다른 제품으로 가던 K-뷰티 정품 17개(SHOP ORIGINAL)를 Stylevana AWIN 직행으로 교체(`original.retailer = "stylevana"` — BOJ Relief Sun·Aqua-Fresh·Matte Sun Stick, COSRX 6 Peptide×2·Aloe Sun Cream·5 PDRN NAD+ Cream, d’Alba Glow Fit Cushion, espoir Nomudging Mascara, HERA UV Protector, Laneige Water Sleeping Mask, BIODANCE Eye Patches, ROUND LAB Birch Sun Cream, Bringgreen Tea Tree Cica Toner, ABOUT TONE Skin Layer Fit Foundation, Anua Peach 70 Collagen Mask), 기존 추적 없는 YesStyle 듀프 5개와 비교표 4행도 Stylevana 추적으로 전환, 뷰티 룩 51개 하단 CTA를 `Shop K-beauty on Stylevana`로 교체, K-뷰티 브랜드 허브 38개에 Stylevana 버튼 추가. `rel`을 `noopener noreferrer nofollow sponsored`로 보강, 제휴 고지·개인정보처리방침·푸터 갱신. `build_seo.py` 재빌드로 룩 89·허브 213·`sitemap.xml` 317 URL 재생성.
- **2026-12-20 17차 개편 (전용 허브 URL 쪼개기 + K-뷰티 `Tip: Cheaper in Korea` · v=20261220a)**: `scripts/build_seo.py`가 `LOOKS`에서 **셀럽 37 · 작품/장면 16 · 브랜드 97 · 품목 13개** 정적 허브 페이지를 자동 생성. `/celebs/{slug}.html`(셀럽 룩 목록·아이템 수·대표 브랜드·링크), `/shows/{slug}.html`(작품 룩 목록·배역명·착장 수), `/brands/{slug}.html`(브랜드 룩/아이템 목록·공식몰/제휴 링크·아마존 듀프 안내), `/items/{slug}.html`(outerwear·tops·bottoms·dresses·bags·shoes·accessories·skincare·lip·base·eye·cheek·devices 13개 카테고리)와 각 `/celebs/`·`/shows/`·`/brands/`·`/items/` 인덱스, 전 페이지 `CollectionPage`+`BreadcrumbList` JSON-LD·canonical·og:*·GA4·에디토리얼 CSS. `index.html`에 네 허브 디렉토리 크롤러블 `<a href>` 블록(`SEO:HUB:*`), `/looks/*.html`에 `Browse` 허브 링크·아이템 카드 브랜드 링크 추가. K-뷰티 한국 브랜드 아이템(원본/듀프 각각, 136아이템·165면)에 `· Tip: Cheaper in Korea` 이탤릭 한 줄 팁을 모달(`assets/app.js`)·정적 룩 페이지에 표시하고 `item.koreaTip` 커스텀 문구·`false` 숨김 지원. `sitemap.xml` **248 URL**, 캐시 버스팅 `20261220a`.
- **2026-12-20 16차 개편 (룩별 영문 FAQ 3문항 + FAQPage JSON-LD · v=20261219g)**: `scripts/build_seo.py`에 `look_faq()` 추가 — 각 룩 데이터(`title`·`celebrity`·`character`·`show`·`items`·원본/듀프 가격·공식몰/Amazon/YesStyle 링크)로 영문 FAQ 3문항을 자동 생성해 `/looks/{slug}.html` 69개 전부에 렌더. ① **What did {celebrity} wear/use in …?** — 룩 제목·드라마 배역명과 아이템 원본 브랜드·이름·가격 나열, ② **Where can I buy {celebrity}'s look or affordable dupes?** — 공식몰 입점 브랜드·Amazon 원본 수, Amazon/YesStyle 듀프 비중 안내, ③ **How much does … cost vs. the Amazon dupe set?** — 오리지널 총액 vs 듀프 총액·절약액·절약률(`Save n%`). 연예인 없는 17룩은 룩 제목 기준 질문으로 자동 전환, `celebrity`가 제목에 이미 있으면(`Wonyoung's …`) `in this look`으로 중복 회피, `Can This Love Be Translated?`처럼 물음표로 끝나는 작품명은 중복 `?` 제거. 본문 하단(`</article>` 아래·Related looks 위)에 `Instrument Serif`+`DM Sans`·화이트 헤어라인 에디토리얼 스타일의 `<details open>` 아코디언 `.look-faq` 추가(3문항 모두 열림, 900px 이하 1열). 같은 Q/A 텍스트로 **`FAQPage` JSON-LD**(`Question`/`acceptedAnswer`)를 기존 `Product`·`ItemList`·`BreadcrumbList` 뒤에 추가 — 69개 페이지 JSON 파싱·본문/스키마 텍스트 일치 검증 완료. 캐시 버스팅 `20261219g`.
- **2026-12-20 15차 개편 (아마존 매칭 전수 점검 반영 · 오리지널 공식몰 교체 · v=20261219f)**: 606개 아마존 링크 매칭 점검(`주의` 112 · `불일치` 4) 결과 반영. `app.js`·`build_seo.py`에 **`BRAND_STORES`**(브랜드명 → 공식몰 이름·URL 21개)와 `originalLink` 로직 추가 — SHOP ORIGINAL은 ① 아이템별 캠페인 `original.url` → ② Amazon US 미입점 브랜드의 공식몰(US/글로벌 영문몰, `original.officialUrl`로 개별 상품 페이지 우선) → ③ Amazon 검색(`tag=kim09f4-20`) 순. 공식몰 링크는 `data-affiliate="official"`·`rel="noopener noreferrer"`(tag·sponsored 없음), 아마존 링크는 종전대로 `sponsored`. 나중에 Rakuten/AWIN 승인 시 해당 브랜드 항목 `url`을 추적 링크로 바꾸고 `sponsored: true`만 넣으면 전 룩에 소급 적용된다. **오리지널 90개 링크(21개 브랜드)** 공식몰로 교체 — COS 31 · CHANEL 7 · Acne Studios 6 · Miu Miu 6 · Maje 5 · Alo Yoga 4 · Prada 4 · LOW CLASSIC 3 · Matin Kim 3 · Reformation 3 · AGOLDE 2 · Celine 2 · Dior 2 · Gentle Monster 2 · Mejuri 2 · Mikimoto 2 · Nike 2 · Bvlgari 1 · Mardi Mercredi 1 · Nothing Written 1 · Stand Oil 1(Chubby Bag → `standoil.global/collections/chubby-collection`), 전 URL HTTP 200 또는 브라우저 실페이지 확인. 불일치 4건 정정 — `alo yoga`→`alo yoga leggings`, `boyfriend on demand outfit`→`black blazer women`, `airport fashion`→`wool coat women shearling jacket`, `stand oil chubby bag`→공식몰. 아마존 검색어 보완 7건(고유 7) — `plaid pleated skirt`→`plaid mini skirt women pleated school`(듀프+룩세트), `white ribbed tank top`→`white ribbed tank top women`, `winter coat women`→`camel coat women`, `birdcage veil fascinator`→`birdcage veil fascinator headband`. `build_seo.py` 재빌드로 `looks/*.html` 69개·`sitemap.xml` 81 URL·리포트·index noscript 갱신, 캐시 버스팅 `20261219f`.
- **2026-12-20 개편 (대량 20개 룩 확장 69 → 89 · v=20261220b)**: K-뷰티·크리에이터 12편(**ANDA 파우치 털이 3대 브랜드 담당자 편 8아이템 영상 분해**, **Medicube PDRN Pink Collagen Glow**, **Biodance × WONI(RESCENE) Collagen·Caviar PDRN**, **Anua Niacinamide 10 + TXA 4**, **COSRX The Blue Peptide Mist**, **Laneige Bouncy & Firm × Jin(BTS)**, **Beauty of Joseon Relief Sun Aqua-Fresh·Matte Sun Stick**, **d'Alba White Truffle First Spray Serum**, **Round Lab 1025 Dokdo·Birch**, **Abib PDRN Retinal Eye Patch**, **rom&nd Glasting Color Gloss Cream Nude**, **Amuse Jel-Fit Gloss Wonyoung**) + K-드라마·K-팝 패션 8편(**Nine To Six 박민영**, **100 Days of Deception 김유정 1932 오피스**, **Love in Disguise 설인아 Ep.11 핀스트라이프**, **Tantara 김설현 1970s**, **IVE Wonyoung 'Looks Can Kill'**, **ITZY Chaeryeong 'Lovesick'**, **ILLIT 'You're Under Arrest'**, **aespa 'Switchblade'** — inkistyle.com 착장 분해 기반). 전부 공식 유튜브 1080p 프레임 4:5 크롭(895×1120), 아이템 84개, Amazon(`tag=kim09f4-20`) 실측가, `BRAND_STORES`에 HANAVO·Self-Portrait·Cult Gaia·Fanciclub·AVOUAVOU·INSILENCE 공식몰 추가. `build_seo.py`로 `/looks/*.html` 89개·`sitemap.xml` 317 URL·허브(42 celebs·17 shows·140 brands·13 items) 갱신, 캐시 버스팅 `20261220b`.
- **2026-12-19 14차 개편 (Luxe Cosmetics Creator Connections 캠페인 룩 · v=20261219e)**: Amazon Creator Connections에서 수락한 Luxe Cosmetics 25% 캠페인 2건(`Earn 25% Commission on Luxe Korean Under Eye Balm 💛` · `Earn 25% Commission on Luxe Korean Multi Balm Stick`)의 상품을 묶어 룩 69 **`luxe-cosmetics-pdrn-balm-sticks`**(보습·민감, K-Beauty) 추가. 아이템 2개 — **Luxe Cosmetics Korean Under Eye Balm Stick, PDRN Under Eye Cream**($21.99, 3.7★ 746) → **Dr.Melaxin Calcium Collagen Multi Balm Stick**(dupe $11.40, 4.1★ 13,992 · SAVE 48%), **Luxe Cosmetics Korean Multi Balm Stick with PDRN**($39.00, 4.2★ 10) → **KAHI Balm Series Multi Balm Stick**(dupe $16.63, 4.2★ 17,644 · SAVE 57%). 세트 $60.99 → $28.03(SAVE 54%). 원본 버튼은 캠페인 `Get associate link` 전체 링크(`…?ref=t_ac_view_request_product_image&campaignId=…&linkCode=tr1&tag=kim09f4-20&linkId=…`, ASIN B0GYK3T766 · B0HQNZSN6H) — `app.js`·`build_seo.py`에 `original.url`/`dupe.url` 오버라이드 지원 추가, 룩 페이지·룩 모달 모두 `data-affiliate="amazon"` + GA4 `affiliate_click` 추적 유지. 4:5(895×1120) 대표 이미지 `assets/img/look-luxe-pdrn-balm-sticks.jpg`는 Amazon 상품 사진 2장을 좌우 2단으로 합성, blurb에 Affiliate Disclosure 문장 포함. `build_seo.py` 재빌드로 `looks/*.html` 69개·`sitemap.xml` 81 URL·리포트 갱신, index의 68 표기 69로 업데이트.
- **2026-12-19 13차 개편 (루틴 빌더 접기·펼치기 · v=20261219c)**: 모바일에서 `GLASS SKIN ROUTINE BUILDER`가 `CREATOR PICKS`·`FASHION EDIT`를 밀어내던 세로 공간 문제를 해결 — 첫 로드에서는 헤더·고민 4칩·예산 2칩 아래 **1줄 요약 바**(`3 steps · AHA BHA Pore Toner Pad ($14) + … · Total $37.99`)와 **`View 3-step routine ↓`** 토글(`aria-expanded=false`)만 보이고 STEP 1·2·3 상세 카드(`.rb-details`→`.routine-steps`)·`SHOP ON AMAZON`·총액 비교는 `hidden`으로 접힘. 토글을 누르거나 고민·예산 칩을 클릭하면 자동 펼침(버튼 문구 `Hide 3-step routine ↑`, `aria-expanded=true`), 다시 누르면 접힘. 모바일 390×844에서 루틴 빌더 높이 **1,287px → 408px**(-879px)로 줄어 바로 아래 `CREATOR PICKS`가 화면에 들어옴. 캐시 버스팅 `20261219c`.
- **2026-12-19 12차 개편 (대량 20개 룩 확장 48 → 68 · v=20261219a)**: K-뷰티·크리에이터 12편(**Dr.Althea × Wonyoung**, **Torriden × CORTIS**, **Laneige Glaze Craze**, **COSRX RX Lab**, **HERA Black Cushion**, **TIRTIR Tinted Skin Glow Cushion**, **CLIO × 국가유산청 ALLDAY PROJECT**, **JUNGSAEMMOOL Nuder Cushion**, **INBORA**, **ANDA**, **Anua PDRN Capsule 100**, **dasique Cottagecore**) + K-드라마·K-팝 패션 8편(**Boyfriend on Demand Jisoo/Seo Mi-rae**, **Love in Disguise Seol In-ah/Kang Jae-hee**, **Queen of Tears Ep.2 Hong Hae-in**, **Can This Love Be Translated? Kim Seon-ho/Joo Ho-jin**, **Hearts2Hearts**, **LE SSERAFIM**, **Rosé new trick**, **IVE**) 추가. 전부 공식 유튜브 1080p 프레임 4:5 크롭(895×1120), 아이템 80개(원본·듀프·실측가·`matchScore`·`compareNote`·`checkedAt`, 립·블러셔 11개에 `swatchOriginal`/`swatchDupe`), Amazon(`tag=kim09f4-20`) 검색어 141개 실검색 1건 이상 확인. `build_seo.py`로 `/looks/*.html` 68개·`sitemap.xml` 80 URL 재생성, 캐시 버스팅 `20261219a`.
- **2026-12-18 11차 개편 (COLOR QUIZ + GLASS SKIN ROUTINE BUILDER)**: 상단 서브 내비를 정확히 **4칸** `ALL · K-BEAUTY · K-FASHION · COLOR QUIZ`로 맞추고(모바일 390px 1줄 4등분 그리드, 데스크톱 header-right에 `Color quiz` 추가), **`personal-color.html`** 신설 — 100% 브라우저 내부 동작(사진 서버 전송 없음 `Your photo stays in your browser — never uploaded or stored`)으로 ① 셀카 `<canvas>` 중앙 피부 타원 샘플링 → RGB→CIE Lab/HSV 변환(`L*`·`a*`·`b*`·Hue·Chroma) → Warm/Cool·Light/Deep·Clear/Muted 추정 ② 3문항 퀴즈(손목 혈관 · 골드/실버 · 햇빛 반응+립·모발 대비) 결합 → `Spring Warm`·`Summer Cool`·`Autumn Warm`·`Winter Cool` 결과 ③ 8색 팔레트 스와치·베스트/워스트 한 줄·K-뷰티 셰이드 코드(21W/21C 등) ④ Warm/Cool/Neutral undertone 태그로 매칭한 SEOUL EDIT 룩 3장(장원영·카리나·윈터·고윤정 등) + `SHOP DUPE`(Amazon `tag=kim09f4-20`) / `VIEW LOOK` 링크 + `Copy result` 버튼. `index.html`의 `BEAUTY EDIT` 바로 아래(JS 렌더)에 **`GLASS SKIN ROUTINE BUILDER`** 블록 추가 — 고민 4종(Pores & Texture · Redness & Sensitive · Acne Marks · Glass Glow Dryness) × 예산 2종(`Budget Dupes ≤ $45` · `Authentic K-Beauty Picks`) 선택 시 `Step 1 Toner Pad → Step 2 PDRN / Active Serum → Step 3 Barrier Cream / Mask` 3단계를 실제 K-뷰티(Medicube Zero Pore Pad 2.0 · Anua PDRN Capsule 100 Serum · Biodance Bio-Collagen Real Deep Mask · Dr.Althea 345 Relief Cream · Beauty of Joseon · COSRX · goodal 등)과 아마존 듀프로 뽑고 3단계 총액·절약률·아마존 `tag=kim09f4-20` 검증 링크(34개 검색어 전부 결과 1건 이상) 표시. `sitemap.xml`·`scripts/build_seo.py`에 `/personal-color.html` 추가(55 URL), 룩/가이드/법정 페이지 header·footer에 `Color quiz` 링크, `?vertical=beauty|fashion` 딥링크 지원. 캐시 버스팅 `20261218s`.
- **2026-12-18 10차 개편 (Fashion Chingu + SkinSort/Insider Beauty)**: 43개 룩 전 아이템 173개에 **`matchScore`**(`86% Silhouette Match`·`89% Formula Match`·`84% Shade Match`) · **`compareNote`**(`Same: … · Diff: …` 1줄) · **`checkedAt`**(`Checked Dec 2026`)를 추가하고, 모달·`/looks/{slug}.html` 아이템 카드를 **ORIGINAL / DUPE · SAVE n% 2컬럼 배지 비교**로 개편(비교 노트는 accent 좌측 라인, 확인일은 카드 하단 메타). 드라마 7편 + `Queen of Tears` 8개 룩에 실제 확인한 **`character`** 필드(Cha Mu-hee · Hong Hae-in · Kye Soo-jung · Lee Ga-kyung · Kang Hye-seong · Bang Min-ja · Jeong Min-yong · Kim Seok) 추가 — 모달 eyebrow `as 캐릭터`, 전용 페이지 `CHARACTER` 배지, `STYLE FROM THE SHOWS` 카드에 캐릭터명 표시, `?q=`·인라인 검색이 작품명·캐릭터명을 모두 히트. `build_seo.py`의 룩 페이지 비교표에 **Match 컬럼**(일치도 배지 + Same/Diff + 확인일) 추가, 메인 **DUPE TABLE** 8행에도 일치도 배지·확인일 표시. 캐시 버스팅 `20261218r`.
- **2026-12-18 9차 개편**: `BEAUTY EDIT` 첫 줄을 **K-팝 아이돌·배우 뷰티 컷 우선**으로 재배치 — Wonyoung(Innisfree) · Karina(Chanel) · Winter(Espoir) · ILLIT · MEOVV · Go Youn-jung 순, 장원영 카드 3개는 1·9·12번으로 분산, 일반 모델·제품 카드(`Top 4 Picks`·`Lip & Cheek`)는 맨 뒤로. `LOOKS` 배열에서 `vertical`=`beauty` & `section`≠`creator` 17개 카드의 순서만 이동(fashion·creator 상대 순서 유지), `build_seo.py`로 룩 번호·`sitemap.xml`·noscript 순서 재생성. 캐시 버스팅 `20261218q`.
- **2026-12-18 8차 개편**: 기본 ALL 화면 섹션 순서를 **`BEAUTY EDIT` → `CREATOR PICKS` → `FASHION EDIT`** 로 변경(뷰티 우선 진열). `EDIT_SECTIONS` 순서 교체, 히어로 리드 문구를 뷰티 우선으로 정리, 필터 바에서 `SKIN`·`UNDERTONE` 뷰티 필터를 `CELEBRITY` 바로 아래로 배치. 캐시 버스팅 `20261218p`.
- **2026-12-18 7차 개편**: 룩 **23개 → 43개** — 2026년 12월 최신 K-드라마 7편(**Doctor X: Mafia in White**·**Can This Love Be Translated?**·**100 Days of Deception**·**Good Partner 2**·**Tantara**·**GIFT**·**The Blue Road**), 미국 10~20대 K-팝·앰버서더 8편(**ILLIT**·**MEOVV**·**KiiiKiii**·**CORTIS**·**Wonyoung × UGG**·**Jisoo × ALO**·**V × Celine**·**Jennie × Ray-Ban**), K-뷰티·크리에이터 5편(**Medicube**·**Anua**·**Beauty of Joseon**·**Amuse**·**Minsco**) 추가. 전 항목 공식 YouTube 영상 oEmbed 실존 확인 + 해당 영상 프레임 4:5 크롭(895×1120), Amazon(`tag=kim09f4-20`)·YesStyle 검색 0건 없음 검증, 필터 칩·`STYLE FROM THE SHOWS`·`BROWSE BRANDS` 자동 반영, `build_seo.py`로 룩 페이지 43개·리포트·`sitemap.xml` 54 URL 재생성. 캐시 버스팅 `20261218m`.
- **2026-12-18 6차 개편**: 룩 **20개 → 23개** — **`CREATOR PICKS`** 섹션과 실제 K-뷰티 유튜버 3편(**PONY Syndrome · RISABAE · Hyojin Cho**)의 공식 YouTube 메이크업 영상 기반 룩 3개 추가. 기본 ALL 화면 `BEAUTY EDIT` 아래 `CREATOR PICKS` 레일(모바일 2.15열 / 데스크톱 3열 / `VIEW ALL →`), 아래에 **`STYLE FROM THE SHOWS`**(장면 카드 6개, 클릭 시 SHOW/SCENE 필터) · **`FIND BY ITEM`**(품목 칩 6개) · **`BROWSE BRANDS`**(브랜드 3열 격자 12개) 추가. 캐시 버스팅 `20261218k`.
- **2026-12-18 3차 개편**: 상단·필터 바에 **ALL / K-BEAUTY / K-FASHION** 수직축 탭 분리, 상세 모달 아이템마다 **SHOP ORIGINAL + SHOP DUPE** 버튼 나란히 배치(원본 Amazon 검색어 41개 전부 0건 없음 검증).
- **2026-12-18 5차 개편 (모바일·theworne 스타일)**: 기본 ALL 화면을 **FASHION EDIT / BEAUTY EDIT** 두 섹션으로 분리, 모바일(≤780px)은 1열 대형 카드를 폐지하고 **2.15열 가로 스와이프 트랙 + `VIEW ALL →` 토글**(확장 시 2열 그리드), 탭·필터·검색 적용 시 2열 그리드로 바로 표시. 카드 캡션은 모바일·데스크톱 모두 **2줄**(`연예인 | from $듀프` / `작품·장면 | SAVE n%`). ≤900px 필터 6줄은 **`FILTERS ⌄` 토글**(활성 필터 수 표시) 뒤로 접고 검색창과 한 줄에 배치. 히어로의 한소희(Look 01) 중복 사진을 제거하고 데스크톱은 3분할 썸네일 스트립·모바일은 숨김으로 컴팩트화(첫 화면 390×844에 FASHION EDIT 카드 노출). 캐시 버스팅 `20261218j`.
- **2026-12-18 4차 업그레이드**: 룩 **10개 → 20개**(K-뷰티 5 · K-패션 5 추가, Song Hye-kyo·Go Youn-jung·Jennie·Wonyoung·Winter·Karina·Suzy·Kim Ji-won), **`/copyright.html`(Image Rights & Takedown)** 신설·전 페이지 푸터 `Image Rights` 링크, 카드·모달 상단 **`$954 → $154 · SAVE 84%`** 절약률 표시, 아이템 행 `Original → Dupe · SAVE %` + 버튼 강화, 시인성(대비 #111/#555·터치 44px), **CELEBRITY · SHOW / SCENE 필터 라인**과 `celebrity`·`show`·`episode` 검색, 캐시 버스팅 `20261218i`.
- **2026-12-18 2차 고도화**: 피부타입·언더톤 필터, 듀프 비교표, 영문 가이드 4편, 실측 가격·공식 SNS 링크 반영.

## 로컬에서 보기

```bash
cd web/kfit-magazine
python3 -m http.server 8765
# 브라우저에서 http://localhost:8765/
```

## 이번에 추가된 것

### 1. 피부타입 & 퍼스널컬러 필터
- 필터 바에 **Skin type**(All / Dry·Dehydrated / Oily·Combo / Sensitive)과 **Undertone**(All / Warm / Cool / Neutral)을 추가했습니다.
- `LOOKS` 각 항목에 `skinTypes: ["dry","sensitive"]`, `undertones: ["warm","neutral"]` 메타가 붙어 있고, 기존 스타일·예산·검색 필터와 **AND 조합**으로 즉시 그리드가 다시 그려집니다.
- 카드 하단에 `Dry/Sensitive · Warm/Neutral` 형태로 노출되고, 상세 모달 상단에는 칩으로 표시됩니다.
- 필터 결과 수: Dry 6 · Oily 4 · Sensitive 5 · Warm 6 · Cool 5 · Neutral 7 (10개 중).

### 2. High-End vs. K-Beauty Dupe Comparison 표
- 메인 그리드 아래 `#compare` 섹션. 8행(립 2 · 스킨케어 3 · 선케어 1 · K-패션 2).
- 열: 카테고리 / 하이엔드 제품·가격 / K-뷰티 듀프·가격 / **What changes(성분·질감 차이)** / 절감률 / 구매 링크 + "Styled in Look NN".
- 데스크톱은 가로 스크롤 표(최소 980px), **760px 이하에서는 카드 스택**으로 전환됩니다(`data-label` 기반, CSS만으로 처리).
- 표 내용은 `assets/app.js`의 `COMPARISONS` 배열 한 곳에서 렌더링되고, 같은 수치가 가이드 4편에 **정적 HTML 표**로도 들어가 JS 없이 크롤링됩니다.

### 3. Editorial Guides (정적 페이지 4편 + 인덱스)
| 파일 | 내용 |
| --- | --- |
| `guides/korean-glass-skin-routine-under-50.html` | 글래스 스킨 4단계를 $47.94(듀프 세트)/$81(정품 세트)로. 단계별 교체품·실패 요인 3가지 |
| `guides/warm-vs-cool-undertone-korean-lip-tints.html` | 언더톤 판별 3가지 테스트, 21C/21N/23N 등 한국 셰이드 코드, 웜·쿨·뉴트럴별 틴트·쿠션·블러셔 |
| `guides/where-to-buy-k-beauty.html` | Olive Young Global / Amazon / YesStyle / StyleKorean / Stylevana / iHerb 비교, 셀러 확인법, 유통기한(제조일자) 확인 |
| `guides/high-end-vs-k-beauty-dupes.html` | 8쌍 전체 표 + 듀프가 실패하는 4가지 지점 + 정가로 사야 하는 경우 |
| `guides/index.html` | 가이드 목록(CollectionPage + ItemList) |

- 각 가이드에 `Article` JSON-LD(headline·datePublished·dateModified·author/publisher·mainEntityOfPage), `BreadcrumbList`, canonical·OG·twitter 메타, 관련 룩북·듀프표 내부링크, 제휴 고지 링크, 가격 확인일이 들어 있습니다.
- 메인 하단 `#guides` 섹션에 4장 카드, 헤더·푸터에서 `guides/` 진입.
- `sitemap.xml`에 가이드 5개 URL 추가(총 9개 URL), `robots.txt`는 그대로.

## 2026-12-18 4차 개편 — 20개 룩 · 저작권 · 절약률 · 인물/작품 필터

### 1. DB 확장 (10 → 20개 룩)
- **K-Beauty 5편**: `song-hye-kyo-ginseng-glow`(Sulwhasoo) · `go-youn-jung-clean-glow`(goodal) · `wonyoung-innisfree-glow`(Innisfree) · `winter-espoir-velvet`(espoir) · `karina-chanel-beauty-glow`(CHANEL Beauty, aespa 공식 비하인드).
- **K-Fashion 5편**: `jennie-chanel-25-cashmere`(CHANEL) · `wonyoung-miu-miu-select`(Miu Miu) · `karina-prada-holiday`(Prada) · `suzy-longines-office`(Longines) · `kim-jiwon-queen-of-tears-glam`(Bvlgari).
- 이미지 10장은 모두 해당 공식 YouTube 영상의 공식 썸네일(1280×720)을 받아 4:5(895×1120)로 크롭해 `assets/img/look-*.jpg`에 저장했습니다. 가짜 ID·깨진 이미지 없음.
- 아이템 40개(룩당 4개) 추가. 원본 가격은 브랜드·리테일러 페이지 `src` 기록, 듀프는 Amazon/YesStyle 검색 가격대 `src` 기록.
- **링크 검증**: 새 룩의 Amazon 검색어 71개 + 룩별 `shopQuery.amazon` 10개 = 81개 전부 결과 1건 이상(Playwright, amazon.com `tag=kim09f4-20`, Dec 2026). YesStyle 검색어는 `retailer: "yesstyle"` 듀프 9건 + `shopQuery.yesstyle` 10건 모두 US 로케일 1건 이상 확인. 기존 10개 룩에서 US 로케일 0건이던 YesStyle 검색어 5개(`wool coat`→`coat`, `wide leg pants`→`pants`, `turtleneck`→`knit`, `knit sweater`→`knit`, `trench coat`→`coat`)도 함께 교체했습니다.

### 2. 저작권 방어선 (`/copyright/`)
- `copyright/index.html` — **Image Rights & Takedown** (2026-12-25 `/copyright/`로 이전, 구 `copyright.html`은 `/copyright/` 리다이렉트 스텁): 공식 브랜드·방송·매거진의 공개 영상 스틸을 참조·비평 목적으로 인용, 독립 에디토리얼(셀럽·에이전시·브랜드·방송사와 제휴·후원·승인 관계 없음), 저작권·상표권은 각 권리자에게 귀속, 제휴 링크 고지(Amazon·AWIN·Rakuten), 권리자 요청 시 **신속히 검토·삭제** (처리 기한 약속 없음, ‘promptly review / as soon as possible’), `hello@unsegol.com`(제목 “Image Takedown”), `contact.html`·`affiliate-disclosure.html`·`privacy.html` 연결, OG·Twitter 카드·canonical `https://unsegol.com/copyright/`.
- `scripts/build_seo.py`의 `footer_html()`·`LEGAL_SLUGS`가 `copyright/` 링크와 사이트맵 URL을 생성해 전 페이지 푸터(`index.html`·정책·가이드·생성 페이지)와 `sitemap.xml`에 반영된다. `audit_canonicals()`의 `NO_CANONICAL_FILES`에 구 `copyright.html` 리다이렉트 스텁을 예외로 둔다.

### 3. 가격 비교 표시
- 5차 개편에서 카드 캡션을 2줄(`이름 | from $154` / `장면 | SAVE 84%`)로 압축하면서 원본가·타이틀·크레딧은 카드 위가 아니라 모달 안에서 보여 줍니다(같은 정보는 `.sr-only`로 카드에도 유지).
- 모달 상단: `$214 → $52.99 · SAVE 75%` 헤드라인 + Original/Dupe set 금액 + `You save …` 유지.
- 아이템 행마다 `Original $40 → Dupe $19.50 · SAVE 51%` 한 줄과 `SHOP ORIGINAL`(검정 테두리) / `SHOP DUPE`(검정 채움) 버튼, 최소 높이 44px.

### 4. 시인성 · 캐시 버스팅
- 텍스트 색 `--ink #111110`, `--ink-2 #2c2a27`, `--muted #55524d`, `--muted-2 #6f6b64`; 카드 캡션 이름 15px·`from $` 13px / 장면 12.5px·`SAVE %` 12px, 모바일은 이름 13px·`from $` 11px / 장면 10.5px·`SAVE %` 10.5px.
- 모바일(≤780px) 터치 영역: 필터 칩·탭·검색창·`FILTERS` 토글·버튼 모두 최소 44px 높이.
- `ASSET_V`·모든 HTML `?v=` = `20261218j`, `web/kfit-magazine/` 동기화.
- 1280×720 · 390×844 Playwright 검증: 카드 20장 이미지 전부 `complete && naturalWidth > 0`(히어로 스트립 3장 포함 23/23), 콘솔/페이지 오류 0건, 좌측 정렬선 x=48(데스크톱)·x=20(모바일) 유지, 가로 스크롤 0px, `copyright.html` 200 로드.

### 5. 인물·작품 검색 라인 (추가 요청 반영)
- `LOOKS` 20개 항목에 `celebrity`, `show`, `episode` 필드.
- 검색창 플레이스홀더 `Search a look, celebrity, show, episode or dupe…` — `celebrity`·`show`·`episode`·`title`·`items` 전체 실시간 검색.
- 툴바에 **CELEBRITY** 칩 15명(+All)과 **SHOW / SCENE** 칩 5개(+All: Airport Fashion · Queen of Tears · Dance Practice · Olive Young · Brand Campaign) 라인. 칩 값은 단어 경계 정규식으로 매칭해 `IVE`가 다른 이름에 걸리지 않게 처리. 좌측 `--gutter` 정렬선 유지.

## 2026-12-18 5차 개편 — theworne 스타일 2열 카드 · 접는 필터 · 컴팩트 히어로

- **섹션 분리(기본 ALL)**: `render()`는 필터·검색이 하나도 없으면 `#grid.is-sectioned`로 전환하고 `EDIT_SECTIONS`의 **FASHION EDIT**(K-Fashion 11개) · **BEAUTY EDIT**(K-Beauty 9개) 섹션을 그립니다. 각 섹션은 `섹션 제목 + 한 줄 부제 + VIEW ALL →` 헤더와 `.edit-track` 카드 트랙. 탭·칩·검색이 적용되면 섹션 없이 매칭 룩만 그리드로 표시합니다.
- **모바일(≤780px) 2.15열 스와이프 트랙**: `.edit-track`이 화면 가장자리까지 블리드되는 flex 가로 스크롤(`scroll-snap-type: x mandatory`, `scroll-padding-left: 20px`)로 바뀌고 카드 폭은 `calc((100vw - var(--gutter) - 10px) / 2.15)` ≈ 167px(390 뷰포트 기준). 오른쪽에 3번째 카드가 15px 보입니다. `VIEW ALL →`를 누르면 `.edit-section.is-expanded`가 되어 **2열 그리드**로 펼쳐지고 버튼은 `SHOW LESS`가 됩니다. 필터·검색 결과와 모바일 `K-FASHION`/`K-BEAUTY` 탭도 2열 그리드입니다.
- **2줄 카드 캡션**: 모든 카드가 `.card-row` 2줄 — 1줄 `이름`(괄호 그룹 제거: `Jennie (BLACKPINK)`→`Jennie`) + `from $154`, 2줄 `장면` + `SAVE 84%`(accent `#96382b`). 셀럽이 없는 룩 4개는 `CARD_LABELS`의 짧은 라벨(`Top 4 Picks` · `Winter Cafe Date` · `Trench & Scarf` · `Lip & Cheek`)을 씁니다. 룩 타이틀·원본가·크레딧은 `.sr-only`로 카드 안에 남고 모달에서 전체 표시합니다.
- **접는 필터(≤900px)**: `.toolbar-filters`는 기본 `display: none`, 검색창 옆 `#filters-toggle`(`FILTERS ⌄`, 활성 칩 수 `(1)` accent 표시, `aria-expanded`)을 누르면 `.toolbar.is-filters-open`으로 6줄(CELEBRITY·SHOW/SCENE·SKIN·UNDERTONE·BUDGET·STYLE)이 펼쳐집니다. 데스크톱(≥901px)은 토글 없이 기존처럼 항상 펼침.
- **컴팩트 히어로**: `.hero-lead`(한소희 Look 01 대형 사진) 삭제 → 데스크톱은 `.hero-strip` 3분할 썸네일(Song Hye-kyo · Jennie · Kim Ji-won, 4:5), 모바일은 `display: none`. 모바일 h1 27~34px·리드 2줄 클램프·버튼 44px — 390×844 첫 화면에 FASHION EDIT 첫 카드 2장(본문 하단 y≈757)이 들어옵니다.
- **검증**: 1280×720 데스크톱 x=48·`overflowX 0` / 390×844 모바일 x=20·`overflowX 0`·트랙 `scrollWidth 1982 > clientWidth 390`·잘린 캡션 0건·카드 이미지 20/20 로드·콘솔/페이지 오류 0건. 820×1180 태블릿에서도 필터 접힘·2열 트랙 확인.

## 2026-12-18 6차 개편 — CREATOR PICKS · STYLE FROM THE SHOWS · FIND BY ITEM · BROWSE BRANDS

- **룩 20 → 23개 · `CREATOR PICKS`**: `LOOKS`에 `section: "creator"`, `show: "Creator Video"`, `vertical: "beauty"` 룩 3개를 추가했습니다. 실제 공식 YouTube 영상과 설명란의 제품 리스트에서 제품 4개씩 선정(원본 + Amazon/YesStyle 듀프).
  - `pony-natural-goddess` — PONY Syndrome, *Natural Goddess* (YouTube `VomFLbzlOKY`, `@PONYMakeup`), 썸네일 `assets/img/look-creator-pony.jpg`.
  - `risabae-year-end-glow` — RISABAE, *Year-End Spotlight Makeup* (YouTube `G4XCwlSli5s`, `@RISABAE`), 썸네일 `assets/img/look-creator-risabae.jpg`.
  - `hyojin-cho-song-hye-kyo-glow` — Hyojin Cho, *Song Hye-kyo Glow Makeup* (YouTube `Qz7UoAOM7WU`, `@hyojin94517`), 썸네일 `assets/img/look-creator-hyojin.jpg`.
  - 썸네일 3장은 maxresdefault(1280×720)에서 4:5(895×1120) 크롭. 원본 12 · 듀프 12 · 룩별 `shopQuery` 6개 = 30개 검색어(Amazon 26 · YesStyle 4)를 모두 실검색해 결과 1건 이상 확인.
- **`CREATOR PICKS` 섹션**: `EDIT_SECTIONS`에 `key: "creator"` 추가 — 기본 ALL 화면에서 `BEAUTY EDIT` 바로 아래에 3개 카드 트랙(`VIEW ALL →` 동작, 모바일 2.15열 스와이프 / 데스크톱 3열). creator 룩은 `section !== "creator"` 필터로 FASHION/BEAUTY EDIT에서 제외해 중복 표시 없음.
- **`STYLE FROM THE SHOWS`**: `LOOKS.show`를 자동 집계해 카드 6개(Airport Fashion 2 · Queen of Tears 1 · Olive Young 3 · Brand Campaign 13 · Creator Video 3 · Dance Practice 1)를 장면 대표 이미지 + 룩 수로 표시. 클릭 시 다른 필터를 초기화하고 해당 SHOW/SCENE 필터를 적용한 뒤 `#looks`로 스크롤. 필터 칩에 `Creator Video` 추가.
- **`FIND BY ITEM`**: `ITEM_FILTERS`(Coats & Outerwear 7 · Bags 6 · Skincare 8 · Cushions 4 · Lip Tints 8 · Sunglasses & Jewelry 6)가 각 룩 아이템의 `role`·`original.name`을 읽어 매칭. 데스크톱은 줄바꿈 그리드, 모바일은 가로 스크롤. 칩을 누르면 해당 품목 룩만 표시(다시 누르면 해제).
- **`BROWSE BRANDS`**: `LOOKS` 정품/듀프 브랜드를 자동 집계(`Amazon`·`YesStyle`·`Vintage` 제외)해 상위 12개(`e.l.f. 14 · COS 8 · Chanel 6 · espoir · goodal · Innisfree · Miu Miu · Sulwhasoo · Maybelline …`)를 3열(모바일 2열) 보더 격자로 표시. 클릭 시 검색창에 브랜드명을 넣고 `state.brand` 정확 매칭(예: `COS`가 `cosmetics`를 잡지 않게)으로 해당 브랜드 룩만 표시.
- **검증**: 1280×720 · 390×844 — 좌측 정렬 `x=48` / `x=20`(섹션 타이틀 6개·첫 카드 동일), `overflowX 0`, 카드 이미지 23/23 로드(전체 이미지 32개 데스크톱 32/32), 콘솔·페이지 오류 0건. 모바일 `item-bar` 가로 스크롤(`scrollWidth 795 > clientWidth 390`), show 2열·brand 2열.

## 2026-12-18 SEO 빌드 — 룩별 정적 페이지 · 2026 리포트 · 사이트맵

- **`scripts/build_seo.py`**: `assets/app.js`의 `LOOKS`를 직접 읽어(노드 불필요) 다음을 자동 생성합니다. 멱등이라 룩이 추가될 때마다 다시 실행하면 됩니다.
  - `looks/{slug}.html` — 룩 43개 전용 정적 페이지(SEO `<title>` `"{celebrity} {show} Outfit & Makeup Dupes — Save {savePct}% | SEOUL EDIT"`, meta/OG/Twitter, `Product` + `ItemList` + `BreadcrumbList` JSON-LD, 4:5 대표 이미지, 공식 YouTube 임베드, Original vs Dupe 비교표, `SHOP ORIGINAL`/`SHOP DUPE` 제휴 버튼(`tag=kim09f4-20`), 관련 룩 링크, `Open Interactive Archive` 버튼).
  - `guides/most-worn-k-drama-beauty-brands.html` — 2026 브랜드 리포트(원본 브랜드 순위 · 듀프 브랜드 · 절약률 상위 · 인물/작품 집계 · 전체 룩 링크).
  - `sitemap.xml` — 메인 + 가이드 5편 + 인덱스 + 법정 4개 + `/looks/*.html` 43개 = 54 URL.
  - `index.html` `<noscript>` 목록(`SEO:LOOKS-NOSCRIPT` 마커 사이)을 룩 페이지 링크로 갱신.
- **메인 강화**: `index.html` `<title>`·`<meta description>`·`og:description`·`WebSite` JSON-LD(`SearchAction` → `/?q=`)에 `K-drama outfit finder`·`K-beauty dupes`·`Korean celebrity fashion`·`Olive Young alternatives`·`Save up to 99%` 반영. 모달에 `Permalink / Share` 링크, 룩 카드 그리드 하단 가이드 섹션에 리포트 카드 05 추가.
- **실행**: `python3 scripts/build_seo.py` (옵션 `--date YYYY-MM-DD`). 14:00 루틴에서 룩 추가 후 실행하도록 `scheduled-actions/✨-seoul-edit-화·금-업데이트-및-핀터레스트/action.md`에도 안내 추가.
- **검증(로컬 HTTP + Playwright)**: `/looks/k-idol-airport.html`(= Han So Hee 공항 룩, 2026-12-18 기준 실제 슬러그), `/looks/kim-jiwon-queen-of-tears-glam.html`, `/guides/most-worn-k-drama-beauty-brands.html` 등 — 이미지 로드 정상, 콘솔·페이지 오류 0, Amazon 링크 전부 `tag=kim09f4-20`, 모바일 `overflowX 0`. `/looks/han-so-hee-airport-coat.html` 슬러그는 데이터에 없어 생성되지 않음(실제 슬러그는 `k-idol-airport`).

## 폴더 구조

```
web/kfit-magazine/
├── index.html                 # 메인(컴팩트 히어로 · ALL/K-BEAUTY/K-FASHION 탭 · 접는 필터 6종 · BEAUTY EDIT → CREATOR PICKS → FASHION EDIT 섹션 · 듀프 비교표 · 가이드 섹션)
├── looks/{slug}.html          # 룩별 정적 SEO 페이지 43개 (scripts/build_seo.py가 자동 생성)
├── guides/                    # 영문 가이드 5편 + 인덱스
│   ├── index.html
│   ├── korean-glass-skin-routine-under-50.html
│   ├── warm-vs-cool-undertone-korean-lip-tints.html
│   ├── where-to-buy-k-beauty.html
│   ├── high-end-vs-k-beauty-dupes.html
│   └── most-worn-k-drama-beauty-brands.html
├── scripts/build_seo.py       # looks/*.html · 2026 리포트 · sitemap.xml · index noscript 자동 생성
├── affiliate-disclosure.html · privacy.html · contact.html
├── robots.txt · sitemap.xml
├── preview/                   # 검수 스크린샷(아래 표)
└── assets/
    ├── app.js                 # 룩북 10개(41개 아이템) + 듀프 8쌍 + 필터/모달/비교표 렌더링
    ├── style.css              # 에디토리얼 매거진 스타일(반응형 · 표→카드 스택)
    ├── fonts.css · fonts/     # Instrument Serif + DM Sans (셀프 호스팅 woff2)
    ├── favicon.svg
    └── img/look-*.jpg         # 공식 브랜드 캠페인·공식 유튜브 영상 스틸 10장 (895×1120, 4:5)
```

## 데이터 구조 (`assets/app.js`)

```js
{
  slug, title, vertical: "beauty"|"fashion",
  celebrity, show, episode,                          // 인물/작품·방송·장면 검색·필터용
  eyebrow, cat, tags[], styles[],
  skinTypes: ["dry"|"oily"|"sensitive"],
  undertones: ["warm"|"cool"|"neutral"],
  image, alt, credit, blurb,
  referenceLook: { platform, handle, caption, embedUrl, postUrl, instagram: { handle, name, url } },
  items: [{
    role,
    original: { brand, name, query, price, src },       // query = Amazon SHOP ORIGINAL 검색어(tag=kim09f4-20)
    dupe:     { brand, name, price, retailer, query, src }, // query = 제휴 검색어(SHOP DUPE)
    note,
    matchScore, compareNote, checkedAt                   // 10차: 일치도 배지 · Same/Diff 1줄 · 가격 확인일
  }]
}
```

- 룩(드라마·작품) 항목에는 `character`(배역명)가 붙습니다 — 모달·전용 페이지·검색(`matches()` 히어로) 히트.

- 총액·절감률은 JS가 자동 계산합니다. 가격만 고치면 카드·모달·히어로 통계에 모두 반영됩니다.
- 정적 자산 캐시 버스팅: HTML의 `style.css?v=20261218j` · `fonts.css?v=…` · `app.js?v=…`와 `app.js`의 `ASSET_V`(이미지 `?v=`)를 자산 변경 시 함께 올립니다.
- 히어로 이미지는 5차 개편에서 **3분할 썸네일 스트립**(Song Hye-kyo · Jennie · Kim Ji-won)으로 교체 — Look 01 한소희 사진이 히어로와 첫 카드에 연달아 두 번 나오던 중복을 없앴고, 모바일에서는 스트립을 숨깁니다.
- 히어로 `save-card`(현재 `$954 → $154 · 84%`)와 `<noscript>` 목록은 정적 HTML이라 **가격을 바꾸면 함께 손으로 고쳐야 합니다.**

## 실측 가격 (2026-12-18 확인)

가격은 모두 **USD 표시**, 확인 시점은 2026-12-18입니다. 원화 표기 상품은 표기 환율(≈₩1,400/$)로 환산했습니다.

### 브랜드/리테일러 페이지에서 직접 확인한 가격
| 제품 | 가격 | 출처 |
| --- | --- | --- |
| LOW CLASSIC Oversized Wool Tailored Coat | $306 | lowclassic.com, KRW 429,000 |
| Acne Studios Fringe Wool Scarf (Skinny) | $243 | acnestudios.com, KRW 340,000 |
| Stand Oil Chubby Bag | $85 | standoil.kr, KRW 119,000 |
| Theory Wool-Blend Wide-Leg Trousers | $320 | theoutnet.com, KRW 449,920 |
| Laneige Cream Skin Refiner 150 ml | $33.60 | stylekorean.com |
| CLIO Kill Cover Mesh Glow Cushion Set (본품+리필) | $27.70 | yesstyle.com (정가) |
| Laneige Glaze Craze Tinted Lip Serum | $24 | us.laneige.com |
| Matin Kim Suede Bomber Jacket | $213 | 29cm.co.kr, KRW 298,000 |
| COS Slim Ribbed Cotton Tank Top | $25 | cos.com |
| AGOLDE Low Slung Baggy Jeans | $292 | wconcept.co.kr, KRW 409,500 |
| Gentle Monster Lilit 01 | $269 | StockX 표기 정가 |
| New Balance 530 | $109.95 | zappos.com |
| Mardi Mercredi Cashmere Blend Cardigan (Argyle) | $118 | mardimercredi.com, KRW 165,000 |
| Mikimoto Akoya Pearl Stud Earrings, 18K | $820 | mikimotoamerica.com |
| Anua Heartleaf 77 Toner 250 ml | $23.00 (정가) | amazon.com, Anua 직판 |
| Beauty of Joseon Glow Deep Serum 30 ml | $17.00 | beautyofjoseon.com |
| Torriden Dive-In Cream 80 ml | $25.00 (정가) | yesstyle.com |
| COSRX Aloe Soothing Sun Cream 50 ml | $16.00 (정가) | yesstyle.com |
| CeraVe Moisturizing Cream 16 oz | $17.99 | amazon.com |
| The Ordinary Niacinamide 10% + Zinc 1% 30 ml | $6.00 | theordinary.com / Ulta |
| Maje Pleated Wool-Blend Mini Skirt | $265 | theoutnet.com, KRW 377,400 |
| TIRTIR Mask Fit Red Cushion | $25.00 (정가) | amazon.com, TIRTIR 직판 |
| Peripera Ink Mood Glowy Tint | $9.70 (정가) | yesstyle.com |
| Fear of God ESSENTIALS Classic Crewneck | $185 | ssense.com |
| MLB Unstructured Ball Cap | $36 | en.mlb-korea.com |
| 3CE Blur Water Tint | $17.10 (정가) | yesstyle.com |
| Dasique Blending Mood Cheek | $22.00 (정가) | yesstyle.com |
| e.l.f. Halo Glow Liquid Filter | $15 | elfcosmetics.com |
| e.l.f. Glow Reviver Lip Oil | $9 | elfcosmetics.com |
| Maybelline Lifter Gloss | $12.99 (정가) | amazon.com |
| COSRX Advanced Snail 96 Mucin Essence 100 ml | $25.00 (정가) | yesstyle.com |
| Charlotte Tilbury Matte Revolution | $37.00 | charlottetilbury.com |
| Estée Lauder Advanced Night Repair 30 ml | $90 | esteelauder.co.kr, KRW 132,000 |
| Dior Addict Lip Glow Oil | $40 | dior.com 미주 정가 |

### 마켓플레이스 검색 결과 기반(단일 상품 페이지 아님 — 사이트에도 "comparison estimate"로 표기)
- 듀프로 쓰인 Amazon·YesStyle 무브랜드/중소 브랜드 의류·액세서리 21건은 해당 키워드 검색 결과의 통상 가격대를 사용했습니다. `app.js` 각 아이템의 `src`에 `"Amazon/YesStyle search, Dec 2026 range"`로 표시돼 있습니다.
- 브랜드 정가를 개별 확인하지 못한 3건은 `"Korean brand retail, Dec 2026"`·`"brand retail US$..."`로 표기했습니다(LOW CLASSIC 트렌치, Matin Kim 트렌치 코트·크롭 시어링, Nothing Written 슬립).
- 프레스티지 3건(Drunk Elephant Protini $72, Supergoop Unseen $38, Sulwhasoo FCAS $88)은 브랜드·리테일러 페이지에서 확인한 정가입니다.

> **재확인 필요**: Amazon/YesStyle 가격은 프로모션에 따라 며칠 단위로 바뀝니다. 실제 제휴 링크를 걸기 전에 `app.js`의 `src` 메모를 기준으로 한 번 더 확인하고, `PRICE_CHECKED` 상수와 각 페이지의 "checked … 2026" 문구를 갱신하세요.

## 제휴 링크 (Amazon · Stylevana AWIN 적용 · YesStyle 대기)

`assets/app.js` 상단 한 곳에서 관리합니다.

```js
const AFFILIATE = {
  amazonLive: true,          // Amazon: 태그 발급됨 → 클릭이 실제 제휴 URL로 이동
  amazonTag: "kim09f4-20",   // Amazon Associates 태그
  awinAffid: "3192348",      // AWIN 게시자 ID
  awinMid: "63156",          // YesStyle(AWIN) 광고주 ID — 승인 대기
  yesstyleLive: false,       // YesStyle 미승인 → 일반 검색으로 열림
  stylevanaMid: "90791",     // Stylevana(AWIN) 광고주 ID
  stylevanaLive: true        // 2026-12-21 승인 → cread.php 딥링크
};
```

- **Amazon(적용됨)**: `https://www.amazon.com/s?k=<검색어>&tag=kim09f4-20` — 새 탭(`target="_blank" rel="noopener noreferrer nofollow sponsored"`)으로 열립니다.
- **Stylevana(2026-12-21 승인·적용)**: `https://www.awin1.com/cread.php?awinmid=90791&awinaffid=3192348&ued=<https://www.stylevana.com/en_US/catalogsearch/result/?q=<검색어>>` — 미국만·5%·60일 쿠키. SHOP ORIGINAL은 아이템의 `original.retailer: "stylevana"`가 있으면 Stylevana로 가고(아마존 US 매칭 불가/부정확 K-뷰티 17건), 듀프는 `dupe.retailer: "stylevana"`(기존 YesStyle 듀프에서 전환). 뷰티 룩은 하단 세트 버튼이 `Shop K-beauty on Stylevana`(`shopQuery.stylvana` 또는 `shopQuery.yesstyle`), K-뷰티 브랜드 허브에는 `Shop {brand} on Stylevana` 버튼이 붙습니다.
- **YesStyle(대기)**: `yesstyleLive: false`인 동안에는 `https://www.yesstyle.com/en/list.html?q=<검색어>` 일반 검색으로 열립니다. AWIN에서 승인되면 `yesstyleLive: true`로 바꾸면 그때부터 `cread.php` 딥링크로 전환됩니다.
- 검색어는 아이템별 `dupe.query`·`original.query`(없으면 `브랜드 + 제품명`)로 만들어지고, 룩 상세 모달 하단의 세트 버튼은 룩별 `shopQuery: { amazon, yesstyle, stylevana }`를 씁니다(없으면 `look.title`).
- **Stylevana 검색도 단어를 엄격하게 매칭**합니다(`amuse powder velvet tint` → 0건). `retailer: "stylevana"`를 붙일 때는 반드시 실제 검색 결과를 확인하세요(2026-12-21 기준 Torriden·Aphrona·Too Cool for School·Lilybyred·Amuse Powder Velvet는 미취급).
- **YesStyle 검색은 상품명 단어를 매우 문자 그대로 매칭**합니다(예: `oversized wool blend long coat` → 0건, `wool coat` → 6건). 2026-12-18 KR 기준으로 모든 YesStyle `query`/`shopQuery.yesstyle`을 실제 결과 1건 이상(대부분 5건 이상) 나오는 짧은 키워드로 검증해 교체했습니다. 검색어를 수정할 때는 반드시 YesStyle에서 직접 검색해 결과 수를 확인하세요.
- `sponsored` 속성은 실제 추적 ID가 붙은 링크에만 들어갑니다(Amazon만 해당).
- 아마존 어소시에이트 필수 문구는 푸터·`affiliate-disclosure.html`·모달 하단에 들어 있습니다.
- `preview/affiliate-preview.png`(검색어 프리뷰 토스트)는 자리표시자 시절 캡처입니다. 지금은 Amazon 버튼이 실제로 아마존으로 이동하고, YesStyle 버튼은 안내 토스트 없이 일반 검색으로 바로 열립니다.

## Reference look · Official SNS (상세 모달)

20개 룩 모두 공식 YouTube 영상(임베드)을 표시합니다. 1~10번 룩은 **공식 Instagram 계정 링크**(`View on Instagram →`, 모달 헤더의 `@handle` 배지)도 함께 표시하며, Instagram 계정 URL은 2026-12-18 `web_search`로 실존(공식·인증) 확인했습니다. 11~20번 룩은 공식 YouTube 채널만 연결합니다(Instagram 핸들은 별도 확인 전이라 비워 둠).

| 룩 | YouTube (임베드) | Instagram (공식 계정) |
| --- | --- | --- |
| 01 K-Idol Airport | `@musinsa_japan` (MUSINSA STANDARD WOMAN with Han So Hee) | `@musinsa_standard_woman` |
| 02 Glass Skin & Dewy Lip | `@LANEIGE_US` (Cream Skin with Jin) | `@laneige_us` |
| 03 Seoul Street Minimalist | `@MATINKIM-is2dm` (Matin Kim × Ningning) | `@matinkim_magazine` |
| 04 K-Drama Cardigan & Pearl | `@JOYURI_offcl` (Mardi Mercredi — Jo Yuri) | `@mardi_mercredi_official` |
| 05 Olive Young Routine | `@COSRXcosmetic` | `@cosrx` |
| 06 Winter Cafe Date | `@terminal27` (Acne Studios — Fluid Ensembles) | `@acnestudios` |
| 07 Clean Girl Makeup | `@CLIO_official` | `@clio_official` |
| 08 Dance Practice | IVE (HEYA dance practice) | `@ivestarship` |
| 09 Trench & Scarf | `@Burberry` | `@burberry` |
| 10 Lip & Cheek Gradient | `@3ce_official` | `@3ce_official` |
| 11 Song Hye-kyo Ginseng Glow | `@SulwhasooIndonesia` (First Care Activating Serum, `SAmnKmuEDpA`) | — |
| 12 Go Youn-jung Clean Glow | `@goodal_official` (Houttuynia Cordata film, `zW50nJg-o6I`) | — |
| 13 Wonyoung Innisfree Glow | `@innisfreeofficial` (Vita C 7-Day Tone-Up Serum, `B7Z7wOqfAwI`) | — |
| 14 Winter Espoir Velvet | `@eSpoirstory` (Be Velvet foundation, `zZBRns8gjRs`) | — |
| 15 Karina Chanel Beauty | `@aespa` (KARINA CHANEL BEAUTY Behind, `u97m7gNgBM0`) | — |
| 16 Jennie Chanel 25 | `@CHANEL` (CHANEL 25 Handbag Campaign, `lXWJ6xY14x0`) | — |
| 17 Wonyoung Miu Miu Select | `@miumiu` (Miu Miu Select, `yAmEoSgFi7k`) | — |
| 18 Karina Prada Holiday | `@Prada` (Prada Holiday: Karina’s Gingerbread Cookies, `TFM9oZbCBvU`) | — |
| 19 Suzy Longines Office | `@longineswatches` (LONGINES CONQUEST 2024 - SUZY, `_YD73BwkFWE`) | — |
| 20 Kim Ji-won Queen of Tears Glam | `@bvlgariofficial` (Divas’ Dream holiday film, `AcWL4DSNzTE`) | — |

- 모달이 열리면(룩 카드 클릭 시) 공식 YouTube iframe이 **자동으로 즉시 로드**됩니다 — `Load official post` 대기 버튼 없음. 인스타그램 `postUrl`이 있는 룩은 `blockquote`+공식 `embed.js` 후 실패 시 슬롯 카드로 복귀.
- 모달 레이아웃: 패널 `min(1040px, 92vw)`, 좌 36%(4:5 비율·sticky·max-height 480px) : 우 64% 본문. 작은 노트북(1280~1366px)에서도 좌우 잘림 없음.
- 모바일 필터 바(`max-width: 900px` 이하): `.toolbar`는 `position: static`으로 페이지와 함께 스크롤되어 사라지고, 상단 헤더의 `ALL / K-BEAUTY / K-FASHION` 탭 1벌만 남깁니다(필터 바 안 `.v-switch`는 `display: none`). 5차 개편부터 검색창 + `FILTERS ⌄` 토글 1줄만 보이고 6줄 칩은 기본 접힘입니다. `.toolbar-inner`는 `padding-inline: var(--gutter)`(780px 이하 20px)로 검색창 돋보기·필터 라벨·카드가 같은 좌우 여백선에 맞습니다. 데스크톱(901px 이상)은 기존 sticky 필터 바 + `.v-switch` + 항상 펼친 필터 그대로입니다.
- Instagram은 게시물 코드가 아니라 **브랜드 공식 계정** 링크로 연결합니다(`referenceLook.instagram.url`). 실제 공식 게시물 URL을 확인하면 `postUrl`·`embedUrl`을 채워 임베드로 바꿀 수 있습니다.

## 검수 스크린샷 (Playwright Chromium, 2026-12-18)

데스크톱 1440×1000 · 모바일 390×844(iPhone 2x). 콘솔 오류 0건, 페이지 오류 0건.

| 파일 | 내용 |
| --- | --- |
| `v3-desktop.png` · `v3-desktop-full.png` | 5차 개편 1280×720 첫 화면(3분할 히어로 스트립) / 전체(섹션 2개 + 20개 룩) |
| `v3-mobile.png` | 5차 개편 390×844 첫 화면 — 컴팩트 히어로 + `FILTERS ⌄` + FASHION EDIT 2.15열 카드 |
| `v3-mobile-filters-open.png` · `v3-mobile-filtered.png` | 필터 펼침(6줄·활성 수 `(1)`) / 필터 적용 2열 결과 |
| `v3-mobile-expanded.png` · `v3-mobile-tab-fashion.png` | `VIEW ALL` 펼친 2열 그리드 / K-FASHION 탭 2열 그리드 |
| `v2-desktop.png` · `v2-desktop-full.png` | 4차 개편 1280×720 첫 화면 / 전체(20개 룩) |
| `v2-mobile.png` | 4차 개편 390×844 첫 화면 |
| `v2-grid-desktop.png` · `v2-mobile-toolbar.png` · `v2-mobile-grid.png` | 20개 룩 그리드 · 모바일 필터(CELEBRITY/SHOW-SCENE 44px 칩) |
| `v2-modal-desktop.png` · `v2-modal-mobile.png` · `v2-modal-items.png` | 신규 룩 모달 상단 절약률 · 아이템 `Original → Dupe · SAVE %` · 버튼 |
| `v2-copyright.png` | `/copyright.html` |
| `desktop.png` · `desktop-full.png` | 데스크톱 첫 화면 / 전체 페이지 |
| `redesign-hero-1366.png` · `redesign-hero-1440.png` · `redesign-hero-1280.png` | 1366×768 · 1440×900 · 1280×720 첫 화면(히어로 + 필터 바 + 룩북 상단) |
| `desktop-grid.png` | 룩북 그리드 |
| `compare.png` · `compare-mobile.png` | 듀프 비교표 데스크톱 / 모바일 카드 스택 |
| `filter-skin.png` | Skin type = Dry 필터 적용(6개 룩) |
| `filter-undertone.png` | Undertone = Cool 필터 적용(5개 룩) |
| `guides.png` · `guides-mobile.png` | 메인 Editorial Guides 섹션 |
| `guides-index.png` | `guides/index.html` |
| `guide-glass-skin.png` · `guide-glass-skin-full.png` | 가이드 ① |
| `guide-undertone.png` · `guide-where-to-buy.png` · `guide-dupes.png` | 가이드 ②③④ |
| `detail-modal.png` · `detail-items.png` | 상세 모달 / 아이템 분해 |
| `detail-reference.png` | 공식 SNS 슬롯(미연결 룩) |
| `detail-reference-live.png` · `detail-reference-embed.png` | 연결된 룩의 로드 버튼 / 실제 YouTube 임베드 |
| `affiliate-preview.png` | 제휴 링크 클릭 시 검색어 프리뷰 토스트(자리표시자 시절 캡처) |
| `mobile.png` · `mobile-full.png` · `mobile-filters.png` | 모바일 메인 / 전체 / 필터 바 |
| `mobile-toolbar-scroll.png` · `mobile-scrolled-clean.png` | 390×844 히어로 끝 지점(필터 바 1벌 + 20px 여백) / 더 스크롤해 필터 바가 지나간 상태 |
| `tablet-toolbar.png` | 850×1000(900px 이하) 필터 바 static + 중복 탭 숨김 |
| `mobile-detail.png` · `mobile-detail-items.png` · `mobile-detail-reference.png` | 모바일 모달 |
| `mobile-guide.png` | 모바일 가이드 페이지 |
| `affiliate-disclosure.png` · `privacy.png` · `contact.png` | 정책 페이지(이전 캡처) |

재생성: `LD_LIBRARY_PATH=/workspace/tmp/chromelibs/libs/usr/lib/x86_64-linux-gnu python3 tools/kfit_shots.py`
(스크립트는 `tools/kfit_shots.py`, 결과는 `preview/`에 덮어씀)

## 배포 전 체크리스트

1. **제휴 태그 삽입**: Amazon은 `amazonTag: "kim09f4-20"`로 적용 완료. YesStyle(AWIN)은 mid/affid 발급 후 `awinMid`·`awinAffid`를 채우고 `yesstyleLive: true`로 전환.
2. **가격 재확인**: 위 표의 `src` 기준으로 한 번 더 확인 후 `PRICE_CHECKED`·각 페이지 날짜 갱신.
3. **도메인 연결**: `unsegol.com`은 현재 Cloudflare 도메인 + Vercel에 직접 배포된 상태(운세골). 새 사이트를 GitHub Pages/Vercel에 올린 뒤 DNS만 교체하면 기존 사이트는 건드리지 않고 전환됩니다.
4. **검색 등록**: `sitemap.xml`(9 URL)·`robots.txt` 그대로 사용. Google Search Console·Bing 제출, 가이드 4편 색인 요청.
5. **이미지 고지**: 화보는 모두 브랜드·채널의 공식 캠페인 영상 스틸에서 4:5로 크롭해 `assets/img/`에 로컬 저장했고, 카드마다 `Still: …` 크레딧과 원본 영상 링크(모달의 공식 임베드)를 붙였습니다. AI 생성 이미지는 쓰지 않습니다.

## 알려진 한계 / 판단이 필요한 부분

- **시장별 가격·배송 조건**은 미국 기준입니다. 영국·호주·캐나다 타겟이면 통화·배송 문구를 바꿔야 합니다.
- 듀프 비교표의 프레스티지 4건(Protini, Unseen, FCAS, Dior Lip Glow)은 브랜드·리테일러 페이지의 정가를 썼고, 캡처는 남기지 않았습니다.
- 상세는 여전히 모달 방식입니다. 룩별 개별 URL이 필요하면 `look/{slug}/index.html` 정적 빌드 단계가 추가로 필요합니다(현재 `#look-슬러그` 해시 + 가이드에서 딥링크).
- 레퍼런스 영상 20건은 모두 공식 채널 영상으로 연결했습니다(1~10: MUSINSA Japan·Laneige US·Matin Kim·JO YURI·COSRX·Terminal 27(Acne Studios)·CLIO·IVE·Burberry·3CE / 11~20: Sulwhasoo Indonesia·goodal·INNISFREE·espoir·aespa·CHANEL·Miu Miu·Prada·Longines·Bvlgari). 이미지는 각 영상의 공식 썸네일(영상 스틸)에서 4:5로 크롭했으므로, 원본 영상이 내려가면 이미지와 임베드가 함께 무효가 됩니다.
- 11~20번 룩 이미지 일부(Jennie CHANEL 25·Karina Prada·Karina CHANEL Beauty 등)는 썸네일에서 400~560px 폭을 잘라 895×1120으로 확대했으므로 원본 576×720 크롭보다 약간 부드럽습니다.
- YesStyle 검색 결과 수는 로케일(US/KR)에 따라 크게 달라집니다(예: `cardigan` KR 131건 vs US 2건). 4차 검증은 영어권 방문자 기준인 US 로케일로 했습니다.
- 뉴스레터·댓글·계정 기능은 없습니다(제휴 심사에 필요한 최소 구성).
- 표시 브랜드명은 **SEOUL EDIT**, 도메인·메일 주소는 `unsegol.com`·`hello@unsegol.com` 그대로입니다(브랜드와 도메인이 다르므로 나중에 도메인을 바꿀지 판단이 필요합니다). 이름을 또 바꾸려면 HTML 9개의 `<title>`·OG·JSON-LD·`.masthead`·푸터와 `favicon.svg`의 머리글자를 함께 고치세요.
