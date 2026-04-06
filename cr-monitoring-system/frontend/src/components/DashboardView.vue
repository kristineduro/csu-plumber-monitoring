<template>
  <div class="app-root">

    <!-- ══ TOPBAR ══ -->
    <div class="top-nav">
      <div class="top-nav-brand">
        <img :src="logoSrc" alt="CSU Logo" class="top-nav-logo" onerror="this.style.display='none'" />
        <div class="top-nav-brand-text">
          <div class="top-nav-title">Caraga State University</div>
          <div class="top-nav-sub">General Services Office</div>
        </div>
      </div>

      <div class="top-nav-right">
        <div class="nav-links">
          <button class="nav-link-btn" :class="{active: activeTab==='dashboard'}" title="Home" @click="navTo('dashboard')">
            <i class="bi bi-house-door"></i>
          </button>
        </div>
        <div class="user-dropdown-wrap" @click="showUserMenu=!showUserMenu" v-click-outside="()=>showUserMenu=false">
          <div class="user-pill">
            <i class="bi bi-person-circle"></i>
            <span class="user-pill-name">{{ userName }}</span>
            <span class="role-badge" :class="userRole">
              <i :class="userRole==='admin' ? 'bi bi-shield-check' : 'bi bi-person'"></i>
              {{ userRole === 'admin' ? 'Admin' : 'User' }}
            </span>
            <i class="bi bi-chevron-down" style="font-size:11px;opacity:0.6;"></i>
          </div>
          <div class="user-menu" v-if="showUserMenu">
            <div class="user-menu-info">
              <i class="bi bi-person-circle" style="font-size:20px;color:#003300;"></i>
              <div>
                <div style="font-weight:700;font-size:13px;color:#003300;">{{ userName }}</div>
                <div style="font-size:11px;color:#888;">{{ userRole === 'admin' ? 'Administrator' : 'User' }}</div>
              </div>
            </div>
            <hr style="margin:8px 0;border-color:#eee;">
            <button class="user-menu-btn" @click="handleLogout">
              <i class="bi bi-box-arrow-left"></i> Logout
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- ══ HERO (dashboard only) ══ -->
    <div v-if="activeTab==='dashboard'" class="hero-section">
      <div class="hero-overlay"></div>
      <div class="hero-corner-tl"></div>
      <div class="hero-corner-br"></div>
      <div class="hero-content">

        <div class="hero-welcome">Welcome to</div>
        <div class="hero-system">
          <span class="hero-system-highlight">PLUMBER</span> MONITORING SYSTEM
        </div>

        <div class="hero-rule">
          <span class="hero-rule-line"></span>
          <i class="bi bi-droplet-half hero-rule-icon"></i>
          <span class="hero-rule-line"></span>
        </div>

        <div class="hero-desc">
          Ensuring efficient plumbing maintenance and a safe campus environment
        </div>

        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
          <div class="hero-datetime-chip">
            <i class="bi bi-calendar3"></i>
            <span>{{ todayFull }}</span>
            <span class="hero-dt-sep">|</span>
            <i class="bi bi-clock"></i>
            <span class="hero-dt-time">{{ nowTime }}</span>
          </div>
          <button @click="navTo('history')"
            style="display:inline-flex;align-items:center;gap:6px;padding:8px 16px;border-radius:30px;border:1.5px solid rgba(255,255,255,0.35);background:rgba(0,0,0,0.25);color:#fff;font-family:'Poppins',sans-serif;font-size:12px;font-weight:700;cursor:pointer;transition:all 0.15s;backdrop-filter:blur(4px);"
            @mouseenter="$event.target.style.background='rgba(249,220,7,0.15)';$event.target.style.borderColor='rgba(249,220,7,0.6)'"
            @mouseleave="$event.target.style.background='rgba(0,0,0,0.25)';$event.target.style.borderColor='rgba(255,255,255,0.35)'">
            <i class="bi bi-clock-history"></i> History
          </button>
        </div>

        <div class="hero-btns">
          <button class="hero-btn" @click="navTo('buildings')">
            <i class="bi bi-building"></i> BUILDINGS
          </button>
          <button class="hero-btn" @click="navTo('records')">
            <i class="bi bi-clipboard-data"></i> MONITORING RECORD
          </button>
        </div>

      </div>
    </div>

    <!-- ══ PAGE CONTENT ══ -->
    <div class="page-wrap" v-if="activeTab!=='dashboard'">

      <!-- ── BUILDINGS ── -->
      <template v-if="activeTab==='buildings'">

        <template v-if="!selectedBuilding">
          <div class="blist-container">
            <div class="search-wrap">
              <i class="bi bi-search search-icon"></i>
              <input v-model="buildingSearch" type="text" placeholder="Search Building..." class="search-input" />
              <button class="search-refresh-btn" @click="buildingSearch=''"><i class="bi bi-arrow-clockwise"></i></button>
            </div>
            <div class="blist-header"><span>Building</span></div>
            <div class="blist-wrap">
              <div v-for="(b, idx) in sortedBuildings" :key="b.id"
                   class="blist-row" :class="{even: idx%2===1}"
                   @click="selectedBuilding=b.id; selectedFloor=''; rows=null; selectedGender='Male'; selectedWing='Left Wing'">
                <span class="blist-name">{{ b.name }}</span>
                <i class="bi bi-chevron-right blist-arrow"></i>
              </div>
              <div v-if="!sortedBuildings.length" style="padding:32px;text-align:center;color:rgba(255,255,255,0.5);">
                <i class="bi bi-search" style="font-size:28px;display:block;margin-bottom:10px;"></i>
                No buildings match "<strong>{{ buildingSearch }}</strong>"
              </div>
            </div>
          </div>
        </template>

        <template v-else>
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;flex-wrap:wrap;">
            <button class="btn-csu sm" style="background:#f3f4f6;color:#374151;border:1px solid #e5e7eb;" @click="selectedBuilding='';selectedFloor='';rows=null;">
              <i class="bi bi-arrow-left"></i> Back to Buildings
            </button>
            <div style="font-family:'Poppins',sans-serif;font-size:17px;font-weight:800;color:#fff;text-shadow:0 2px 8px rgba(0,0,0,0.3);">
              <i class="bi bi-building me-2" style="color:var(--csu-gold);"></i>{{ buildingName }}
            </div>
          </div>

          <div class="csu-card mb-4">
            <div class="csu-card-body">
              <div class="row g-3 align-items-end">
                <div class="col-md-4">
                  <label class="form-label-csu">Floor</label>
                  <select v-model="selectedFloor" class="form-control-csu" @change="loadFloorData">
                    <option value="">— Choose Floor —</option>
                    <option v-for="f in FLOORS" :key="f" :value="f">{{ f }}</option>
                  </select>
                </div>
                <div class="col-md-4" v-if="selectedFloor">
                  <div style="background:#eeeeee;border:1.5px solid #bbbbbb;border-radius:var(--radius-sm);padding:10px 14px;">
                    <div style="font-size:10.5px;color:var(--ink-muted);font-weight:600;text-transform:uppercase;letter-spacing:0.6px;">Recording for</div>
                    <div style="font-size:16px;font-weight:700;color:var(--green-800);margin-top:2px;">{{ today }}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div v-if="loadingData" style="text-align:center;padding:48px;color:#888;">
            <div class="spinner-border text-success" style="width:30px;height:30px;"></div>
            <p style="margin-top:12px;font-size:14px;">Loading…</p>
          </div>

          <template v-if="selectedBuilding && selectedFloor && rows && !loadingData">
            <div class="sheet-header">
              <div style="flex:1;">
                <div style="display:flex;flex-wrap:wrap;gap:18px;">
                  <label class="sheet-checkbox-label">
                    <input type="checkbox" checked disabled class="sheet-checkbox" />{{ selectedFloor }}
                  </label>
                  <template v-for="g in GENDERS" :key="g">
                    <label class="sheet-checkbox-label">
                      <input type="checkbox" :checked="selectedGender===g" @change="selectedGender=g;loadFloorData()" class="sheet-checkbox" />{{ g }}
                    </label>
                  </template>
                  <template v-for="w in WINGS_ALL" :key="w">
                    <label class="sheet-checkbox-label">
                      <input type="checkbox" :checked="selectedWing===w" @change="selectedWing=w" class="sheet-checkbox" />{{ w }}
                    </label>
                  </template>
                </div>
              </div>
            </div>
            <div class="table-scroll" style="border:1.5px solid var(--csu-green);border-top:none;border-radius:0 0 12px 12px;margin-bottom:16px;">
              <table class="cr-sheet-table" :class="selectedGender === 'Male' ? 'table-male' : 'table-female'">
                <caption :class="selectedGender === 'Male' ? 'caption-male' : 'caption-female'">
                  <i :class="selectedGender === 'Male' ? 'bi bi-gender-male' : 'bi bi-gender-female'" style="margin-right:6px;"></i>
                  {{ selectedGender }}{{ selectedBuilding === LIBRARY_ID ? ' — ' + selectedWing : '' }}
                </caption>
                <thead><tr><th>Item</th><th style="text-align:center;width:120px;">Qty.</th><th style="text-align:center;width:120px;">Replace</th></tr></thead>
                <tbody>
                  <tr v-for="(row,i) in filteredRows" :key="i">
                    <td class="cell-item">{{ row.item }}</td>
                    <td class="cell-num"><input class="sheet-input" v-model="filteredRows[i].qty" type="number" min="0" placeholder="0" @input="triggerAutoSave"/></td>
                    <td class="cell-num"><input class="sheet-input" v-model="filteredRows[i].replace" type="number" min="0" placeholder="0" @input="triggerAutoSave"/></td>
                  </tr>
                </tbody>
                <tfoot>
                  <tr class="total-row">
                    <td style="text-align:right;font-weight:800;font-size:13px;letter-spacing:0.5px;padding:11px 16px;">TOTAL</td>
                    <td class="cell-num" style="font-weight:800;font-size:15px;">{{ totalQty }}</td>
                    <td class="cell-num" style="font-weight:800;font-size:15px;">{{ totalReplace }}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
            <div v-if="savedMsg" class="alert-csu success mb-3"><i class="bi bi-check-circle-fill"></i> {{ savedMsg }}</div>
            <div v-if="saveError" class="alert-csu error mb-3"><i class="bi bi-exclamation-circle-fill"></i> {{ saveError }}</div>
            <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
              <button class="btn-csu" :disabled="saving" @click="handleSave(false)">
                <i class="bi bi-floppy"></i> {{ saving ? 'Saving…' : 'SAVE RECORD' }}
              </button>
              <div v-if="autoSaveStatus" class="autosave-indicator" :class="autoSaveStatus === 'saving' ? 'saving' : ''">
                <span class="autosave-dot"></span>
                {{ autoSaveStatus === 'saving' ? 'Auto-saving…' : '✓ Auto-saved' }}
              </div>
            </div>
          </template>

          <div v-if="!selectedFloor" class="csu-card" style="text-align:center;padding:48px 20px;color:#aaa;">
            <i class="bi bi-layers" style="font-size:40px;display:block;margin-bottom:12px;color:#d1d5db;"></i>
            <p style="font-size:14px;font-weight:500;">Select a floor to begin entering CR data.</p>
          </div>
        </template>
      </template>

      <!-- ── MONITORING RECORD ── -->
      <template v-if="activeTab==='records'">

        <!-- Building list -->
        <template v-if="!recViewBuilding">
          <div class="blist-container">
            <div class="search-wrap">
              <i class="bi bi-search search-icon"></i>
              <input v-model="buildingSearch" type="text" placeholder="Search Building..." class="search-input" />
              <button class="search-refresh-btn" @click="buildingSearch=''"><i class="bi bi-arrow-clockwise"></i></button>
            </div>
            <div class="blist-header"><span>Building</span></div>
            <div class="blist-wrap">
              <div v-for="(b, idx) in buildingsWithRecords" :key="b.id"
                   class="blist-row" :class="{even: idx%2===1}"
                   @click="openRecordView(b.id)">
                <span class="blist-name">{{ b.name }}</span>
                <i class="bi bi-chevron-right blist-arrow"></i>
              </div>
              <div v-if="!buildingsWithRecords.length" style="padding:32px;text-align:center;color:rgba(255,255,255,0.5);">
                <i class="bi bi-inbox" style="font-size:28px;display:block;margin-bottom:10px;"></i>
                No buildings with saved records yet.
              </div>
            </div>
          </div>
        </template>

        <!-- Data view -->
        <template v-else>
          <!-- Header -->
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:18px;flex-wrap:wrap;">
            <button class="btn-csu sm" style="background:#f3f4f6;color:#374151;border:1px solid #e5e7eb;" @click="recViewBuilding=null;">
              <i class="bi bi-arrow-left"></i> Back
            </button>
            <div style="font-family:'Poppins',sans-serif;font-size:17px;font-weight:800;color:#fff;text-shadow:0 2px 8px rgba(0,0,0,0.3);flex:1;">
              <i class="bi bi-building me-2" style="color:var(--csu-gold);"></i>{{ BUILDINGS.find(b=>b.id===recViewBuilding)?.name }}
            </div>
            <button v-if="recEntriesForFloor.length" class="btn-csu sm" style="background:#003300;color:#f9dc07;border:1px solid rgba(249,220,7,0.5);" @click="printBuilding(recEntriesForFloor[0])">
              <i class="bi bi-printer"></i> Print
            </button>
          </div>

          <!-- Floor tabs — ONLY floors that have saved data -->
          <div style="display:flex;gap:8px;margin-bottom:20px;flex-wrap:wrap;">
            <button v-for="f in floorsWithData" :key="f"
              @click="recViewFloor=f"
              :style="recViewFloor===f
                ? 'background:var(--green-800);color:var(--csu-gold);border:2px solid var(--csu-gold);'
                : 'background:rgba(255,255,255,0.1);color:#fff;border:1.5px solid rgba(255,255,255,0.25);'"
              style="padding:7px 20px;border-radius:8px;font-family:Poppins,sans-serif;font-size:12px;font-weight:700;cursor:pointer;transition:all 0.15s;">
              {{ f }}
            </button>
            <div v-if="!floorsWithData.length" style="color:rgba(255,255,255,0.5);font-size:13px;padding:6px 0;">
              No floors with data found.
            </div>
          </div>

          <!-- One table block per unique date, newest first — WHITE TABLE -->
          <template v-if="recEntriesForFloor.length">
            <div v-for="(entry, ei) in recEntriesForFloor" :key="entry.id || ei" style="margin-bottom:32px;">

              <!-- Date header bar — date only -->
              <div style="display:flex;align-items:center;gap:14px;background:rgba(0,0,0,0.35);border:1.5px solid rgba(249,220,7,0.3);border-radius:10px 10px 0 0;padding:10px 16px;">
                <span style="font-family:'Poppins',sans-serif;font-size:14px;font-weight:800;color:var(--csu-gold);flex:1;">
                  <i class="bi bi-calendar3 me-2"></i>{{ formatDateNice(entry.date || formatDateKey(entry.timestamp)) }}
                </span>
                <span v-if="ei===0" style="background:var(--csu-gold);color:#003300;font-size:10px;font-weight:800;padding:2px 10px;border-radius:20px;font-family:'Poppins',sans-serif;">Latest</span>
              </div>

              <!-- WHITE combined table -->
              <div class="table-scroll" style="border:1.5px solid var(--csu-green);border-top:none;border-radius:0 0 12px 12px;overflow-x:auto;background:#ffffff;">
                <table style="width:100%;border-collapse:collapse;font-family:'Poppins',sans-serif;min-width:600px;background:#ffffff;">
                  <thead>
                    <!-- ── LIBRARY: Wing row then gender/col row ── -->
                    <template v-if="recViewBuilding===LIBRARY_ID">
                      <!-- Row 1: ITEM | LEFT WING (span 4) | RIGHT WING (span 4) -->
                      <tr>
                        <th rowspan="3" style="background:#1e293b;color:#cbd5e1;border-right:2px solid #334155;padding:8px 14px;font-size:11px;font-weight:800;text-transform:uppercase;text-align:left;vertical-align:middle;">ITEM</th>
                        <th colspan="4" style="background:#1a3a5c;color:#93c5fd;text-align:center;font-size:10px;font-weight:800;letter-spacing:0.8px;border-right:2px solid #334155;padding:6px 4px;text-transform:uppercase;">LEFT WING</th>
                        <th colspan="4" style="background:#3b1a4a;color:#e9d5ff;text-align:center;font-size:10px;font-weight:800;letter-spacing:0.8px;padding:6px 4px;text-transform:uppercase;">RIGHT WING</th>
                      </tr>
                      <!-- Row 2: MALE (span 2) | FEMALE (span 2) | MALE (span 2) | FEMALE (span 2) -->
                      <tr>
                        <th colspan="2" style="background:#1d4ed8;color:#fff;text-align:center;font-size:10px;font-weight:800;padding:5px 4px;letter-spacing:0.6px;text-transform:uppercase;border-bottom:1px solid rgba(255,255,255,0.2);">
                          <i class="bi bi-gender-male" style="margin-right:3px;"></i>MALE
                        </th>
                        <th colspan="2" style="background:#be185d;color:#fff;text-align:center;font-size:10px;font-weight:800;padding:5px 4px;letter-spacing:0.6px;text-transform:uppercase;border-right:2px solid #334155;border-bottom:1px solid rgba(255,255,255,0.2);">
                          <i class="bi bi-gender-female" style="margin-right:3px;"></i>FEMALE
                        </th>
                        <th colspan="2" style="background:#1d4ed8;color:#fff;text-align:center;font-size:10px;font-weight:800;padding:5px 4px;letter-spacing:0.6px;text-transform:uppercase;border-bottom:1px solid rgba(255,255,255,0.2);">
                          <i class="bi bi-gender-male" style="margin-right:3px;"></i>MALE
                        </th>
                        <th colspan="2" style="background:#be185d;color:#fff;text-align:center;font-size:10px;font-weight:800;padding:5px 4px;letter-spacing:0.6px;text-transform:uppercase;border-bottom:1px solid rgba(255,255,255,0.2);">
                          <i class="bi bi-gender-female" style="margin-right:3px;"></i>FEMALE
                        </th>
                      </tr>
                      <!-- Row 3: Qty | Rep x4 -->
                      <tr>
                        <th style="background:#1d4ed8;color:#bfdbfe;text-align:center;font-size:9.5px;font-weight:700;padding:5px 8px;min-width:55px;">Qty</th>
                        <th style="background:#1d4ed8;color:#bfdbfe;text-align:center;font-size:9.5px;font-weight:700;padding:5px 8px;min-width:55px;">Rep</th>
                        <th style="background:#be185d;color:#fbcfe8;text-align:center;font-size:9.5px;font-weight:700;padding:5px 8px;min-width:55px;">Qty</th>
                        <th style="background:#be185d;color:#fbcfe8;text-align:center;font-size:9.5px;font-weight:700;padding:5px 8px;min-width:55px;border-right:2px solid #334155;">Rep</th>
                        <th style="background:#1d4ed8;color:#bfdbfe;text-align:center;font-size:9.5px;font-weight:700;padding:5px 8px;min-width:55px;">Qty</th>
                        <th style="background:#1d4ed8;color:#bfdbfe;text-align:center;font-size:9.5px;font-weight:700;padding:5px 8px;min-width:55px;">Rep</th>
                        <th style="background:#be185d;color:#fbcfe8;text-align:center;font-size:9.5px;font-weight:700;padding:5px 8px;min-width:55px;">Qty</th>
                        <th style="background:#be185d;color:#fbcfe8;text-align:center;font-size:9.5px;font-weight:700;padding:5px 8px;min-width:55px;">Rep</th>
                      </tr>
                    </template>

                    <!-- ── NON-LIBRARY: ITEM | MALE (span 2) | FEMALE (span 2) ── -->
                    <template v-else>
                      <!-- Row 1: ITEM | MALE group | FEMALE group -->
                      <tr>
                        <th rowspan="2" style="background:#1e293b;color:#cbd5e1;border-right:2px solid #334155;padding:8px 14px;font-size:11px;font-weight:800;text-transform:uppercase;text-align:left;vertical-align:middle;">ITEM</th>
                        <th colspan="2" style="background:#1d4ed8;color:#fff;text-align:center;font-size:11px;font-weight:800;padding:7px 4px;letter-spacing:0.8px;text-transform:uppercase;border-bottom:1px solid rgba(255,255,255,0.25);border-right:2px solid #334155;">
                          <i class="bi bi-gender-male" style="margin-right:4px;"></i>MALE
                        </th>
                        <th colspan="2" style="background:#be185d;color:#fff;text-align:center;font-size:11px;font-weight:800;padding:7px 4px;letter-spacing:0.8px;text-transform:uppercase;border-bottom:1px solid rgba(255,255,255,0.25);">
                          <i class="bi bi-gender-female" style="margin-right:4px;"></i>FEMALE
                        </th>
                      </tr>
                      <!-- Row 2: Qty | Rep | Qty | Rep -->
                      <tr>
                        <th style="background:#1d4ed8;color:#bfdbfe;text-align:center;font-size:10px;font-weight:700;padding:6px 8px;min-width:70px;">Qty</th>
                        <th style="background:#1d4ed8;color:#bfdbfe;text-align:center;font-size:10px;font-weight:700;padding:6px 8px;min-width:70px;border-right:2px solid #334155;">Rep</th>
                        <th style="background:#be185d;color:#fbcfe8;text-align:center;font-size:10px;font-weight:700;padding:6px 8px;min-width:70px;">Qty</th>
                        <th style="background:#be185d;color:#fbcfe8;text-align:center;font-size:10px;font-weight:700;padding:6px 8px;min-width:70px;">Rep</th>
                      </tr>
                    </template>
                  </thead>
                  <tbody>
                    <tr v-for="(item, itemIdx) in ITEMS" :key="item" style="background:#ffffff;border-bottom:1px solid #e5e7eb;">
                      <td style="padding:9px 14px;font-size:12px;font-weight:600;color:#1c1917;border-right:2px solid #e5e7eb;white-space:nowrap;background:#ffffff;">{{ item }}</td>
                      <td style="text-align:center;font-weight:700;font-family:'DM Mono',monospace;font-size:13px;padding:9px;background:#ffffff;color:#1e3a8a;">{{ (entry.rows||[]).find(r=>r.item===item&&r.gender==='Male'&&r.wing==='Left Wing')?.qty||0 }}</td>
                      <td style="text-align:center;font-weight:700;font-family:'DM Mono',monospace;font-size:13px;padding:9px;border-right:2px solid #e5e7eb;background:#f0f7ff;color:#1e3a8a;">{{ (entry.rows||[]).find(r=>r.item===item&&r.gender==='Male'&&r.wing==='Left Wing')?.replace||0 }}</td>
                      <td style="text-align:center;font-weight:700;font-family:'DM Mono',monospace;font-size:13px;padding:9px;background:#ffffff;color:#9d174d;">{{ (entry.rows||[]).find(r=>r.item===item&&r.gender==='Female'&&r.wing==='Left Wing')?.qty||0 }}</td>
                      <td style="text-align:center;font-weight:700;font-family:'DM Mono',monospace;font-size:13px;padding:9px;background:#fff0f7;color:#9d174d;" :style="recViewBuilding===LIBRARY_ID?'border-right:2px solid #e5e7eb;':''">{{ (entry.rows||[]).find(r=>r.item===item&&r.gender==='Female'&&r.wing==='Left Wing')?.replace||0 }}</td>
                      <template v-if="recViewBuilding===LIBRARY_ID">
                        <td style="text-align:center;font-weight:700;font-family:'DM Mono',monospace;font-size:13px;padding:9px;background:#ffffff;color:#1e3a8a;">{{ (entry.rows||[]).find(r=>r.item===item&&r.gender==='Male'&&r.wing==='Right Wing')?.qty||0 }}</td>
                        <td style="text-align:center;font-weight:700;font-family:'DM Mono',monospace;font-size:13px;padding:9px;border-right:2px solid #e5e7eb;background:#f0f7ff;color:#1e3a8a;">{{ (entry.rows||[]).find(r=>r.item===item&&r.gender==='Male'&&r.wing==='Right Wing')?.replace||0 }}</td>
                        <td style="text-align:center;font-weight:700;font-family:'DM Mono',monospace;font-size:13px;padding:9px;background:#ffffff;color:#9d174d;">{{ (entry.rows||[]).find(r=>r.item===item&&r.gender==='Female'&&r.wing==='Right Wing')?.qty||0 }}</td>
                        <td style="text-align:center;font-weight:700;font-family:'DM Mono',monospace;font-size:13px;padding:9px;background:#fff0f7;color:#9d174d;">{{ (entry.rows||[]).find(r=>r.item===item&&r.gender==='Female'&&r.wing==='Right Wing')?.replace||0 }}</td>
                      </template>
                    </tr>
                  </tbody>
                  <tfoot>
                    <tr style="background:#003300;">
                      <td style="text-align:right;font-weight:800;font-size:12px;color:#f9dc07;letter-spacing:0.5px;padding:10px 14px;border-right:2px solid #1a5c1a;">TOTAL</td>
                      <td style="text-align:center;font-weight:800;font-size:14px;color:#93c5fd;padding:10px 8px;">{{ (entry.rows||[]).filter(r=>r.gender==='Male'&&r.wing==='Left Wing').reduce((s,r)=>s+(Number(r.qty)||0),0) }}</td>
                      <td style="text-align:center;font-weight:800;font-size:14px;color:#93c5fd;padding:10px 8px;border-right:2px solid #1a5c1a;">{{ (entry.rows||[]).filter(r=>r.gender==='Male'&&r.wing==='Left Wing').reduce((s,r)=>s+(Number(r.replace)||0),0) }}</td>
                      <td style="text-align:center;font-weight:800;font-size:14px;color:#f9a8d4;padding:10px 8px;">{{ (entry.rows||[]).filter(r=>r.gender==='Female'&&r.wing==='Left Wing').reduce((s,r)=>s+(Number(r.qty)||0),0) }}</td>
                      <td style="text-align:center;font-weight:800;font-size:14px;color:#f9a8d4;padding:10px 8px;" :style="recViewBuilding===LIBRARY_ID?'border-right:2px solid #1a5c1a;':''">{{ (entry.rows||[]).filter(r=>r.gender==='Female'&&r.wing==='Left Wing').reduce((s,r)=>s+(Number(r.replace)||0),0) }}</td>
                      <template v-if="recViewBuilding===LIBRARY_ID">
                        <td style="text-align:center;font-weight:800;font-size:14px;color:#93c5fd;padding:10px 8px;">{{ (entry.rows||[]).filter(r=>r.gender==='Male'&&r.wing==='Right Wing').reduce((s,r)=>s+(Number(r.qty)||0),0) }}</td>
                        <td style="text-align:center;font-weight:800;font-size:14px;color:#93c5fd;padding:10px 8px;border-right:2px solid #1a5c1a;">{{ (entry.rows||[]).filter(r=>r.gender==='Male'&&r.wing==='Right Wing').reduce((s,r)=>s+(Number(r.replace)||0),0) }}</td>
                        <td style="text-align:center;font-weight:800;font-size:14px;color:#f9a8d4;padding:10px 8px;">{{ (entry.rows||[]).filter(r=>r.gender==='Female'&&r.wing==='Right Wing').reduce((s,r)=>s+(Number(r.qty)||0),0) }}</td>
                        <td style="text-align:center;font-weight:800;font-size:14px;color:#f9a8d4;padding:10px 8px;">{{ (entry.rows||[]).filter(r=>r.gender==='Female'&&r.wing==='Right Wing').reduce((s,r)=>s+(Number(r.replace)||0),0) }}</td>
                      </template>
                    </tr>
                  </tfoot>
                </table>
              </div>
              <div class="log-grand-total" style="border-radius:0 0 10px 10px;">
                <span><i class="bi bi-calculator me-1"></i>Grand Total</span>
                <span>Total Qty: <strong>{{ (entry.rows||[]).reduce((s,r)=>s+(Number(r.qty)||0),0) }}</strong></span>
                <span>Total Replace: <strong>{{ (entry.rows||[]).reduce((s,r)=>s+(Number(r.replace)||0),0) }}</strong></span>
              </div>

            </div>
          </template>

          <div v-else class="csu-card" style="text-align:center;padding:48px 20px;color:#aaa;">
            <i class="bi bi-inbox" style="font-size:40px;display:block;margin-bottom:12px;color:#d1d5db;"></i>
            <p style="font-size:14px;font-weight:500;">No record found for {{ recViewFloor }}.</p>
          </div>
        </template>
      </template>

      <!-- ── HISTORY PAGE — Chrome-style ── -->
      <template v-if="activeTab==='history'">
        <div class="history-page">

          <!-- History Page Header -->
          <div class="history-page-header">
            <div style="display:flex;align-items:center;gap:14px;">
              <button class="btn-csu sm" style="background:rgba(255,255,255,0.1);color:#fff;border:1px solid rgba(255,255,255,0.2);" @click="navTo('dashboard')">
                <i class="bi bi-arrow-left"></i> Back
              </button>
              <div style="font-family:'Poppins',sans-serif;font-size:20px;font-weight:800;color:#fff;text-shadow:0 2px 8px rgba(0,0,0,0.3);">
                <i class="bi bi-clock-history me-2" style="color:var(--csu-gold);"></i>History
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:10px;margin-top:16px;">
              <div style="position:relative;flex:1;max-width:480px;">
                <i class="bi bi-search" style="position:absolute;left:14px;top:50%;transform:translateY(-50%);color:rgba(255,255,255,0.45);font-size:14px;pointer-events:none;"></i>
                <input v-model="historySearch" type="text" placeholder="Search history..." style="width:100%;padding:10px 16px 10px 42px;border:1.5px solid rgba(255,255,255,0.2);border-radius:30px;background:rgba(255,255,255,0.08);color:#fff;font-family:'Poppins',sans-serif;font-size:13px;outline:none;backdrop-filter:blur(4px);" />
              </div>
              <button class="btn-csu sm" @click="fetchLogs" :disabled="loadingLogs" style="border:1px solid rgba(255,255,255,0.2);background:rgba(255,255,255,0.08);color:#fff;">
                <i class="bi bi-arrow-clockwise"></i> Refresh
              </button>
            </div>
          </div>

          <!-- Loading -->
          <div v-if="loadingLogs" style="text-align:center;padding:60px;color:rgba(255,255,255,0.5);">
            <div class="spinner-border" style="width:28px;height:28px;border-color:var(--csu-gold);border-right-color:transparent;display:inline-block;border-radius:50%;border-width:3px;border-style:solid;animation:spin 0.8s linear infinite;"></div>
            <p style="margin-top:14px;font-family:'Poppins',sans-serif;font-size:13px;">Loading history…</p>
          </div>

          <!-- Empty -->
          <div v-else-if="!filteredHistory.length" style="text-align:center;padding:80px 20px;color:rgba(255,255,255,0.4);">
            <i class="bi bi-inbox" style="font-size:48px;display:block;margin-bottom:16px;"></i>
            <p style="font-family:'Poppins',sans-serif;font-size:14px;">No history found.</p>
          </div>

          <!-- History grouped by date -->
          <div v-else class="history-groups">
            <div v-for="(group, date) in groupedHistory" :key="date" class="history-group">
              <!-- Date group header -->
              <div class="history-group-date">
                <i class="bi bi-calendar3 me-2"></i>{{ formatDateNice(date) }}
                <span class="history-group-count">{{ group.length }} record{{ group.length > 1 ? 's' : '' }}</span>
              </div>
              <!-- Entries -->
              <div class="history-entry-list">
                <div v-for="(entry, i) in group" :key="entry.id || i"
                  class="history-entry-row"
                  @click="handleHistoryClick(entry)">
                  <div class="history-entry-favicon">
                    <i class="bi bi-building-fill"></i>
                  </div>
                  <div class="history-entry-body">
                    <div class="history-entry-title">{{ entry.buildingName }}</div>
                    <div class="history-entry-sub">
                      <span><i class="bi bi-layers me-1"></i>{{ entry.floor }}</span>
                      <span class="history-entry-dot">·</span>
                      <span><i class="bi bi-person me-1"></i>{{ entry.savedBy }}</span>
                    </div>
                  </div>
                  <div class="history-entry-time">{{ formatTimeOnly(entry.timestamp) }}</div>
                  <i class="bi bi-chevron-right" style="font-size:11px;color:rgba(255,255,255,0.25);flex-shrink:0;"></i>
                </div>
              </div>
            </div>
          </div>

        </div>
      </template>

    </div><!-- /page-wrap -->

  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { auth, db, logoutUser, getUserRole } from '../firebase.js'
import { ref as dbRef, set, get } from 'firebase/database'

const router = useRouter()

const vClickOutside = {
  mounted(el, binding) {
    el._clickOutside = (e) => { if (!el.contains(e.target)) binding.value(e) }
    document.addEventListener('click', el._clickOutside)
  },
  unmounted(el) { document.removeEventListener('click', el._clickOutside) }
}

const BUILDINGS = [
  { id: 'library', name: 'LIBRARY BUILDING' },
  { id: 'ced_canteen', name: 'CED CANTEEN' },
  { id: 'ced_building', name: 'CED BUILDING' },
  { id: 'ced_student_center', name: 'CED STUDENT CENTER' },
  { id: 'itso_ttlo', name: 'ITSO-TTLO OFFICE' },
  { id: 'ced_restroom', name: 'CED RESTROOM' },
  { id: 'alumni_office', name: 'ALUMNI OFFICE' },
  { id: 'dairy', name: 'DAIRY' },
  { id: 'food_tech', name: 'FOOD TECH BUILDING' },
  { id: 'caa_canteen', name: 'CAA CANTEEN' },
  { id: 'food_innovation_cent', name: 'FOOD INNOVATION CENT' },
  { id: 'agro_workshop_tesda', name: 'AGRO-WORKSHOP/TESDA' },
  { id: 'tissue_culture_lab', name: 'TISSUE CULTURE LAB' },
  { id: 'molbam', name: 'MOLBAM' },
  { id: 'hardening_area', name: 'HARDENING AREA' },
  { id: 'cmns_lsg', name: 'CMNS LSG' },
  { id: 'hostel', name: 'HOSTEL' },
  { id: 'batok_hall', name: 'BATOK HALL' },
  { id: 'hero_learning_commons', name: 'H.E.R.O. LEARNING COMMONS' },
  { id: 'rotc_office', name: 'ROTC OFFICE' },
  { id: 'bookstore_orgms_office', name: 'BOOKSTORE AND ORGMS OFFICE' },
  { id: 'ccard_office', name: 'CCARD OFFICE' },
  { id: 'csu_student_center', name: 'CSU STUDENT CENTER' },
  { id: 'amante_building', name: 'AMANTE BUILDING' },
  { id: 'annex_3', name: 'ANNEX 3' },
  { id: 'new_admin_bldg', name: 'NEW ADMINISTRATIVE BLDG' },
  { id: 'farm_mechanization_center', name: 'FARM MECHANIZATION CENTER' },
  { id: 'old_admin_building', name: 'OLD ADMINISTRATIVE BUILDING' },
  { id: 'kinaadman_hall', name: 'KINAADMAN HALL' },
  { id: 'old_cas_building', name: 'OLD CAS BUILDING' },
  { id: 'university_gymnasium_under_cons', name: 'UNIVERSITY GYMNASIUM (UNDER CONS.)' },
  { id: 'physical_fitness_office', name: 'PHYSICAL FITNESS OFFICE' },
  { id: 'gents_dormitory', name: "GENTS' DORMITORY" },
  { id: 'church', name: 'CHURCH' },
  { id: 'eco_lodge', name: 'ECO LODGE' },
  { id: 'eco_park_building', name: 'ECO PARK BUILDING' },
  { id: 'old_farm_mechanization_center', name: 'OLD FARM MECHANIZATION CENTER' },
  { id: 'hiraya_building', name: 'HIRAYA BUILDING' },
  { id: 'masawa_building', name: 'MASAWA BUILDING' },
  { id: 'hinang_building', name: 'HINANG BUILDING' },
  { id: 'annex_2_old_ladies_dorm', name: 'ANNEX 2 (OLD LADIES DORM)' },
  { id: 'cfes_classroom', name: 'CFES CLASSROOM' },
  { id: 'caraga_black_native_chicken', name: 'CARAGA BLACK NATIVE CHICKEN' },
  { id: 'vermi_house', name: 'VERMI HOUSE' },
  { id: 'caa_swine_laboratory', name: 'CAA SWINE LABORATORY' },
  { id: 'oatc', name: 'OATC' },
  { id: 'cofes_building', name: 'COFES BUILDING' },
  { id: 'cofes_classroom_hostel', name: 'COFES CLASSROOM/HOSTEL' },
  { id: 'rooting_recovery', name: 'ROOTING RECOVERY' },
  { id: 'gents_dormitory_under_cons', name: "GENTS' DORMITORY (UNDER CONS.)" },
  { id: 'ladies_dormitory_under_cons', name: "LADIES' DORMITORY (UNDER CONS.)" },
  { id: 'beef_cattle_building', name: 'BEEF CATTLE BUILDING' },
  { id: 'goat_house', name: 'GOAT HOUSE' },
  { id: 'barn_house', name: 'BARN HOUSE' },
  { id: 'sheep_house', name: 'SHEEP HOUSE' },
  { id: 'guard_house', name: 'GUARD HOUSE' },
  { id: 'dairy_carabao_facility', name: 'DAIRY CARABAO FACILITY' },
  { id: 'agro_forestry_shed', name: 'AGRO-FORESTRY SHED' },
  { id: 'dairy_processing_plant', name: 'DAIRY PROCESSING PLANT' },
  { id: 'kalinaw_hall', name: 'KALINAW HALL' },
  { id: 'micoriza_office', name: 'MICORIZA OFFICE' },
  { id: 'wood_workshop_tech_voc_building', name: 'WOOD WORKSHOP/TECH VOC BUILDING' },
  { id: 'school_of_medicine_under_cons', name: 'SCHOOL OF MEDICINE (UNDER CONS.)' },
  { id: 'feedmill', name: 'FEEDMILL' },
]

const FLOORS    = ['Ground Floor', 'First Floor', 'Second Floor']
const WINGS_ALL = ['Left Wing', 'Right Wing']
const LIBRARY_ID = 'library'
const GENDERS   = ['Male', 'Female']
const ITEMS     = [
  'Water Closet', '2-Way Valve + End Cap', '16" Flexible Hose', 'Urinal',
  'One Way Angle Valve 18" Flexible Hose', 'Lavatory Faucet', 'One Way Angle Valve',
  '16" Flexible Hose', 'Faucet', 'Solvent', 'PVC P-Trap 2"', 'PVC Pipe 2"',
  'Lever-type Toilet Flush Handle', 'Bidet', 'Elastoseal',
]

const logoSrc             = '/logo.png'
const activeTab           = ref('dashboard')
const userRole            = ref('user')
const showUserMenu        = ref(false)
const showNavMenu         = ref(false)
const nowTime             = ref(new Date().toLocaleTimeString('en-PH', { hour:'2-digit', minute:'2-digit', second:'2-digit' }))
let clockInterval         = null
const selectedGender      = ref('Male')
const selectedWing        = ref('Left Wing')
const buildingSearch      = ref('')
const selectedLogDate     = ref(null)
const selectedLogBuilding = ref(null)
const selectedLogFloor    = ref(null)
const selectedLogGender   = ref('Male')
const selectedLogWing     = ref('Left Wing')
const logBuildingSearch   = ref('')
const selectedBuilding    = ref('')
const selectedFloor       = ref('')
const rows                = ref(null)
const previousRows        = ref(null)
const logs                = ref([])
const saving              = ref(false)
const autoSaveStatus      = ref('')
let autoSaveTimer         = null
const loadingData         = ref(false)
const loadingLogs         = ref(false)
const savedMsg            = ref('')
const saveError           = ref('')

// Monitoring Record view state
const recViewBuilding  = ref(null)
const recViewGender    = ref('Male')
const recViewWing      = ref('Left Wing')
const recViewLogEntry  = ref(null)
const recViewFloor     = ref('Ground Floor')
const recShowHistory   = ref(false)
const showDashHistory  = ref(false) // kept for legacy, unused

const userName     = computed(() => auth.currentUser?.displayName || auth.currentUser?.email || 'User')
const buildingName = computed(() => BUILDINGS.find(b => b.id === selectedBuilding.value)?.name || '')
const todayKey     = computed(() => new Date().toISOString().split('T')[0])
const today        = computed(() => new Date().toLocaleDateString('en-PH', { year:'numeric', month:'long', day:'numeric' }))
const todayFull    = computed(() => new Date().toLocaleDateString('en-PH', { weekday:'long', year:'numeric', month:'long', day:'numeric' }))
const totalQty     = computed(() => filteredRows.value.reduce((s,r) => s+(Number(r.qty)||0), 0))
const totalReplace = computed(() => filteredRows.value.reduce((s,r) => s+(Number(r.replace)||0), 0))
const filteredRows = computed(() => rows.value ? rows.value.filter(r => r.wing===selectedWing.value && r.gender===selectedGender.value) : [])

// ── KEY FIX: Only show floors that have actual saved data for this building ──
const floorsWithData = computed(() => {
  if (!recViewBuilding.value) return []
  const floorSet = new Set(
    logs.value
      .filter(l => l.buildingId === recViewBuilding.value && l.rows?.length)
      .map(l => l.floor)
  )
  return FLOORS.filter(f => floorSet.has(f))
})

const buildingsWithRecords = computed(() => {
  const ids = new Set(logs.value.filter(l => l.rows?.length).map(l => l.buildingId))
  const q = buildingSearch.value.trim().toLowerCase()
  return BUILDINGS
    .filter(b => ids.has(b.id) && (!q || b.name.toLowerCase().includes(q)))
    .sort((a,b) => a.name.localeCompare(b.name))
})

const recEntriesForFloor = computed(() => {
  if (!recViewBuilding.value || !recViewFloor.value) return []
  const byDate = {}
  logs.value
    .filter(l => l.buildingId === recViewBuilding.value && l.floor === recViewFloor.value && l.rows?.length)
    .forEach(l => {
      const d = l.date || formatDateKey(l.timestamp)
      if (!byDate[d] || (l.timestamp||0) > (byDate[d].timestamp||0)) byDate[d] = l
    })
  return Object.values(byDate).sort((a,b) => {
    const da = a.date || formatDateKey(a.timestamp)
    const db2 = b.date || formatDateKey(b.timestamp)
    return db2.localeCompare(da)
  })
})

const historySearch = ref('')

const recentHistory = computed(() => {
  return logs.value
    .filter(l => l.rows?.length)
    .sort((a,b) => (b.timestamp||0) - (a.timestamp||0))
    .slice(0, 15)
    .map(l => ({
      ...l,
      buildingName: BUILDINGS.find(b => b.id === l.buildingId)?.name || l.buildingId
    }))
})

// All history entries enriched with buildingName, filtered by search
const allHistory = computed(() => {
  return logs.value
    .filter(l => l.rows?.length)
    .sort((a,b) => (b.timestamp||0) - (a.timestamp||0))
    .map(l => ({
      ...l,
      buildingName: BUILDINGS.find(b => b.id === l.buildingId)?.name || l.buildingId
    }))
})

const filteredHistory = computed(() => {
  const q = historySearch.value.trim().toLowerCase()
  if (!q) return allHistory.value
  return allHistory.value.filter(l =>
    l.buildingName.toLowerCase().includes(q) ||
    (l.floor||''). toLowerCase().includes(q) ||
    (l.savedBy||''). toLowerCase().includes(q)
  )
})

// Group filtered history by date key, newest dates first
const groupedHistory = computed(() => {
  const groups = {}
  filteredHistory.value.forEach(entry => {
    const d = entry.date || formatDateKey(entry.timestamp)
    if (!groups[d]) groups[d] = []
    groups[d].push(entry)
  })
  // Return as ordered object (newest date first)
  return Object.fromEntries(
    Object.entries(groups).sort((a,b) => b[0].localeCompare(a[0]))
  )
})

const sortedBuildings = computed(() => {
  const q = buildingSearch.value.trim().toLowerCase()
  const list = q ? BUILDINGS.filter(b => b.name.toLowerCase().includes(q)) : [...BUILDINGS]
  return list.sort((a,b) => a.name.localeCompare(b.name))
})

function makeRows() {
  const r=[]
  for(const wing of WINGS_ALL) for(const gender of GENDERS) for(const item of ITEMS) r.push({wing,gender,item,qty:'',replace:''})
  return r
}

function detectChanges(o,n) {
  if(!o) return []
  const c=[]
  n.forEach((row,i)=>{ const old=o[i]; if(!old) return
    if(String(row.qty)!==String(old.qty)) c.push({wing:row.wing,gender:row.gender,item:row.item,field:'qty',before:old.qty,after:row.qty})
    if(String(row.replace)!==String(old.replace)) c.push({wing:row.wing,gender:row.gender,item:row.item,field:'replace',before:old.replace,after:row.replace})
  }); return c
}

async function loadFloorData() {
  if(!selectedBuilding.value||!selectedFloor.value) return
  loadingData.value=true; rows.value=null; previousRows.value=null
  try {
    const key=`${selectedBuilding.value}__${selectedFloor.value.replace(/\s+/g,'_')}__${todayKey.value}`
    const snap=await get(dbRef(db,`cr_records/${key}`))
    const fresh=makeRows()
    if(snap.exists()&&snap.val().rows) {
      const saved=snap.val().rows
      fresh.forEach(row=>{
        const m=saved.find(s=>s.item===row.item&&s.gender===row.gender&&(s.wing===row.wing||(!s.wing&&row.wing==='Left Wing')))
        if(m){row.qty=m.qty??'';row.replace=m.replace??''}
      })
    }
    rows.value=JSON.parse(JSON.stringify(fresh))
    previousRows.value=JSON.parse(JSON.stringify(fresh))
  } catch { rows.value=makeRows() }
  loadingData.value=false
}

function triggerAutoSave() {
  if(!selectedBuilding.value||!selectedFloor.value||!rows.value) return
  autoSaveStatus.value='saving'
  if(autoSaveTimer) clearTimeout(autoSaveTimer)
  autoSaveTimer=setTimeout(async()=>{ await handleSave(true) },1200)
}

async function handleSave(isAuto=false) {
  saving.value=true
  if(!isAuto){savedMsg.value='';saveError.value=''}
  try {
    const now=Date.now()
    const recordKey=`${selectedBuilding.value}__${selectedFloor.value.replace(/\s+/g,'_')}__${todayKey.value}`
    const logKey=`${recordKey}__${now}`
    const changes=detectChanges(previousRows.value,rows.value)
    await set(dbRef(db,`cr_records/${recordKey}`),{buildingId:selectedBuilding.value,floor:selectedFloor.value,date:todayKey.value,rows:rows.value,updatedBy:userName.value,updatedAt:now})
    await set(dbRef(db,`cr_logs/${logKey}`),{buildingId:selectedBuilding.value,floor:selectedFloor.value,date:todayKey.value,savedBy:userName.value,timestamp:now,changes,rows:rows.value})
    fetchLogs()
    previousRows.value=JSON.parse(JSON.stringify(rows.value))
    if(isAuto){autoSaveStatus.value='saved';setTimeout(()=>autoSaveStatus.value='',3000)}
    else{savedMsg.value=`Record saved for ${today.value}!`;setTimeout(()=>savedMsg.value='',4000)}
  } catch(e){ console.error(e); if(!isAuto) saveError.value='Save failed. Check Firebase config.' }
  saving.value=false
}

async function fetchLogs() {
  loadingLogs.value=true; logs.value=[]
  try {
    const snap=await get(dbRef(db,'cr_logs'))
    if(snap.exists()){
      const raw=snap.val()
      const arr=Array.isArray(raw)
        ? raw.filter(Boolean).map((v,i)=>({id:String(i),...v}))
        : Object.entries(raw).map(([k,v])=>({id:k,...v}))
      arr.sort((a,b)=>(b.timestamp||0)-(a.timestamp||0))
      logs.value=arr
    }
  } catch(e){ console.error(e) }
  loadingLogs.value=false
}

function hasData(rows) {
  return rows.some(r => (Number(r.qty)||0) > 0 || (Number(r.replace)||0) > 0)
}

function buildPrintCSS() {
  return '@page{size:A4 portrait;margin:10mm 10mm;}'
    + '*{box-sizing:border-box;margin:0;padding:0;}'
    + 'html,body{width:100%;margin:0;padding:0;}'
    + 'body{font-family:Arial,sans-serif;font-size:9px;color:#111;-webkit-print-color-adjust:exact;print-color-adjust:exact;}'
    + '.date-title{font-size:13px;font-weight:800;color:#003300;border-bottom:2px solid #003300;padding-bottom:4px;margin-bottom:10px;}'
    + '.bldg-title{font-size:12px;font-weight:800;color:#fff;background:#003300;padding:5px 10px;-webkit-print-color-adjust:exact;print-color-adjust:exact;}'
    + '.meta-bar{font-size:8px;color:#374151;padding:3px 10px;background:#f0fdf4;border-bottom:1px solid #d1fae5;margin-bottom:6px;-webkit-print-color-adjust:exact;print-color-adjust:exact;}'
    + '.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;width:100%;margin-bottom:6px;}'
    + '.block{border:1px solid #d1d5db;border-radius:3px;overflow:hidden;min-width:0;}'
    + '.block-full{grid-column:1/-1;border:1px solid #d1d5db;border-radius:3px;overflow:hidden;}'
    + '.cap-m{background:#1d4ed8;color:#fff;font-size:8.5px;font-weight:700;padding:3px 7px;text-transform:uppercase;-webkit-print-color-adjust:exact;print-color-adjust:exact;}'
    + '.cap-f{background:#be185d;color:#fff;font-size:8.5px;font-weight:700;padding:3px 7px;text-transform:uppercase;-webkit-print-color-adjust:exact;print-color-adjust:exact;}'
    + 'table{width:100%;border-collapse:collapse;font-size:8.5px;}'
    + 'thead tr{background:#1e293b;-webkit-print-color-adjust:exact;print-color-adjust:exact;}'
    + 'thead th{color:#f9dc07;padding:3px 6px;font-size:7.5px;font-weight:700;text-transform:uppercase;text-align:left;}'
    + 'thead th:not(:first-child){text-align:center;width:36px;}'
    + 'tbody td{padding:2.5px 6px;border-bottom:1px solid #f0f0f0;}'
    + 'tbody td:not(:first-child){text-align:center;font-weight:600;}'
    + 'tbody tr:nth-child(even) td{background:#f8fafc;}'
    + '.tfoot-m td{background:#1e3a8a;color:#bfdbfe;padding:3px 6px;font-weight:800;-webkit-print-color-adjust:exact;print-color-adjust:exact;}'
    + '.tfoot-f td{background:#831843;color:#fbcfe8;padding:3px 6px;font-weight:800;-webkit-print-color-adjust:exact;print-color-adjust:exact;}'
    + '.tfoot-m td:not(:first-child),.tfoot-f td:not(:first-child){text-align:center;}'
    + '.grand-bar{display:flex;gap:16px;background:#003300;color:#f9dc07;padding:6px 10px;font-size:9.5px;font-weight:700;margin-top:8px;-webkit-print-color-adjust:exact;print-color-adjust:exact;}'
    + '.grand-bar span:first-child{flex:1;}'
    + '.entry-block{margin-bottom:12px;}'
    + '.grand-bar strong{color:#ff9900;}'
}

function buildEntryBlocks(entry) {
  const blocks = []
  let grandQty = 0, grandReplace = 0
  for (const gender of ['Male','Female']) {
    for (const wing of WINGS_ALL) {
      const rows = entry.rows.filter(r => r.gender === gender && r.wing === wing)
      if (!rows.length) continue
      const sectionHasData = rows.some(r => (Number(r.qty)||0) > 0 || (Number(r.replace)||0) > 0)
      if (!sectionHasData) continue
      const isMale = gender === 'Male'
      const capClass = isMale ? 'cap-m' : 'cap-f'
      const tfClass  = isMale ? 'tfoot-m' : 'tfoot-f'
      const tQty = rows.reduce((s,r)=>s+(Number(r.qty)||0),0)
      const tRep = rows.reduce((s,r)=>s+(Number(r.replace)||0),0)
      grandQty += tQty; grandReplace += tRep
      const trs = rows.map(r => '<tr><td>' + r.item + '</td><td>' + (r.qty||0) + '</td><td>' + (r.replace||0) + '</td></tr>').join('')
      blocks.push(
        '<div class="block">'
        + '<div class="' + capClass + '">' + (isMale?'♂':'♀') + ' ' + gender + ' — ' + wing + '</div>'
        + '<table><thead><tr><th>Item</th><th>Qty</th><th>Rep</th></tr></thead>'
        + '<tbody>' + trs + '</tbody>'
        + '<tfoot><tr class="' + tfClass + '"><td style="text-align:right;font-weight:800;">TOTAL</td><td>' + tQty + '</td><td>' + tRep + '</td></tr></tfoot>'
        + '</table></div>'
      )
    }
  }
  return { blocks, grandQty, grandReplace }
}

function openPrintWindow(css, body) {
  const win = window.open('', '_blank', 'width=900,height=1200')
  win.document.write('<!DOCTYPE html><html><head><meta charset="UTF-8"/><title></title><style>' + css + '</style></head><body>' + body + '</body></html>')
  win.document.close()
  win.document.title = ''
  win.focus()
  setTimeout(() => { win.print(); win.close() }, 600)
}

function printBuilding(entry) {
  if (!entry || !entry.rows) return
  const bname = BUILDINGS.find(b => b.id === entry.buildingId)?.name || entry.buildingId
  const floor = entry.floor || ''
  const date = formatDateNice(entry.date || formatDateKey(entry.timestamp))
  const savedBy = entry.savedBy || ''
  const ts = formatTs(entry.timestamp)
  const { blocks, grandQty, grandReplace } = buildEntryBlocks(entry)
  if (!blocks.length) return
  const pairedBlocks = blocks.map((b, i) => {
    if (blocks.length % 2 === 1 && i === blocks.length - 1) {
      return b.replace('<div class="block">', '<div class="block-full">')
    }
    return b
  })
  const body =
    '<div class="bldg-title">' + bname + '</div>'
    + '<div class="meta-bar">Floor: ' + floor + ' &nbsp;|&nbsp; Date: ' + date + ' &nbsp;|&nbsp; By: ' + savedBy + ' &nbsp;|&nbsp; ' + ts + '</div>'
    + '<div class="grid">' + pairedBlocks.join('') + '</div>'
    + '<div class="grand-bar"><span>Grand Total (All)</span><span>Total Qty: <strong>' + grandQty + '</strong></span><span>Total Replace: <strong>' + grandReplace + '</strong></span></div>'
  openPrintWindow(buildPrintCSS(), body)
}

// ── KEY FIX: openRecordView now accepts optional floor, auto-selects first floor with data ──
function openRecordView(bid, floor = null) {
  recViewBuilding.value = bid
  recViewGender.value = 'Male'
  recViewWing.value = 'Left Wing'
  recShowHistory.value = false
  recViewLogEntry.value = null
  // Find floors that actually have data for this building
  const available = FLOORS.filter(f =>
    logs.value.some(l => l.buildingId === bid && l.floor === f && l.rows?.length)
  )
  // Use passed floor if valid, otherwise first available
  recViewFloor.value = (floor && available.includes(floor)) ? floor : (available[0] || 'Ground Floor')
}

// ── KEY FIX: History click navigates to correct building + floor ──
function handleHistoryClick(entry) {
  openRecordView(entry.buildingId, entry.floor)
  navTo('records')
}

function navTo(tab) {
  activeTab.value = tab
  showUserMenu.value = false
  if(tab !== 'records') { recViewBuilding.value = null }
  if(tab !== 'buildings') { selectedBuilding.value = ''; selectedFloor.value = ''; rows.value = null }
  if(tab === 'history') { historySearch.value = ''; fetchLogs() }
}

function formatDateKey(ts) { try{ return new Date(ts).toISOString().split('T')[0] }catch{ return '' } }
function formatDateNice(d) {
  try{
    if(!d) return '—'
    const [y,m,dd]=d.split('-')
    return new Date(y,m-1,dd).toLocaleDateString('en-PH',{year:'numeric',month:'long',day:'numeric'})
  }catch{ return d }
}
function formatTs(ts) { try{ return new Date(ts).toLocaleString('en-PH') }catch{ return '—' } }
function formatTimeOnly(ts) { try{ return new Date(ts).toLocaleTimeString('en-PH', {hour:'2-digit', minute:'2-digit'}) }catch{ return '' } }
async function handleLogout() { await logoutUser(); router.push('/login') }

onUnmounted(() => { if(clockInterval) clearInterval(clockInterval) })
onMounted(async () => {
  fetchLogs()
  if(auth.currentUser) {
    try{ userRole.value = await getUserRole(auth.currentUser.uid) }catch{ userRole.value='user' }
  }
  clockInterval = setInterval(() => {
    nowTime.value = new Date().toLocaleTimeString('en-PH',{hour:'2-digit',minute:'2-digit',second:'2-digit'})
  }, 1000)
})
</script>