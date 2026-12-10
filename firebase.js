<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <meta name="theme-color" content="#4d4d4d" />
  <meta name="description" content="Free BA II Plus Calculator for FRM & CFA — Full TI BA II Plus & Professional financial calculator with TVM, Cash Flows, Bond, Amort, Stats, Depreciation, and Firebase Cloud Sync." />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <meta name="apple-mobile-web-app-title" content="BA II Plus FRM" />

  <title>BA II Plus Financial Calculator — Free BA II Plus Calculator for FRM</title>

  <link rel="manifest" href="/manifest.webmanifest" />
  <link rel="icon" type="image/svg+xml" href="/icons/icon.svg" />
  <link rel="apple-touch-icon" href="/icons/icon-192.png" />
  <link rel="stylesheet" href="/css/styles.css" />
</head>
<body>
  <div class="app-shell">
    <!-- Main Calculator Body -->
    <main class="calc-chassis" role="application" aria-label="BA II Plus Financial Calculator">
      <!-- Short FRM Badge Header -->
      <header class="brand-strip">
        <span class="brand-title">Free BA II Plus Calculator for FRM</span>
        <div class="brand-actions">
          <button type="button" id="cloudBadgeBtn" class="cloud-pill" title="Cloud Sync &amp; Saved Data">
            <span class="status-dot" id="cloudDot"></span>
            <span id="cloudPillText">Local</span>
          </button>
          <button type="button" id="frmSetupBtn" class="frm-pill" title="Set DEC=4, P/Y=1, AOS for FRM Exam">FRM Setup</button>
        </div>
      </header>

      <!-- Top Indicator Bar + LCD -->
      <section class="lcd-bezel" aria-live="polite">
        <div class="lcd-indicators">
          <span class="ind" data-ind="second">2ND</span>
          <span class="ind" data-ind="inv">INV</span>
          <span class="ind" data-ind="hyp">HYP</span>
          <span class="ind" data-ind="compute">COMPUTE</span>
          <span class="ind" data-ind="enter">ENTER</span>
          <span class="ind" data-ind="set">SET</span>
          <span class="ind" data-ind="arrows">&#8593;&#8595;</span>
          <span class="ind" data-ind="del">DEL</span>
          <span class="ind" data-ind="ins">INS</span>
          <span class="ind" data-ind="bgn">BGN</span>
          <span class="ind" data-ind="rad">RAD</span>
          <span class="ind" data-ind="aos">AOS</span>
          <span class="ind" data-ind="sto">STO</span>
          <span class="ind" data-ind="rcl">RCL</span>
          <span class="ind ind-right" data-ind="backspace">&#9668;</span>
        </div>
        <div class="lcd-screen">
          <div class="lcd-label" id="lcdLabel"></div>
          <div class="lcd-value" id="lcdValue">0.0000</div>
        </div>
      </section>

      <!-- Keypad (9 rows x 5 cols matching BA II Plus layout) -->
      <section class="keypad" id="keypad">
        <!-- Row 1 -->
        <div class="key-cell">
          <span class="sec-label">QUIT</span>
          <button type="button" class="key key-dark" data-key="CPT">CPT</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">SET</span>
          <button type="button" class="key key-dark" data-key="ENTER">ENTER</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">DEL</span>
          <button type="button" class="key key-dark" data-key="UP" aria-label="Up">&#8593;</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">INS</span>
          <button type="button" class="key key-dark" data-key="DOWN" aria-label="Down">&#8595;</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">&nbsp;</span>
          <button type="button" class="key key-dark" id="menuBtn" data-action="MENU" aria-label="Open Menu">&#9776;</button>
        </div>

        <!-- Row 2 -->
        <div class="key-cell">
          <span class="sec-label">&nbsp;</span>
          <button type="button" class="key key-gold" data-key="2ND">2ND</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">&nbsp;</span>
          <button type="button" class="key key-dark" data-key="CF">CF</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">&nbsp;</span>
          <button type="button" class="key key-dark" data-key="NPV">NPV</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">&nbsp;</span>
          <button type="button" class="key key-dark" data-key="IRR">IRR</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">&nbsp;</span>
          <button type="button" class="key key-dark" data-key="BACK" aria-label="Backspace">&#8594;</button>
        </div>

        <!-- Row 3: TVM -->
        <div class="key-cell">
          <span class="sec-label">xP/Y</span>
          <button type="button" class="key key-light" data-key="N">N</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">P/Y</span>
          <button type="button" class="key key-light" data-key="IY">I/Y</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">AMORT</span>
          <button type="button" class="key key-light" data-key="PV">PV</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">BGN</span>
          <button type="button" class="key key-light" data-key="PMT">PMT</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">CLR TVM</span>
          <button type="button" class="key key-light" data-key="FV">FV</button>
        </div>

        <!-- Row 4 -->
        <div class="key-cell">
          <span class="sec-label">K</span>
          <button type="button" class="key key-dark" data-key="%">%</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">&nbsp;</span>
          <button type="button" class="key key-dark" data-key="SQRT">&#8730;<i>x</i></button>
        </div>
        <div class="key-cell">
          <span class="sec-label">&nbsp;</span>
          <button type="button" class="key key-dark" data-key="X2"><i>x</i>&#178;</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">&nbsp;</span>
          <button type="button" class="key key-dark" data-key="INVX">1/<i>x</i></button>
        </div>
        <div class="key-cell">
          <span class="sec-label">RAND</span>
          <button type="button" class="key key-dark" data-key="/">&#247;</button>
        </div>

        <!-- Row 5 -->
        <div class="key-cell">
          <span class="sec-label">HYP</span>
          <button type="button" class="key key-dark" data-key="INV">INV</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">SIN</span>
          <button type="button" class="key key-dark" data-key="(">(</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">COS</span>
          <button type="button" class="key key-dark" data-key=")">)</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">TAN</span>
          <button type="button" class="key key-dark" data-key="YX"><i>y</i><sup><i>x</i></sup></button>
        </div>
        <div class="key-cell">
          <span class="sec-label"><i>x</i>!</span>
          <button type="button" class="key key-dark" data-key="*">&times;</button>
        </div>

        <!-- Row 6 -->
        <div class="key-cell">
          <span class="sec-label"><i>e</i><sup><i>x</i></sup></span>
          <button type="button" class="key key-dark" data-key="LN">LN</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">DATA</span>
          <button type="button" class="key key-light" data-key="7">7</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">STAT</span>
          <button type="button" class="key key-light" data-key="8">8</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">BOND</span>
          <button type="button" class="key key-light" data-key="9">9</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">nPr</span>
          <button type="button" class="key key-dark" data-key="-">&#8722;</button>
        </div>

        <!-- Row 7 -->
        <div class="key-cell">
          <span class="sec-label">ROUND</span>
          <button type="button" class="key key-dark" data-key="STO">STO</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">DEPR</span>
          <button type="button" class="key key-light" data-key="4">4</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">&#916;%</span>
          <button type="button" class="key key-light" data-key="5">5</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">BRKEVN</span>
          <button type="button" class="key key-light" data-key="6">6</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">nCr</span>
          <button type="button" class="key key-dark" data-key="+">+</button>
        </div>

        <!-- Row 8 -->
        <div class="key-cell">
          <span class="sec-label">&nbsp;</span>
          <button type="button" class="key key-dark" data-key="RCL">RCL</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">DATE</span>
          <button type="button" class="key key-light" data-key="1">1</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">ICONV</span>
          <button type="button" class="key key-light" data-key="2">2</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">PROFIT</span>
          <button type="button" class="key key-light" data-key="3">3</button>
        </div>
        <div class="key-cell key-cell-tall">
          <span class="sec-label">ANS</span>
          <button type="button" class="key key-dark key-tall" data-key="=">=</button>
        </div>

        <!-- Row 9 -->
        <div class="key-cell">
          <span class="sec-label">CLR WORK</span>
          <button type="button" class="key key-dark" data-key="CE">CE|C</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">MEM</span>
          <button type="button" class="key key-light" data-key="0">0</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">FORMAT</span>
          <button type="button" class="key key-light" data-key=".">.</button>
        </div>
        <div class="key-cell">
          <span class="sec-label">RESET</span>
          <button type="button" class="key key-light" data-key="+/-">+/&#8722;</button>
        </div>
      </section>
    </main>

    <!-- Slide-over Drawer / Desktop Side Panel -->
    <aside class="drawer" id="menuDrawer" aria-hidden="true">
      <div class="drawer-header">
        <div>
          <h2>BA II Plus Studio</h2>
          <p class="drawer-sub">Free BA II Plus Calculator for FRM</p>
        </div>
        <button type="button" class="close-drawer" id="closeDrawerBtn" aria-label="Close Menu">&times;</button>
      </div>

      <nav class="drawer-tabs" role="tablist">
        <button type="button" class="tab-btn active" data-tab="cloud">Cloud Sync</button>
        <button type="button" class="tab-btn" data-tab="tape">History</button>
        <button type="button" class="tab-btn" data-tab="frm">FRM Guide</button>
      </nav>

      <div class="drawer-body">
        <!-- CLOUD SYNC TAB -->
        <section class="tab-panel active" id="tab-cloud">
          <div class="card">
            <div class="card-row">
              <strong>Firebase Cloud Status</strong>
              <span id="fbStatusBadge" class="badge badge-warn">Local Only</span>
            </div>
            <p class="muted" id="fbStatusDesc">
              Your calculator auto-saves locally in this browser. Connect Firebase to sync calculations &amp; FRM scenarios across devices.
            </p>

            <!-- Signed-out auth controls -->
            <div id="fbAuthBox" class="stack hidden">
              <button type="button" id="googleSignInBtn" class="btn btn-primary">Sign in with Google</button>
              <button type="button" id="anonSignInBtn" class="btn btn-secondary">Quick Guest Cloud Sync</button>
              <div class="divider">or Email &amp; Password</div>
              <input type="email" id="authEmail" class="input" placeholder="Email address" autocomplete="email" />
              <input type="password" id="authPassword" class="input" placeholder="Password (6+ chars)" autocomplete="current-password" />
              <div class="btn-row">
                <button type="button" id="emailSignInBtn" class="btn btn-secondary">Sign In</button>
                <button type="button" id="emailSignUpBtn" class="btn btn-outline">Create Account</button>
              </div>
            </div>

            <!-- Signed-in info -->
            <div id="fbUserBox" class="stack hidden">
              <div class="user-chip">
                <span id="fbUserLabel">Signed in</span>
                <button type="button" id="signOutBtn" class="btn btn-sm btn-outline">Sign Out</button>
              </div>
              <div class="btn-row">
                <button type="button" id="syncNowBtn" class="btn btn-primary">Sync State Up</button>
                <button type="button" id="pullCloudBtn" class="btn btn-secondary">Restore Latest</button>
              </div>
            </div>
            <p class="error-text hidden" id="fbErrorMsg"></p>
          </div>

          <!-- Save Snapshot -->
          <div class="card">
            <h3>Save Current Workspace</h3>
            <p class="muted">Saves TVM, Cash Flows, Bond, Stat, Memory M0–M9, and Format.</p>
            <div class="stack">
              <input type="text" id="saveNameInput" class="input" placeholder="e.g. FRM Bond Duration Q4" />
              <input type="text" id="saveNotesInput" class="input" placeholder="Optional note (e.g. YTM 6.2%, Semi-annual)" />
              <button type="button" id="saveWorkspaceBtn" class="btn btn-primary">Save Workspace</button>
            </div>
          </div>

          <!-- Saved Workspaces List -->
          <div class="card">
            <div class="card-row">
              <h3>Saved Workspaces</h3>
              <button type="button" id="refreshSavesBtn" class="btn btn-sm btn-outline">Refresh</button>
            </div>
            <div id="savedList" class="saved-list"></div>
          </div>

          <!-- Paste Firebase Config Directly -->
          <details class="card">
            <summary><strong>Configure Firebase Keys (Frontend)</strong></summary>
            <p class="muted" style="margin-top:8px;">
              Paste your Web App <code>firebaseConfig</code> JSON below (or edit <code>js/firebase-config.js</code> before Netlify deploy):
            </p>
            <textarea id="fbConfigTextarea" class="textarea" rows="6" placeholder='{"apiKey":"...","authDomain":"...","projectId":"...","appId":"..."}'></textarea>
            <div class="btn-row" style="margin-top:8px;">
              <button type="button" id="applyFbConfigBtn" class="btn btn-primary btn-sm">Connect Firebase</button>
              <button type="button" id="clearFbConfigBtn" class="btn btn-outline btn-sm">Reset</button>
            </div>
          </details>
        </section>

        <!-- HISTORY / TAPE TAB -->
        <section class="tab-panel" id="tab-tape">
          <div class="card">
            <div class="card-row">
              <h3>Calculation Tape</h3>
              <button type="button" id="clearTapeBtn" class="btn btn-sm btn-outline">Clear</button>
            </div>
            <p class="muted">Click any item to load its value back into the calculator display.</p>
            <div id="tapeList" class="tape-list"></div>
          </div>
        </section>

        <!-- FRM GUIDE & PRESETS TAB -->
        <section class="tab-panel" id="tab-frm">
          <div class="card">
            <h3>FRM Quick Practice Presets</h3>
            <p class="muted">Load real FRM scenarios directly into worksheets to verify or practice:</p>
            <div class="stack">
              <button type="button" class="btn btn-secondary preset-btn" data-preset="bond">Bond Price, AI &amp; Mod Duration (6% CPN, 5% YLD)</button>
              <button type="button" class="btn btn-secondary preset-btn" data-preset="cf">Capital Budgeting (CF0=-1000, NPV, IRR, PB, DPB)</button>
              <button type="button" class="btn btn-secondary preset-btn" data-preset="mortgage">Mortgage &amp; Amortization ($500k, 30yr, 6.5%)</button>
              <button type="button" class="btn btn-secondary preset-btn" data-preset="stat">Portfolio Regression (DATA / STAT LIN)</button>
            </div>
          </div>

          <div class="card">
            <h3>Settings &amp; Preferences</h3>
            <label class="toggle-row">
              <span>Key Click Sound</span>
              <input type="checkbox" id="soundToggle" />
            </label>
            <label class="toggle-row">
              <span>Auto-Sync Cloud on Save/CPT</span>
              <input type="checkbox" id="autoSyncToggle" checked />
            </label>
          </div>

          <div class="card">
            <h3>Keyboard Shortcuts</h3>
            <ul class="shortcut-list">
              <li><code>0–9</code>, <code>.</code>, <code>+ - * /</code>, <code>( )</code>: Math &amp; Entry</li>
              <li><code>Enter</code> or <code>=</code>: Equals / Worksheet ENTER</li>
              <li><code>Backspace</code>: Delete last digit (<code>&#8594;</code>)</li>
              <li><code>Esc</code>: Clear Entry / Clear (<code>CE|C</code>)</li>
              <li><code>Shift</code> or <code>F2</code>: Toggle <code>2ND</code></li>
              <li><code>ArrowUp</code> / <code>ArrowDown</code>: Navigate Worksheet</li>
              <li><code>c</code>: <code>CPT</code> | <code>q</code>: <code>2ND QUIT</code> | <code>n</code>/<code>i</code>/<code>p</code>/<code>m</code>/<code>f</code>: TVM</li>
            </ul>
          </div>
        </section>
      </div>
    </aside>
  </div>

  <div class="toast hidden" id="toast"></div>

  <script type="module" src="/js/app.js"></script>
</body>
</html>
