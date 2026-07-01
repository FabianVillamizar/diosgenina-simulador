# Hechos verificados — Proyecto Diosgenina / Semillero Pharmactive
Última actualización: sesión de reconstrucción de decks (post-corrección).
Regla: ninguna tarjeta futura cita un número que no esté aquí o en un paper leído completo en esta sesión.

## 1. Cinética de hidrólisis ácida — VERIFICADO EN TEXTO COMPLETO (Taylor 2000)
- Rothrock 1957 (2N HCl): máximo rendimiento a **2h de reflujo**. Condiciones más vigorosas (más tiempo o más ácido) → producto más coloreado y de menor punto de fusión (señal de degradación).
- **Taylor et al. 2000 — leído completo. Sistema IDÉNTICO al protocolo del semillero: H₂SO₄ 1M en iPrOH 70%, 100°C.** Cita textual: "This experiment indicated that 2h of heating was optimal. Dienes increased gradually with time, and they were particularly high in the 12h samples. Subsequent hydrolysis experiments with sulfuric acid were performed for 2h."
- El mismo paper confirma que en H₂SO₄ ACUOSO (sin alcohol) la recuperación de diosgenina y yamogenina aumentó hasta las 6h (con aumento paralelo de dienos) — este es un sistema DISTINTO al del protocolo, no lo contradice.
- **Ratio óptimo de iPrOH confirmado independientemente**: Taylor 2000 probó 20-100% iPrOH y concluyó "the optimum composition appeared to be 60-80% 2-propanol, and a 70% 2-propanol mixture was selected" — esto VALIDA con evidencia directa el 70:30 del protocolo (no es un valor arbitrario). Con iPrOH puro (>99%) el rendimiento cae al nivel de agua pura.
- Peng et al. 2011 (H₂SO₄ 0.8M, 120°C, condiciones distintas): óptimo a 6h, cae después por conversión a dieno.
- Yamauchi 1959: el rendimiento del dieno va de 2.9% a 67.0% según tiempo/concentración de ácido — la ventana segura es estrecha.
- **CONCLUSIÓN PARA TARJETAS**: el protocolo usa 4h asumiendo el límite de degradación en 6h (Peng, sistema distinto), pero en el sistema de solvente IDÉNTICO al protocolo (Taylor 2000, mismo ácido, mismo alcohol, misma temperatura), el óptimo verificado es 2h, con dienos marcadamente altos a las 12h. Esto es tensión real y bien documentada, no error de cita — tratar como caso_problema de nivel 4: recomendar verificación empírica directa (punto de muestreo a 2h además de 4h) en vez de asumir cualquiera de los dos valores.

## 2. Solubilidad de diosgenina en solventes orgánicos
- Chen et al. 2012 — ranking correcto (CORRECCIÓN: "acetic ether" = acetato de etilo, NO ácido acético — es un anglicismo antiguo):
  **acetato de etilo > propil acetato > (acetona ≈ isopropanol ≈ etanol 95%, similares entre sí) > metanol**
- Chen et al. 2014 (NRTL): en n-alcoholes homólogos, 1-propanol > etanol > metanol; n-alcoholes > alcoholes ramificados (1-propanol > isopropanol).
- DCM no aparece en los rankings experimentales directos pero funciona por polaridad intermedia compatible.
- **CONTROVERSIA ACTIVA (usar como dato_extra N4)**: la solubilidad ACUOSA de diosgenina reportada difiere en TRES ÓRDENES DE MAGNITUD entre fuentes: 0.7 ng/mL (Pawar 2020, Sun 2021) vs 0.95 µg/mL = 950 ng/mL (Mohammed 2023). No hay consenso — no citar un valor único como si fuera exacto.

## 3. Tamaño de partícula
- NO existe un óptimo universal de 0.5mm respaldado directamente.
- Yan et al. 2013: zona funcional 0.15–0.38mm.
- Nazir et al. 2021 (Box-Behnken, *D. deltoidea*): óptimo real = **1.25mm** (rango probado 0.5–2.05mm).
- Mishra & Gaikar 2004: partículas muy finas (22-85 mesh) absorben agua y forman pasta espesa, dificultan el manejo; dan más rendimiento (62%→76%) pero MENOR pureza por coextracción de impurezas.
- **CONCLUSIÓN**: 0.5mm está en zona funcional general pero no es "el" óptimo de ningún estudio citado — es un compromiso práctico, no un valor validado por RSM para este sistema.

## 4. Dioscorina — punto isoeléctrico
- NO hay un pI único. Rango documentado real: **3.2 a 7.1** entre >30 isoformas (Sharma & Deswal 2021).
- Kao et al. 2012: 5.94–4.33 (seis especies distintas).
- Liu et al. 2017: 6.17–7.02 (teórico, por secuencia génica, *D. alata*).
- Tang 2020 / Hu 2018: proteína soluble de ñame (dioscorina mayoritaria), mínima solubilidad ~pH 3.5.
- **CONCLUSIÓN**: usar "rango 3.2–7.1, varía por isoforma y especie" — nunca fijar "5.2-5.8" como si fuera universal.

## 5. Antipardeamiento — PPO — VERIFICADO EN TEXTO COMPLETO (Egwim 2013)
- Egwim et al. 2013 (*D. rotundata*, harina, 0.02M ascórbico): metabisulfito de sodio = inhibición COMPLETA del pardeamiento. El ácido ascórbico NO inhibió el pardeamiento visualmente y de hecho lo AUMENTÓ respecto al control.
- **MECANISMO CONFIRMADO (no es contradicción entre estudios, es un mecanismo real)**: el ascórbico SÍ inhibió parcialmente la actividad enzimática de la PPO (dato cuantitativo: actividad PPO significativamente menor que el control, aunque mayor que con metabisulfito). PERO el pardeamiento visual aumentó de todos modos, porque — cita textual — "Ascorbic Acid, an antioxidant, is more readily oxidized than phenols and thus tends to form deep brown colour even before the phenols are used as substrates." Es decir: hay dos vías de pardeamiento corriendo en paralelo — la enzimática (PPO+fenoles, sí parcialmente inhibida) y la no-enzimática (autooxidación del propio ascórbico a productos oscuros), y esta segunda vía domina el resultado visual en *D. rotundata*.
- Li et al. 2015 (ñame Jipicao): bisulfito, ácido ascórbico y L-cisteína = inhibidores fuertes (>94% a 1mM). Ácido cítrico = efecto débil. (Esta especie NO muestra el problema de autooxidación observado en Egwim — posible variación específica.)
- Peng et al. 2019 (*D. alata*): L-cisteína > ácido ascórbico > sulfito de sodio.
- **CONCLUSIÓN**: la solución cítrico-ascórbica del protocolo puede estar generando pardeamiento no-enzimático por autooxidación del propio ascórbico, independientemente de si inhibe o no la PPO — mecanismo verificado en *D. rotundata* específicamente, la especie principal del semillero. Vale la pena verificar visualmente si el polvo "con antipardeamiento" es realmente más claro que el "sin antipardeamiento", o si ocurre lo mismo que en Egwim. Interferencia analítica confirmada por separado (Jiang & Penner 2021): el ascórbico reduce quinonas ya formadas de vuelta a difenoles — puede generar artefactos en el propio ensayo colorimétrico Baccou.

## 6. Colorimetría — Baccou vs Liebermann-Burchard
- LB: mecanismo bien establecido (protonación del OH → carbocatión → producto conjugado), color azul-verde para esteroides insaturados/triterpenos.
- Anisaldehído-H₂SO₄ (Baccou): mecanismo NO completamente elucidado en la literatura general — reactivo "universal" sensible a nucleófilos, posiblemente vía cationes ciclopentenílicos.
- Villagomez et al. 2025 reporta máximo de absorbancia en **~460nm** para sapogeninas esteroidales con este método — distinto de los 430nm del protocolo Baccou específico. Verificar contra Baccou 1977 original antes de fijar 430nm como número absoluto en tarjetas.

## 7. Historia — Russell Marker
- Método ORIGINAL de 1940: extracción del glucósido intacto con ETANOL primero, hidrólisis ácida DESPUÉS. NO era hidrólisis directa del tubérculo molido.
- La hidrólisis ácida in-situ directa sobre el tubérculo (parecida al protocolo del semillero) es la mejora POSTERIOR de Schering (post-1949), no el método original de Marker.
- Marker 1947: su hidrólisis ácida fuerte convertía solo ~40% del total a diosgenina+neodiosgenina utilizable — 60% se perdía en productos de degradación (pennogenina, kriptogenina, botogenina, fesogenina).

## 8. Colombia — Hata et al. 2003 y Ramos/Duarte 2015
- Colección MIXTA de 50 variedades: *D. alata*, *D. rotundata*, *D. bulbifera*, *D. trifida* — costa Atlántica/Córdoba.
- *D. rotundata* = especie más prometedora, contenido promedio de sapogeninas totales = **28.4 mg/100g DW**.
- La cifra "34% con diosgenina detectable" — su atribución exacta a *D. rotundata* específicamente (vs la colección completa) NO está clara solo con el abstract. Marcar como "verificar en texto completo" hasta confirmar.
- **NUEVO — verificado en Ramos/Duarte 2015 (leído completo)**: cita textualmente a Hata 2003 diciendo "encontraron sapogeninas en D. alata y D. rotundata" — es decir, una fuente colombiana reporta presencia en AMBAS especies, contradiciendo directamente la ausencia total de D. alata reportada por Lebot 2019 en 208 accesiones internacionales. Esto añade una pata colombiana directa a la controversia D. alata ausencia/presencia.
- Especies colombianas ADICIONALES con saponinas confirmadas (más allá de D. polygonoides), verificado en Ramos/Duarte 2015: D. coriacea (mayor contenido por TLC que D. polygonoides, 54% rendimiento de extracto en metanol — el más alto de las especies estudiadas), D. lehmannii, D. meridensis. Cita secundaria adicional (Flores 2010/Reina 2012 vía Ramos/Duarte): estudio de 8 especies del Caribe colombiano (D. alata, D. bulbifera, D. cayenensis, D. dodecaneura, D. esculenta, D. polygonoides, D. rotundata, D. trifida) encontró que D. polygonoides tuvo la mayor presencia de sapogeninas del grupo.

## 10. Calidad de evidencia — nota metodológica sobre transferibilidad entre sistemas químicos
- Mishra & Gaikar 2004 (verificado en texto completo): el hallazgo de que partícula fina (22-85 mesh) forma pasta espesa y da mayor extracción pero menor pureza (62%→76% dioscina, con más solubilización de impurezas) es real y bien documentado — PERO es un sistema de extracción con **hidrótropos** (sulfonato de cumeno de sodio en agua), químicamente distinto al H₂SO₄/iPrOH del protocolo del semillero. Es evidencia de contexto/analogía, no evidencia directa transferible al sistema del protocolo. Al citar este dato en tarjetas, señalar explícitamente que es de un sistema químico diferente.

## 9. Estadística con n=3 — VERIFICADO EN TEXTO COMPLETO (Fay & Proschan 2010, De Winter 2013)
- Fay & Proschan 2010, sección 5.3.3, cita textual: "the sample size should be at least 4 per group (i.e., n=8) in order for the WMW exact or the permutation t procedures to have a possibility of rejecting the null. In contrast, we only need 2 per group (i.e., n=4) for Student's t and Welch's t." Advertencia incluida: con n tan bajo, un resultado "significativo" puede reflejar una variable de confusión no controlada, no el efecto de interés.
- De Winter 2013, simulación completa N=2 a N=5: no hay objeción de principio a usar t-test con N=2. Pero el poder aceptable (80%) con n=3 por grupo en diseño NO PAREADO solo se alcanza con tamaño de efecto D≥6 (extremadamente grande) — cita: "researchers can safely use a group size of only 3 when D=6 or larger and the population distribution is normal." Con diseño PAREADO y correlación intra-par alta (r>0.8), sí se alcanza >80% de poder con n=3.
- Janušonis 2009 (citado en De Winter 2013): "the t-test is recommended if working with N=3 or N=4, and the Wilcoxon test should NEVER be used if one group has 3 cases and the other has 3 or 4 cases."
- Punto epistémico adicional de De Winter: con muestras pequeñas, un hallazgo "significativo" tiene menor valor predictivo positivo que el mismo hallazgo con muestra grande, incluso al mismo nivel alfa — la probabilidad de que un p<0.05 con n=3 sea un falso positivo es más alta que con n=100, dado el mismo efecto real.
- **CONCLUSIÓN PARA EL SCRIPT DE R**: con n=3 biológicas por especie, el WMW usado en el script original está estructuralmente incapacitado para rechazar la nula con confianza — confirmado por dos fuentes independientes leídas completas. Recomendación: t-test como prueba primaria, SIEMPRE acompañado de tamaño de efecto (Cohen's D) e intervalo de confianza, nunca solo el p-valor. Dado que la hipótesis del semillero involucra una diferencia potencialmente enorme (ausencia total vs ~17mg/g según Lebot), el efecto esperado podría ser lo bastante grande para D≥6 — pero esto debe verificarse con los datos reales, no asumirse.
