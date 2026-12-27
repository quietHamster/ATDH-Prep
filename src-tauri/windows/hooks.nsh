; Dolphin Preparation: additions to the Tauri NSIS installer and uninstaller.
;
; Uninstall rules (agreed in the handoff):
;   - A real uninstall deletes the student's progress by default:
;       %APPDATA%\com.dolphinpreparation.atdh       (SQLite database)
;       %LOCALAPPDATA%\com.dolphinpreparation.atdh  (WebView2 cache)
;     plus app files, shortcuts and the uninstall registry entry (Tauri does those).
;   - The confirm page checkbox is relabelled "Keep my saved progress on this computer"
;     (see English.nsh). Unticked, the default, means delete.
;   - Before deleting, an interactive uninstall started from Windows Settings offers
;     "Export my progress first" by running the app in export-only mode.
;     The in-app Uninstall button already offered that, so it passes /FROMAPP to skip it.
;   - When a newer installer runs this uninstaller to replace the old version, progress
;     is ALWAYS kept, whatever the checkbox says. Upgrades must never lose history.
;   - The shared Microsoft WebView2 runtime is never touched.
;
; Command line (silent or scripted use):
;   uninstall.exe /S              delete progress (default)
;   uninstall.exe /S /KEEPDATA    keep progress
;
; How "run by a newer installer" is detected: a normal uninstall (Settings > Apps, the
; Start menu, or the in-app button) copies uninstall.exe to %TEMP% and runs the copy, so
; $EXEDIR is a temp folder. A Tauri installer replacing an old version runs uninstall.exe
; in place with _?=, so $EXEDIR equals $INSTDIR. Tauri's own updater passes /UPDATE.

Var AtdhDeleteData
Var AtdhArg

!macro NSIS_HOOK_PREUNINSTALL
  StrCpy $AtdhDeleteData 1

  ${If} $UpdateMode = 1
    StrCpy $AtdhDeleteData 0
  ${ElseIf} $EXEDIR == $INSTDIR
    StrCpy $AtdhDeleteData 0
    DetailPrint "Uninstall started by an installer (upgrade or repair): keeping saved progress."
  ${Else}
    ; Tauri stores the checkbox (and /DELETEAPPDATA) in $DeleteAppDataCheckboxState.
    ; Our label turns that checkbox into "Keep my saved progress".
    ${If} $DeleteAppDataCheckboxState = 1
      StrCpy $AtdhDeleteData 0
    ${EndIf}
    ClearErrors
    ${GetOptions} $InstallerArgs "/DELETEAPPDATA" $AtdhArg
    ${IfNot} ${Errors}
      StrCpy $AtdhDeleteData 1
    ${EndIf}
    ClearErrors
    ${GetOptions} $InstallerArgs "/KEEPDATA" $AtdhArg
    ${IfNot} ${Errors}
      StrCpy $AtdhDeleteData 0
    ${EndIf}
  ${EndIf}

  ; Offer an export before deleting, unless silent, passive, or started from the app.
  ${If} $AtdhDeleteData = 1
  ${AndIfNot} ${Silent}
  ${AndIf} $PassiveMode <> 1
    ClearErrors
    ${GetOptions} $InstallerArgs "/FROMAPP" $AtdhArg
    ${If} ${Errors}
    ${AndIf} ${FileExists} "$APPDATA\${BUNDLEID}\dolphin-preparation-atdh.sqlite3"
    ${AndIf} ${FileExists} "$INSTDIR\${MAINBINARYNAME}.exe"
      MessageBox MB_YESNO|MB_ICONQUESTION "Uninstalling deletes your saved practice history from this computer.$\r$\n$\r$\nDo you want to export your progress to a spreadsheet (CSV) file first?" /SD IDNO IDNO atdh_skip_export
        DetailPrint "Exporting progress before uninstall..."
        ExecWait '"$INSTDIR\${MAINBINARYNAME}.exe" --export-progress'
      atdh_skip_export:
    ${EndIf}
  ${EndIf}

  ; Hand the decision to Tauri's own cleanup step, which deletes both data folders
  ; and the installer's registry leftovers when this is 1.
  StrCpy $DeleteAppDataCheckboxState $AtdhDeleteData
!macroend

!macro NSIS_HOOK_POSTUNINSTALL
  ${If} $AtdhDeleteData = 1
    SetShellVarContext current
    ; WebView2 helper processes can hold the cache for a moment after the app closes.
    ; Try again once if Tauri's delete left anything behind.
    ${If} ${FileExists} "$LOCALAPPDATA\${BUNDLEID}\*.*"
    ${OrIf} ${FileExists} "$APPDATA\${BUNDLEID}\*.*"
      Sleep 2000
      RmDir /r "$APPDATA\${BUNDLEID}"
      RmDir /r "$LOCALAPPDATA\${BUNDLEID}"
    ${EndIf}
    ${If} ${FileExists} "$LOCALAPPDATA\${BUNDLEID}\*.*"
    ${OrIf} ${FileExists} "$APPDATA\${BUNDLEID}\*.*"
      DetailPrint "Some Dolphin Preparation data could not be removed. Close any Dolphin Preparation windows and delete these folders by hand:"
      DetailPrint "  $APPDATA\${BUNDLEID}"
      DetailPrint "  $LOCALAPPDATA\${BUNDLEID}"
    ${Else}
      DetailPrint "Saved progress and cache removed."
    ${EndIf}
  ${Else}
    DetailPrint "Saved progress kept in $APPDATA\${BUNDLEID}"
  ${EndIf}
!macroend
