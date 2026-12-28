// De los códigos del examen a lo que lee una persona: qué se ha visto y cómo se arregla. Lo que no se ha podido mirar sale con su
// motivo, nunca como bueno. Los textos, en src/i18n/examen/ (los de «Desde fuera» del ERP, que ya estaban en cinco idiomas).
import type { Idioma } from '../../i18n/idiomas';
import { rellena } from '../../i18n/rellena';
import ca from '../../i18n/examen/ca.json';
import de from '../../i18n/examen/de.json';
import en from '../../i18n/examen/en.json';
import es from '../../i18n/examen/es.json';
import fr from '../../i18n/examen/fr.json';
import it from '../../i18n/examen/it.json';
import pt from '../../i18n/examen/pt.json';
import { PUNTOS, esGrave, porArreglar, type Medidas } from './nota';
import type { Estado, Punto } from './reglas';

type Clave = keyof typeof es;
export const TEXTOS_PUNTOS: Record<Idioma, Record<Clave, string>> = { ca, es, en, fr, pt, it, de };

/** Por qué no se ha podido mirar algo: vale para la web entera y para cada punto. */
export const MOTIVOS: Readonly<Record<string, Clave>> = {
  no_existe: 'no_existe', no_es_publica: 'no_es_publica', no_contesta: 'no_contesta', rechaza: 'rechaza', sin_tls: 'sin_tls', no_para_de_saltar: 'no_para',
  sin_https: 'no_mirado_sin_https', certificado: 'no_mirado_certificado', lleva_a_otra: 'lleva_a', no_deja_ver: 'no_deja', sin_dns: 'sin_dns',
  no_se_ve: 'dkim_no_se_ve', no_todos: 'no_todos', no_se_comprueba: 'cert_cloudflare', muy_grande: 'muy_grande', tapada: 'version_tapada',
};

/** Lo que se ha visto y, si no está bien, cómo se arregla. */
export const VISTO: Readonly<Record<string, readonly [Clave, Clave?]>> = {
  'claves:no_se_ven': ['claves_bien'],
  'claves:hay': ['claves_hay', 'claves_hacer'],
  'https:redirige': ['https_bien'],
  'https:solo_cifrada': ['https_solo'],
  'https:no_redirige': ['https_no_redirige', 'https_no_redirige_hacer'],
  'https:sin_https': ['https_no', 'https_no_hacer'],
  'https:baja_a_http': ['https_baja', 'https_baja_hacer'],
  'certificado:vale': ['cert_vale'],
  'certificado:no_vale': ['cert_no', 'cert_hacer'],
  'cookies:no_hay': ['cookies_no_hay'],
  'cookies:protegidas': ['cookies_bien'],
  'cookies:sin_proteger': ['cookies_mal', 'cookies_mal_hacer'],
  'cookies:sesion_sin_proteger': ['cookies_sesion', 'cookies_sesion_hacer'],
  'mixto:nada': ['mixto_bien'],
  'mixto:las_corrige': ['mixto_corrige'],
  'mixto:imagenes': ['mixto_imagenes', 'mixto_hacer'],
  'mixto:activo': ['mixto_activo', 'mixto_hacer'],
  'hsts:esta': ['hsts_bien'],
  'hsts:corto': ['hsts_corto', 'hsts_hacer'],
  'hsts:no_esta': ['hsts_no', 'hsts_hacer'],
  'csp:esta': ['csp_bien'],
  'csp:floja': ['csp_floja', 'csp_floja_hacer'],
  'csp:solo_informa': ['csp_informa', 'csp_informa_hacer'],
  'csp:no_esta': ['csp_no', 'csp_no_hacer'],
  'marcos:esta': ['marcos_bien'],
  'marcos:no_esta': ['marcos_no', 'marcos_hacer'],
  'tipos:esta': ['tipos_bien'],
  'tipos:no_esta': ['tipos_no', 'tipos_hacer'],
  'referente:esta': ['ref_bien'],
  'referente:por_defecto': ['ref_defecto'],
  'referente:lo_cuenta_todo': ['ref_todo', 'ref_hacer'],
  'version:no_se_ve': ['version_bien'],
  'version:se_ve': ['version_ve', 'version_hacer'],
  'spf:estricta': ['spf_bien'],
  'spf:suave': ['spf_bien'],
  'spf:la_de_otro': ['spf_otro'],
  'spf:sin_cierre': ['spf_sin_cierre', 'spf_cierre_hacer'],
  'spf:no_esta': ['spf_no', 'spf_no_hacer'],
  'spf:repetida': ['spf_repetida', 'spf_repetida_hacer'],
  'spf:deja_a_todos': ['spf_todos', 'spf_todos_hacer'],
  'spf:demasiadas_consultas': ['spf_consultas', 'spf_consultas_hacer'],
  'dmarc:rechaza': ['dmarc_rechaza'],
  'dmarc:aparta': ['dmarc_aparta'],
  'dmarc:solo_mira': ['dmarc_mira', 'dmarc_mira_hacer'],
  'dmarc:a_medias': ['dmarc_medias', 'dmarc_medias_hacer'],
  'dmarc:mal_escrita': ['dmarc_mal', 'dmarc_hacer'],
  'dmarc:repetida': ['dmarc_repetida', 'dmarc_repetida_hacer'],
  'dmarc:no_esta': ['dmarc_no', 'dmarc_hacer'],
  'dkim:hay': ['dkim_bien'],
};

export interface Fila {
  id: Punto;
  nombre: string;
  estado: Estado;
  urgente: boolean;
  visto: string;
  hacer: string;
}

/** Los catorce puntos: primero lo que hay que arreglar (lo urgente delante), después lo que no se ha mirado y lo que está bien. */
export function filas(puntos: Medidas, idioma: Idioma, llevaA = ''): Fila[] {
  const t = TEXTOS_PUNTOS[idioma];
  const arreglar = porArreglar(puntos);
  const orden = [
    ...arreglar,
    ...PUNTOS.filter((p) => puntos[p].e === 'sin_datos'),
    ...PUNTOS.filter((p) => puntos[p].e === 'cumple'),
  ];
  return orden.map((id) => {
    const m = puntos[id];
    // «Stripe|/js/app.js» → «Stripe, en /js/app.js».
    const valores = m.v?.map((v) => {
      const [de, fichero] = v.split('|') as [string, string?];
      return fichero ? rellena(t.clave_en, { t: de === 'clave_privada' ? t.clave_privada : de, f: fichero }) : de;
    });
    const [visto, hacer] = m.e === 'sin_datos' ? ([MOTIVOS[m.c], m.c === 'no_se_ve' ? 'dkim_hacer' : undefined] as const) : VISTO[`${id}:${m.c}`] ?? [];
    if (!visto) throw new Error(`Falta el texto de ${id}:${m.c}`);
    return {
      id,
      nombre: t[id],
      estado: m.e,
      urgente: esGrave(id, m),
      visto: rellena(t[visto], { v: m.c === 'lleva_a_otra' ? llevaA : (valores?.join(', ') ?? ''), n: m.n ?? 0 }),
      hacer: hacer ? t[hacer] : '',
    };
  });
}

/** Por qué no se ha mirado la web entera; vacío si se ha mirado bien. */
export const motivoWeb = (web: string, idioma: Idioma, llevaA = ''): string => {
  const clave = MOTIVOS[web];
  // Estos dos ya salen como algo que arreglar, con su explicación.
  return clave && web !== 'sin_https' && web !== 'certificado' ? rellena(TEXTOS_PUNTOS[idioma][clave], { v: llevaA }) : '';
};
