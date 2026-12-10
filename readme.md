# Free BA II Plus Calculator for FRM (Netlify + Firebase Edition)

A complete, zero-build frontend **TI BA II Plus & BA II Plus Professional** financial calculator web app & PWA, ready to deploy to **Netlify** in seconds with optional **Firebase Auth + Cloud Firestore** persistence.

## Features Included
- **Time Value of Money (TVM):** `N`, `I/Y`, `PV`, `PMT`, `FV`, `P/Y`, `C/Y`, `xP/Y`, `BGN/END`, `CLR TVM`
- **Amortization (`2ND AMORT`):** `P1`, `P2`, `BAL`, `PRN`, `INT` (including `BGN` mode)
- **Cash Flows (`CF`, `NPV`, `IRR`):** `CFo`, `C01..C99`, `F01..F99`, `DEL`/`INS`, `NPV`, **Professional extras** (`NFV`, `PB`, `DPB`, `MOD` with `RI`)
- **Bond Valuation (`2ND BOND`):** `SDT`, `CPN`, `RDT`, `RV`, `ACT`/`360`, `2/Y`/`1/Y`, `YLD`, `PRI`, `AI` (Accrued Interest), and `DUR` (Modified Duration)
- **Depreciation (`2ND DEPR`):** `SL`, `SLF`, `SYD`, `DB`, `DBX`
- **Date (`2ND DATE`):** `DT1`, `DT2`, `DBD`, `ACT`/`360`, US (`MM.DDYY`) & EUR (`DD.MMYY`)
- **Interest Conversion (`2ND ICONV`):** `NOM`, `EFF`, `C/Y`
- **Profit Margin (`2ND PROFIT`):** `CST`, `SEL`, `MAR`
- **Percent Change / CAGR (`2ND Δ%`):** `OLD`, `NEW`, `%CH`, `#PD`
- **Break-Even (`2ND BRKEVN`):** `FC`, `VC`, `P`, `PFT`, `Q`
- **Data & Statistics (`2ND DATA`, `2ND STAT`):** `1-V`, `LIN`, `Ln`, `EXP`, `PWR`, `n`, `x̄`, `Sx`, `σx`, `ȳ`, `Sy`, `σy`, `a`, `b`, `r`, `X'`, `Y'`, sums
- **Memory & Settings:** `STO`/`RCL` (`M0`–`M9`), `STO + - × ÷`, `FORMAT` (`DEC 0-9`, `DEG`/`RAD`, `US`/`EUR`, `Chn`/`AOS`), `K` constant, `ROUND`, `ANS`, `RAND`, `HYP`, `INV`, `nPr`, `nCr`, `x!`, `RESET`
- **PWA Offline Support:** `manifest.webmanifest`, `sw.js`, and app icons
- **Firebase Cloud Sync:** Frontend Auth (Google, Email/Password, Guest Anonymous) + Firestore saving/loading of named FRM workspaces & state

---

## 1. Deploy to Netlify (Easiest Method)
1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop `ba2-calculator-netlify.zip` (or the extracted folder).
3. Your site is live immediately with HTTPS and PWA installability!

## 2. Enable Firebase Cloud Sync (Optional — Works Locally Without It)
1. Go to [https://console.firebase.google.com](https://console.firebase.google.com) and create a project.
2. **Authentication:** Enable *Google*, *Email/Password*, and/or *Anonymous* under *Sign-in method*.
   - Add your Netlify domain (`your-site.netlify.app`) under *Authentication -> Settings -> Authorized domains*.
3. **Cloud Firestore:** Create a database and paste the contents of `firestore.rules` into the *Rules* tab.
4. **Web App Config:** Copy `firebaseConfig` from *Project Settings -> Your apps*.
   - Either paste it directly inside the app (`Menu ≡ -> Cloud Sync -> Configure Firebase Keys`) OR edit `js/firebase-config.js` before uploading to Netlify.
