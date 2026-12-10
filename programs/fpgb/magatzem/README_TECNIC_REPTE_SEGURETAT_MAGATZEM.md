# Repte de Seguretat — Magatzem · README tècnic
**Font de veritat:** `Repte_de_Seguretat_Magatzem.html` del ZIP aportat el desembre de 2026. **Estat al repositori:** pendent d'importar la còpia HTML exacta. Documentació elaborada a partir de la font aportada, no d'una versió anterior.

## Finalitat
Test interactiu de seguretat del magatzem per a FPGB · Operacions de Magatzem. L'HTML és autònom (CSS i JavaScript incrustats), sense backend, disponible en català, castellà i anglès. Disposa de pràctica i repte final.

## Dades i funcionament comprovats al codi
- Banc `BANK` de **145 preguntes** agrupades en **14 categories**, amb nivell `basic` (51), `situational` (61) i `specific` (33). Cada pregunta indica la resposta correcta amb la propietat `a` (índex 0–3).
- Constants: `GROUP="ARG11-A"`, `REAL_SIZE=30`, `REAL_MAX=540` s (9 minuts), `EXCELLENT_MAX=420` s (7 minuts), `PRACTICE_BASE=20`.
- Matriu `FINAL_MATRIX` i quotes `PRACTICE_QUOTAS` per seleccionar preguntes de manera equilibrada per categories.
- Per superar la prova final cal encertar les 30 preguntes al primer intent, sense errors i dins dels 9 minuts. `EXCELLENT` requereix 7 minuts o menys.
- La pràctica no equival a l'avaluació final. El programa inclou carnet de resultat i informe imprimible des del navegador.
- Preferències: `localStorage` amb claus `magatzem_lang` i `magatzem_light`. Cal evitar esborrar-les si es vol preservar la personalització.

## Codis de resultat
`buildResultCode(status)` crea un codi amb prefix **`MG1-`**, representació Base64 URL-safe del JSON i una suma de comprovació hexadecimal de 8 caràcters. El payload inclou: `v` versió, `n` nom, `c` grup, `d` data ISO, `t` temps, `e` errors, `q` preguntes, `f` encerts al primer intent, `s` estat, `l` idioma, `m` mode, `lv` nivell.

**Limitació de seguretat:** la suma de comprovació no és una signatura criptogràfica i tot el mecanisme es pot inspeccionar al navegador; és útil per a coherència del registre, no com a certificat antifrau.

## Fitxers pendents
- **Verificador de codis MG1 per al professorat:** encara no inclòs. Cal implementar-lo, provar-lo contra resultats reals de l'HTML i **no publicar-lo al repositori públic** si ha de mantenir-se privat.
- Verificació funcional en navegadors de classe, especialment impressió a PDF, descàrrega de carnet i fluxos de pràctica/repte.

## Manteniment
1. Conservar les versions `ca/es/en` de totes les preguntes i opcions.
2. Quan s'afegeixin preguntes, revisar els identificadors, els nivells, les categories i les quotes.
3. No modificar el format `MG1` sense versionar-lo i actualitzar qualsevol verificador separat.
4. No incorporar contrasenyes, respostes docents privades ni codis de control secrets al repositori públic.
5. Cada nova revisió ha de provar modes de pràctica/final, idiomes, temps, carnet i informe en navegadors reals.
