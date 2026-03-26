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
        <!-- On dashboard: plain home icon only, no dropdown -->
        <div v-if="activeTab==='dashboard'" class="nav-links">
          <button class="nav-link-btn active" title="Home">
            <i class="bi bi-house-door"></i>
          </button>
        </div>
        <!-- On other pages: home icon + dropdown to jump between features -->
        <div v-else class="home-dropdown-wrap" v-click-outside="()=>showNavMenu=false">
          <button class="nav-link-btn home-btn" :class="{open: showNavMenu}" @click="showNavMenu=!showNavMenu" title="Navigate">
            <i class="bi bi-house-door"></i>
            <i class="bi bi-chevron-down nav-chevron"></i>
          </button>
          <div class="home-dropdown" v-if="showNavMenu">
            <div class="home-dropdown-title">Go to</div>
            <button class="home-dropdown-item" :class="{active: activeTab==='buildings'}" @click="navTo('buildings'); showNavMenu=false">
              <i class="bi bi-building"></i> Buildings
            </button>
            <button class="home-dropdown-item" :class="{active: activeTab==='records'}" @click="navTo('records'); showNavMenu=false">
              <i class="bi bi-clipboard-data"></i> Monitoring Record
            </button>
            <button class="home-dropdown-item" :class="{active: activeTab==='logs'}" @click="navToLogs(); showNavMenu=false">
              <i class="bi bi-floppy"></i> Save Logs
            </button>
            <hr style="margin:6px 0;border-color:#f0f0f0;">
            <button class="home-dropdown-item" @click="navTo('dashboard'); showNavMenu=false">
              <i class="bi bi-house-door"></i> Back to Home
            </button>
          </div>
        </div>
        <!-- User pill -->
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

        <div class="hero-datetime-chip">
          <i class="bi bi-calendar3"></i>
          <span>{{ todayFull }}</span>
          <span class="hero-dt-sep">|</span>
          <i class="bi bi-clock"></i>
          <span class="hero-dt-time">{{ nowTime }}</span>
        </div>

        <div class="hero-btns">
          <button class="hero-btn" @click="navTo('buildings')">
            <i class="bi bi-building"></i> BUILDINGS
          </button>
          <button class="hero-btn" @click="navTo('records')">
            <i class="bi bi-clipboard-data"></i> MONITORING RECORD
          </button>
          <button class="hero-btn" @click="navToLogs">
            <i class="bi bi-floppy"></i> SAVE LOGS
          </button>
        </div>

      </div>
    </div>

    <!-- ══ PAGE CONTENT ══ -->
    <div class="page-wrap" v-if="activeTab!=='dashboard'">


      <!-- ── BUILDINGS — Select building, then add record ── -->
      <template v-if="activeTab==='buildings'">

        <!-- Step 1: No building selected — show list -->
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

        <!-- Step 2: Building selected — show floor picker + record form -->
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

      <!-- ── MONITORING RECORD — Building list then data table ── -->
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

        <!-- Data: building selected, show latest record with floor buttons -->
        <template v-else>
          <!-- Header -->
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:18px;flex-wrap:wrap;">
            <button class="btn-csu sm" style="background:#f3f4f6;color:#374151;border:1px solid #e5e7eb;" @click="recViewBuilding=null;">
              <i class="bi bi-arrow-left"></i> Back
            </button>
            <div style="font-family:'Poppins',sans-serif;font-size:17px;font-weight:800;color:#fff;text-shadow:0 2px 8px rgba(0,0,0,0.3);flex:1;">
              <i class="bi bi-building me-2" style="color:var(--csu-gold);"></i>{{ BUILDINGS.find(b=>b.id===recViewBuilding)?.name }}
            </div>
            <button v-if="recLatestForFloor" class="btn-csu sm" style="background:#003300;color:#f9dc07;border:1px solid rgba(249,220,7,0.5);" @click="printBuilding(recLatestForFloor)">
              <i class="bi bi-printer"></i> Print
            </button>
          </div>

          <!-- Floor buttons -->
          <div style="display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap;">
            <button v-for="f in FLOORS" :key="f"
              @click="recViewFloor=f; recViewGender='Male'; recViewWing='Left Wing'"
              :style="recViewFloor===f
                ? 'background:var(--green-800);color:var(--csu-gold);border:2px solid var(--csu-gold);'
                : 'background:rgba(255,255,255,0.1);color:#fff;border:1.5px solid rgba(255,255,255,0.25);'"
              style="padding:7px 20px;border-radius:8px;font-family:Poppins,sans-serif;font-size:12px;font-weight:700;cursor:pointer;transition:all 0.15s;">
              {{ f }}
            </button>
          </div>

          <!-- Latest record for selected floor -->
          <template v-if="recLatestForFloor">
            <div class="sheet-header">
              <div style="flex:1;display:flex;flex-wrap:wrap;gap:14px;align-items:center;">
                <label v-for="g in GENDERS" :key="g" class="sheet-checkbox-label">
                  <input type="checkbox" :checked="recViewGender===g" @change="recViewGender=g" class="sheet-checkbox"
                    :style="g==='Male'?'accent-color:#1d4ed8;':'accent-color:#be185d;'" />
                  <span :style="g==='Male'?'color:#1d4ed8;':'color:#be185d;'">{{ g }}</span>
                </label>
                <label v-for="w in WINGS_ALL" :key="w" class="sheet-checkbox-label">
                  <input type="checkbox" :checked="recViewWing===w" @change="recViewWing=w" class="sheet-checkbox" />{{ w }}
                </label>
                <div style="margin-left:auto;display:flex;gap:10px;flex-wrap:wrap;">
                  <span style="font-size:11px;color:#9ca3af;"><i class="bi bi-calendar3 me-1"></i>{{ formatDateNice(recLatestForFloor.date || formatDateKey(recLatestForFloor.timestamp)) }}</span>
                  <span style="font-size:11px;color:#9ca3af;"><i class="bi bi-person-circle me-1"></i>{{ recLatestForFloor.savedBy }}</span>
                </div>
              </div>
            </div>
            <div class="table-scroll" style="border:1.5px solid var(--csu-green);border-top:none;border-radius:0 0 12px 12px;margin-bottom:16px;">
              <table class="cr-sheet-table" :class="recViewGender==='Male'?'table-male':'table-female'">
                <caption :class="recViewGender==='Male'?'caption-male':'caption-female'">
                  <i :class="recViewGender==='Male'?'bi bi-gender-male':'bi bi-gender-female'" style="margin-right:6px;"></i>
                  {{ recViewGender }}{{ recViewBuilding===LIBRARY_ID?' — '+recViewWing:'' }}
                </caption>
                <thead><tr><th>Item</th><th style="text-align:center;width:120px;">Qty.</th><th style="text-align:center;width:120px;">Replace</th></tr></thead>
                <tbody>
                  <tr v-for="(row,i) in recViewRows" :key="i">
                    <td class="cell-item">{{ row.item }}</td>
                    <td class="cell-num" style="font-weight:700;font-family:'DM Mono',monospace;">{{ row.qty||0 }}</td>
                    <td class="cell-num" style="font-weight:700;font-family:'DM Mono',monospace;">{{ row.replace||0 }}</td>
                  </tr>
                </tbody>
                <tfoot>
                  <tr class="total-row">
                    <td style="text-align:right;font-weight:800;font-size:13px;letter-spacing:0.5px;padding:11px 16px;">TOTAL</td>
                    <td class="cell-num" style="font-weight:800;font-size:15px;">{{ recViewRows.reduce((s,r)=>s+(Number(r.qty)||0),0) }}</td>
                    <td class="cell-num" style="font-weight:800;font-size:15px;">{{ recViewRows.reduce((s,r)=>s+(Number(r.replace)||0),0) }}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
            <div class="log-grand-total">
              <span><i class="bi bi-calculator me-1"></i>Grand Total (All)</span>
              <span>Total Qty: <strong>{{ recViewLogEntry.rows.reduce((s,r)=>s+(Number(r.qty)||0),0) }}</strong></span>
              <span>Total Replace: <strong>{{ recViewLogEntry.rows.reduce((s,r)=>s+(Number(r.replace)||0),0) }}</strong></span>
            </div>
          </template>

          <div v-else class="csu-card" style="text-align:center;padding:48px 20px;color:#aaa;">
            <i class="bi bi-inbox" style="font-size:40px;display:block;margin-bottom:12px;color:#d1d5db;"></i>
            <p style="font-size:14px;font-weight:500;">No record found for {{ recViewFloor }}.</p>
          </div>
        </template>
      </template>

      <!-- ── SAVE LOGS ── -->
      <template v-if="activeTab==='logs'">
        <template v-if="!selectedLogDate">
          <div style="display:flex;align-items:center;justify-content:flex-end;gap:10px;margin-bottom:16px;">
            <button class="btn-csu sm" @click="fetchLogs" :disabled="loadingLogs">
              <i class="bi bi-arrow-clockwise"></i> Refresh
            </button>
          </div>
          <div v-if="loadingLogs" style="text-align:center;padding:40px;">
            <div class="spinner-border text-success" style="width:28px;height:28px;"></div>
          </div>
          <div v-else-if="!logDates.length" class="csu-card" style="text-align:center;padding:60px;color:#aaa;">
            <i class="bi bi-inbox" style="font-size:44px;display:block;margin-bottom:12px;color:#d1d5db;"></i>
            <p style="font-size:15px;font-weight:600;color:#374151;">No saved records yet.</p>
            <p style="font-size:13px;color:#9ca3af;margin-top:8px;">Go to <strong style="color:#003300;">Monitoring Record</strong>, fill in data, and click <strong>SAVE RECORD</strong>.</p>
          </div>
          <div v-else class="date-grid">
            <div v-for="dateEntry in logDates" :key="dateEntry.date" class="date-card" @click="openLogDate(dateEntry.date)">
              <div class="date-card-icon"><i class="bi bi-calendar3-event"></i></div>
              <div class="date-card-date">{{ formatDateNice(dateEntry.date) }}</div>
              <div class="date-card-meta">
                <span><i class="bi bi-floppy me-1"></i>{{ dateEntry.count }} save(s)</span>
                <span><i class="bi bi-building me-1"></i>{{ dateEntry.buildings.join(', ') }}</span>
              </div>
              <div class="date-card-arrow"><i class="bi bi-chevron-right"></i></div>
            </div>
          </div>
        </template>

        <template v-else-if="selectedLogDate && !selectedLogBuilding">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:18px;flex-wrap:wrap;">
            <button class="btn-csu sm" style="background:#f3f4f6;color:#374151;border:1px solid #e5e7eb;" @click="selectedLogDate=null;selectedLogBuilding=null;selectedLogFloor=null;logBuildingSearch=''">
              <i class="bi bi-arrow-left"></i> Back to Dates
            </button>
            <div style="font-family:'Poppins',sans-serif;font-size:18px;font-weight:800;color:#fff;text-shadow:0 2px 8px rgba(0,0,0,0.3);flex:1;">
              <i class="bi bi-calendar3-event me-2" style="color:var(--csu-gold);"></i>{{ formatDateNice(selectedLogDate) }}
            </div>
            <button class="btn-csu sm" style="background:#003300;color:#f9dc07;border:1px solid rgba(249,220,7,0.5);" @click="printLog">
              <i class="bi bi-printer"></i> Print All
            </button>

          </div>
          <div style="position:relative;max-width:420px;margin-bottom:14px;">
            <i class="bi bi-search" style="position:absolute;left:13px;top:50%;transform:translateY(-50%);color:#9ca3af;font-size:13px;pointer-events:none;"></i>
            <input v-model="logBuildingSearch" type="text" placeholder="Search building…"
              style="width:100%;padding:10px 14px 10px 38px;border:1.5px solid #e5e7eb;border-radius:10px;font-size:13px;font-family:'Poppins',sans-serif;background:#fff;color:#1c1917;outline:none;box-shadow:0 2px 8px rgba(0,0,0,0.08);"
              @focus="$event.target.style.borderColor='#009900'"
              @blur="$event.target.style.borderColor='#e5e7eb'" />
          </div>
          <div v-if="filteredLogBuildings.length" style="background:#ffffff;border:1.5px solid #e5e7eb;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.12);max-width:420px;">
            <div v-for="(bEntry, idx) in filteredLogBuildings" :key="bEntry.key"
                 @click="selectedLogBuilding = bEntry.key; selectedLogFloor = bEntry.floors[0]"
                 :style="idx < filteredLogBuildings.length-1 ? 'border-bottom:1px solid #f3f4f6;' : ''"
                 style="display:flex;align-items:center;gap:14px;padding:12px 16px;cursor:pointer;transition:background 0.15s;"
                 @mouseenter="$event.currentTarget.style.background='#f0fdf4'"
                 @mouseleave="$event.currentTarget.style.background='transparent'">
              <div style="width:36px;height:36px;border-radius:8px;background:#f0fdf4;border:1.5px solid #b7e4c7;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                <i class="bi bi-building" style="font-size:15px;color:#003300;"></i>
              </div>
              <div style="flex:1;min-width:0;">
                <div style="font-family:'Poppins',sans-serif;font-size:13px;font-weight:700;color:#1c1917;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">{{ bEntry.buildingName }}</div>
                <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:5px;">
                  <span v-for="f in bEntry.floors" :key="f"
                    style="display:inline-flex;align-items:center;gap:4px;background:#f0fdf4;border:1px solid #b7e4c7;color:#003300;border-radius:20px;font-size:10px;font-weight:600;padding:2px 9px;cursor:pointer;"
                    @click.stop="selectedLogBuilding = bEntry.key; selectedLogFloor = f">
                    <i class="bi bi-layers" style="font-size:9px;"></i> {{ f }}
                  </span>
                </div>
              </div>
              <i class="bi bi-chevron-right" style="font-size:13px;color:#9ca3af;flex-shrink:0;"></i>
            </div>
          </div>
          <div v-else style="text-align:center;padding:40px;color:rgba(255,255,255,0.6);">
            No buildings match "<strong>{{ logBuildingSearch }}</strong>"
          </div>
        </template>

        <template v-else-if="selectedLogDate && selectedLogBuilding">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:24px;">
            <button class="btn-csu sm" style="background:#f3f4f6;color:#374151;border:1px solid #e5e7eb;" @click="selectedLogBuilding=null">
              <i class="bi bi-arrow-left"></i> Back to Buildings
            </button>
            <button v-if="selectedLogEntry" class="btn-csu sm" style="background:#003300;color:#f9dc07;border:1px solid rgba(249,220,7,0.5);" @click="printBuilding(selectedLogEntry)">
              <i class="bi bi-printer"></i> Print
            </button>
          </div>
          <template v-if="selectedLogEntry && selectedLogEntry.rows && selectedLogEntry.rows.length">
            <div class="sheet-header">
              <div style="flex:1;">
                <div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center;">
                  <label v-for="f in (selectedLogBuildingEntry?.floors || [])" :key="f" class="sheet-checkbox-label">
                    <input type="checkbox" :checked="(selectedLogFloor||selectedLogBuildingEntry?.floors[0])===f" @change="selectedLogFloor=f" class="sheet-checkbox" />{{ f }}
                  </label>
                  <label v-for="g in GENDERS" :key="g" class="sheet-checkbox-label">
                    <input type="checkbox" :checked="selectedLogGender===g" @change="selectedLogGender=g" class="sheet-checkbox"
                           :style="g==='Male' ? 'accent-color:#1d4ed8;' : 'accent-color:#be185d;'" />
                    <span :style="g==='Male' ? 'color:#1d4ed8;' : 'color:#be185d;'">{{ g }}</span>
                  </label>
                  <label v-for="w in WINGS_ALL" :key="w" class="sheet-checkbox-label">
                    <input type="checkbox" :checked="selectedLogWing===w" @change="selectedLogWing=w" class="sheet-checkbox" />{{ w }}
                  </label>
                </div>
                <div style="margin-top:10px;display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
                  <span class="sheet-date"><i class="bi bi-calendar3 me-1"></i>{{ formatDateNice(selectedLogDate) }}</span>
                  <span style="font-size:11px;color:#9ca3af;"><i class="bi bi-person-circle me-1"></i>{{ selectedLogEntry.savedBy }}</span>
                  <span style="font-size:11px;color:#9ca3af;"><i class="bi bi-clock me-1"></i>{{ formatTs(selectedLogEntry.timestamp) }}</span>
                </div>
              </div>
            </div>
            <div class="table-scroll" style="border:1.5px solid var(--csu-green);border-top:none;border-radius:0 0 12px 12px;margin-bottom:16px;">
              <table class="cr-sheet-table" :class="selectedLogGender==='Male' ? 'table-male' : 'table-female'">
                <caption :class="selectedLogGender==='Male' ? 'caption-male' : 'caption-female'">
                  <i :class="selectedLogGender==='Male' ? 'bi bi-gender-male' : 'bi bi-gender-female'" style="margin-right:6px;"></i>
                  {{ selectedLogGender }} — {{ selectedLogWing }}
                </caption>
                <thead><tr><th>Item</th><th style="text-align:center;width:120px;">Qty.</th><th style="text-align:center;width:120px;">Replace</th></tr></thead>
                <tbody>
                  <tr v-for="(r,ri) in selectedLogEntry.rows.filter(r=>r.gender===selectedLogGender&&r.wing===selectedLogWing)" :key="ri">
                    <td class="cell-item">{{ r.item }}</td>
                    <td style="text-align:center;font-weight:700;font-family:'DM Mono',monospace;font-size:14px;">{{ r.qty||0 }}</td>
                    <td style="text-align:center;font-weight:700;font-family:'DM Mono',monospace;font-size:14px;">{{ r.replace||0 }}</td>
                  </tr>
                </tbody>
                <tfoot>
                  <tr class="total-row">
                    <td style="text-align:right;font-weight:800;font-size:12px;letter-spacing:0.5px;padding:11px 16px;">TOTAL</td>
                    <td style="text-align:center;font-weight:800;font-size:16px;">{{ selectedLogEntry.rows.filter(r=>r.gender===selectedLogGender&&r.wing===selectedLogWing).reduce((s,r)=>s+(Number(r.qty)||0),0) }}</td>
                    <td style="text-align:center;font-weight:800;font-size:16px;">{{ selectedLogEntry.rows.filter(r=>r.gender===selectedLogGender&&r.wing===selectedLogWing).reduce((s,r)=>s+(Number(r.replace)||0),0) }}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
            <div class="log-grand-total">
              <span><i class="bi bi-calculator me-1"></i>Grand Total (All)</span>
              <span>Total Qty: <strong>{{ selectedLogEntry.rows.reduce((s,r)=>s+(Number(r.qty)||0),0) }}</strong></span>
              <span>Total Replace: <strong>{{ selectedLogEntry.rows.reduce((s,r)=>s+(Number(r.replace)||0),0) }}</strong></span>
            </div>
          </template>
        </template>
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

const logoSrc            = '/logo.png'
const activeTab          = ref('dashboard')
const userRole           = ref('user')
const showUserMenu       = ref(false)
const showNavMenu        = ref(false)
const nowTime            = ref(new Date().toLocaleTimeString('en-PH', { hour:'2-digit', minute:'2-digit', second:'2-digit' }))
let clockInterval        = null
const selectedGender     = ref('Male')
const selectedWing       = ref('Left Wing')
const buildingSearch     = ref('')
const selectedLogDate    = ref(null)
const selectedLogBuilding = ref(null)
const selectedLogFloor   = ref(null)
const selectedLogGender  = ref('Male')
const selectedLogWing    = ref('Left Wing')
const logBuildingSearch  = ref('')
const selectedBuilding   = ref('')
const selectedFloor      = ref('')
const rows               = ref(null)
const previousRows       = ref(null)
const logs               = ref([])
const saving             = ref(false)
const autoSaveStatus     = ref('')
let autoSaveTimer        = null
const loadingData        = ref(false)
const loadingLogs        = ref(false)
const savedMsg           = ref('')
const saveError          = ref('')

// Monitoring Record view state
const recViewBuilding    = ref(null)
const recViewGender      = ref('Male')
const recViewWing        = ref('Left Wing')
const recViewLogEntry    = ref(null)
const recViewFloor       = ref('Ground Floor')

const userName     = computed(() => auth.currentUser?.displayName || auth.currentUser?.email || 'User')
const buildingName = computed(() => BUILDINGS.find(b => b.id === selectedBuilding.value)?.name || '')
const todayKey     = computed(() => new Date().toISOString().split('T')[0])
const today        = computed(() => new Date().toLocaleDateString('en-PH', { year:'numeric', month:'long', day:'numeric' }))
const todayFull    = computed(() => new Date().toLocaleDateString('en-PH', { weekday:'long', year:'numeric', month:'long', day:'numeric' }))
const totalQty     = computed(() => filteredRows.value.reduce((s,r) => s+(Number(r.qty)||0), 0))
const totalReplace = computed(() => filteredRows.value.reduce((s,r) => s+(Number(r.replace)||0), 0))
const filteredRows = computed(() => rows.value ? rows.value.filter(r => r.wing===selectedWing.value && r.gender===selectedGender.value) : [])
const buildingSummaryCards = computed(() => {
  // Get the most recent log entry per building
  const map = {}
  logs.value.forEach(l => {
    if (!l.rows?.length) return
    const bid = l.buildingId
    if (!map[bid] || (l.timestamp||0) > (map[bid].timestamp||0)) {
      map[bid] = l
    }
  })
  return Object.values(map).map(l => {
    const totalQty     = l.rows.reduce((s,r)=>s+(Number(r.qty)||0),0)
    const totalReplace = l.rows.reduce((s,r)=>s+(Number(r.replace)||0),0)
    const date         = l.date || formatDateKey(l.timestamp)
    return {
      buildingId:    l.buildingId,
      buildingName:  BUILDINGS.find(b=>b.id===l.buildingId)?.name || l.buildingId,
      floor:         l.floor || '',
      date,
      savedBy:       l.savedBy || '',
      totalQty,
      totalReplace,
      isToday:       date === todayKey.value
    }
  }).sort((a,b) => b.date.localeCompare(a.date) || a.buildingName.localeCompare(b.buildingName))
})
const buildingsWithRecords = computed(() => {
  const ids = new Set(logs.value.filter(l => l.rows?.length).map(l => l.buildingId))
  const q = buildingSearch.value.trim().toLowerCase()
  return BUILDINGS
    .filter(b => ids.has(b.id) && (!q || b.name.toLowerCase().includes(q)))
    .sort((a,b) => a.name.localeCompare(b.name))
})
const recBuildingLogs = computed(() => {
  if (!recViewBuilding.value) return []
  return logs.value
    .filter(l => l.buildingId === recViewBuilding.value && l.rows?.length)
    .sort((a,b) => (b.timestamp||0) - (a.timestamp||0))
})
const recLatestForFloor = computed(() => {
  if (!recViewBuilding.value || !recViewFloor.value) return null
  return logs.value
    .filter(l => l.buildingId === recViewBuilding.value && l.floor === recViewFloor.value && l.rows?.length)
    .sort((a,b) => (b.timestamp||0) - (a.timestamp||0))[0] || null
})
const recViewRows = computed(() => {
  const entry = recViewLogEntry.value || recLatestForFloor.value
  if (!entry?.rows) return []
  return entry.rows.filter(r => r.gender === recViewGender.value && r.wing === recViewWing.value)
})
const sortedBuildings = computed(() => {
  const q = buildingSearch.value.trim().toLowerCase()
  const list = q ? BUILDINGS.filter(b => b.name.toLowerCase().includes(q)) : [...BUILDINGS]
  return list.sort((a,b) => a.name.localeCompare(b.name))
})
const logDates = computed(() => {
  const map = {}
  logs.value.filter(l => l.rows?.length).forEach(l => {
    const d = l.date || formatDateKey(l.timestamp)
    if (!map[d]) map[d] = { date: d, count: 0, buildings: [] }
    map[d].count++
    const bname = BUILDINGS.find(b => b.id === l.buildingId)?.name || l.buildingId
    if (!map[d].buildings.includes(bname)) map[d].buildings.push(bname)
  })
  return Object.values(map).sort((a,b) => b.date.localeCompare(a.date))
})
const logBuildingsForDate = computed(() => {
  if (!selectedLogDate.value) return []
  const map = {}
  logs.value.forEach(l => {
    if (!l.rows?.length) return
    const d = l.date || formatDateKey(l.timestamp)
    if (d !== selectedLogDate.value) return
    if (!map[l.buildingId]) map[l.buildingId] = { key: l.buildingId, buildingId: l.buildingId, buildingName: BUILDINGS.find(b=>b.id===l.buildingId)?.name||l.buildingId, floors: [] }
    if (!map[l.buildingId].floors.includes(l.floor)) map[l.buildingId].floors.push(l.floor)
  })
  return Object.values(map).sort((a,b) => a.buildingName.localeCompare(b.buildingName))
})
const filteredLogBuildings = computed(() => {
  const q = logBuildingSearch.value.trim().toLowerCase()
  return q ? logBuildingsForDate.value.filter(b=>b.buildingName.toLowerCase().includes(q)) : logBuildingsForDate.value
})
const selectedLogBuildingEntry = computed(() => logBuildingsForDate.value.find(b=>b.key===selectedLogBuilding.value)||null)
const selectedLogEntry = computed(() => {
  if (!selectedLogDate.value || !selectedLogBuilding.value) return null
  const entry = selectedLogBuildingEntry.value; if (!entry) return null
  const floor = selectedLogFloor.value || entry.floors[0]
  return logs.value.filter(l => { const d=l.date||formatDateKey(l.timestamp); return d===selectedLogDate.value&&l.buildingId===entry.buildingId&&l.floor===floor&&l.rows?.length })[0]||null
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
    if(snap.exists()&&snap.val().rows) { const saved=snap.val().rows; fresh.forEach(row=>{ const m=saved.find(s=>s.item===row.item&&s.gender===row.gender&&(s.wing===row.wing||(!s.wing&&row.wing==='Left Wing'))); if(m){row.qty=m.qty??'';row.replace=m.replace??''} }) }
    rows.value=JSON.parse(JSON.stringify(fresh)); previousRows.value=JSON.parse(JSON.stringify(fresh))
  } catch { rows.value=makeRows() }
  loadingData.value=false
}
function triggerAutoSave() {
  if(!selectedBuilding.value||!selectedFloor.value||!rows.value) return
  autoSaveStatus.value='saving'; if(autoSaveTimer) clearTimeout(autoSaveTimer)
  autoSaveTimer=setTimeout(async()=>{ await handleSave(true) },1200)
}
async function handleSave(isAuto=false) {
  saving.value=true; if(!isAuto){savedMsg.value='';saveError.value=''}
  try {
    const key=`${selectedBuilding.value}__${selectedFloor.value.replace(/\s+/g,'_')}__${todayKey.value}`
    const changes=detectChanges(previousRows.value,rows.value)
    await set(dbRef(db,`cr_records/${key}`),{buildingId:selectedBuilding.value,floor:selectedFloor.value,date:todayKey.value,rows:rows.value,updatedBy:userName.value,updatedAt:Date.now()})
    await set(dbRef(db,`cr_logs/${key}`),{buildingId:selectedBuilding.value,floor:selectedFloor.value,date:todayKey.value,savedBy:userName.value,timestamp:Date.now(),changes,rows:rows.value})
    fetchLogs(); previousRows.value=JSON.parse(JSON.stringify(rows.value))
    if(isAuto){autoSaveStatus.value='saved';setTimeout(()=>autoSaveStatus.value='',3000)}
    else{savedMsg.value=`Record saved for ${today.value}!`;setTimeout(()=>savedMsg.value='',4000)}
  } catch(e){ console.error(e); if(!isAuto) saveError.value='Save failed. Check Firebase config.' }
  saving.value=false
}
async function fetchLogs() {
  loadingLogs.value=true; logs.value=[]
  try {
    const snap=await get(dbRef(db,'cr_logs'))
    if(snap.exists()){ const raw=snap.val(); const arr=Array.isArray(raw)?raw.filter(Boolean).map((v,i)=>({id:String(i),...v})):Object.entries(raw).map(([k,v])=>({id:k,...v})); arr.sort((a,b)=>(b.timestamp||0)-(a.timestamp||0)); logs.value=arr }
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
      // Skip section only if ALL items are 0
      const sectionHasData = rows.some(r => (Number(r.qty)||0) > 0 || (Number(r.replace)||0) > 0)
      if (!sectionHasData) continue
      const isMale = gender === 'Male'
      const hdrColor = isMale ? '#1d4ed8' : '#be185d'
      const ftrColor = isMale ? '#1e3a8a' : '#831843'
      const ftrText  = isMale ? '#bfdbfe'  : '#fbcfe8'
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

  // Make odd block (last one alone) span full width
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

function printLog() {
  if (!selectedLogDate.value) return
  const dateEntries = logs.value.filter(l => {
    if (!l.rows || !l.rows.length || !hasData(l.rows)) return false
    const d = l.date || formatDateKey(l.timestamp)
    return d === selectedLogDate.value
  })
  if (!dateEntries.length) return
  printEntries(dateEntries, formatDateNice(selectedLogDate.value))
}

function printAllData() {
  const allEntries = logs.value.filter(l => l.rows && l.rows.length && hasData(l.rows))
  if (!allEntries.length) return
  printEntries(allEntries, "All Dates")
}

function printEntries(entries, title) {
  const sorted = [...entries].sort((a, b) => {
    const da = a.date || formatDateKey(a.timestamp)
    const db2 = b.date || formatDateKey(b.timestamp)
    if (db2 !== da) return db2.localeCompare(da)
    const ba = BUILDINGS.find(x => x.id === a.buildingId)?.name || ""
    const bb = BUILDINGS.find(x => x.id === b.buildingId)?.name || ""
    return ba.localeCompare(bb)
  })
  let bodyHtml = '<div class="date-title">' + title + '</div>'
  let totalQty = 0, totalReplace = 0
  for (const entry of sorted) {
    const bname = BUILDINGS.find(b => b.id === entry.buildingId)?.name || entry.buildingId
    const floor = entry.floor || ""
    const date = formatDateNice(entry.date || formatDateKey(entry.timestamp))
    const savedBy = entry.savedBy || ""
    const ts = formatTs(entry.timestamp)
    const { blocks, grandQty, grandReplace } = buildEntryBlocks(entry)
    if (!blocks.length) continue
    totalQty += grandQty
    totalReplace += grandReplace
    const paired = blocks.map((b, i) =>
      (blocks.length % 2 === 1 && i === blocks.length - 1)
        ? b.replace('<div class="block">', '<div class="block-full">')
        : b
    )
    bodyHtml += '<div class="entry-block">'
      + '<div class="bldg-title">' + bname + '</div>'
      + '<div class="meta-bar">Floor: ' + floor + ' &nbsp;|&nbsp; Date: ' + date + ' &nbsp;|&nbsp; By: ' + savedBy + ' &nbsp;|&nbsp; ' + ts + '</div>'
      + '<div class="grid">' + paired.join("") + '</div>'
      + '</div>'
  }
  if (!totalQty && !totalReplace) return
  bodyHtml +=
    '<div class="grand-bar">'
    + '<span>Grand Total (All)</span>'
    + '<span>Total Qty: <strong>' + totalQty + '</strong></span>'
    + '<span>Total Replace: <strong>' + totalReplace + '</strong></span>'
    + '</div>'
  openPrintWindow(buildPrintCSS(), bodyHtml)
}

function openRecordView(bid) {
  recViewBuilding.value = bid
  recViewGender.value = 'Male'
  recViewWing.value = 'Left Wing'
  // Auto-select the most recent log entry so table shows immediately
  const entries = logs.value.filter(l => l.buildingId === bid && l.rows?.length)
    .sort((a,b) => (b.timestamp||0) - (a.timestamp||0))
  recViewLogEntry.value = entries[0] || null
}
function navTo(tab){ activeTab.value=tab; showUserMenu.value=false; if(tab!=='records'){ recViewBuilding.value=null } if(tab!=='buildings'){ selectedBuilding.value=''; selectedFloor.value=''; rows.value=null } }
function navToLogs(){ activeTab.value='logs'; fetchLogs(); showUserMenu.value=false }
function quickOpenBuilding(bid){ selectedBuilding.value=bid; selectedFloor.value=''; rows.value=null; activeTab.value='buildings' }
function openLogDate(date){ selectedLogDate.value=date; selectedLogBuilding.value=null; selectedLogFloor.value=null; selectedLogGender.value='Male'; selectedLogWing.value='Left Wing'; logBuildingSearch.value='' }
function formatDateKey(ts){ try{ return new Date(ts).toISOString().split('T')[0] }catch{ return '' } }
function formatDateNice(d){ try{ if(!d) return '—'; const [y,m,dd]=d.split('-'); return new Date(y,m-1,dd).toLocaleDateString('en-PH',{year:'numeric',month:'long',day:'numeric'}) }catch{ return d } }
function formatTs(ts){ try{ return new Date(ts).toLocaleString('en-PH') }catch{ return '—' } }
async function handleLogout(){ await logoutUser(); router.push('/login') }
onUnmounted(()=>{ if(clockInterval) clearInterval(clockInterval) })
onMounted(async()=>{
  fetchLogs()
  if(auth.currentUser){ try{ userRole.value=await getUserRole(auth.currentUser.uid) }catch{ userRole.value='user' } }
  clockInterval=setInterval(()=>{ nowTime.value=new Date().toLocaleTimeString('en-PH',{hour:'2-digit',minute:'2-digit',second:'2-digit'}) },1000)
})
</script>