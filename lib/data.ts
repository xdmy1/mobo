/**
 * Structura conținutului: slug-uri, imagini, ID-uri, numere, href-uri.
 *
 * ⚠️ TEXTUL AFIȘAT NU MAI STĂ AICI. De la 2026-09-14 site-ul e bilingv (RO/RU),
 * iar tot ce citește vizitatorul vine din `lib/i18n/dictionaries/*`, legat de
 * datele de mai jos prin slug sau prin cheie:
 *
 *   PROJECTS[].slug      → project.<slug>.title / .blurb
 *   CATEGORIES[].slug    → category.<slug>.label / .blurb
 *   spatiu(<key>)        → space.<key>
 *   PROCESS[].n          → process.<n>.title / .description, service.<n>.detail
 *   PARTNERS[].name      → partner.<name>.origin / .role
 *   MATERIAL_TIERS[].name→ tier.<name>.name / .blurb
 *   ROOM_IDS[]           → room.<id>
 *   STATS index          → stat.<i>.label / .suffix
 *
 * Câteva exporturi (HERO, ABOUT, ADVANTAGES, REVIEWS, SITE.tagline…)
 * își păstrează câmpurile de text: le mai citesc componentele ARHIVATE, ținute
 * „pentru referință" (Outro*, Sequence*, Categories, WhyMobo). Pe site nu se
 * mai vede niciunul — a edita textul acolo NU schimbă nimic. Editează
 * dicționarul.
 *
 * Ce pleacă spre CRM nu se traduce niciodată: vezi ROOM_CRM_LABEL mai jos și
 * `summarize()` din lib/calculator.ts — echipa MOBO citește CRM-ul în română
 * indiferent de limba în care a completat vizitatorul.
 *
 * 2026-09-12: NIMIC nu mai vine de pe media library-ul WordPress — hostingul
 * vechi a picat (509 Bandwidth Limit Exceeded) chiar când mobo.md a fost mutat
 * pe Vercel. Ce era încă hotlink-uit (logo, 6 fotografii, iconițele pașilor) a
 * fost recuperat din cache-ul optimizatorului de imagini Vercel și trăiește în
 * /public/wp; ședințele foto erau deja locale (static imports din /assets).
 */

import type { StaticImageData } from "next/image";

import dressing01 from "@/assets/proiecte/str-universitatii/dressing-01.jpg";
import dressing02 from "@/assets/proiecte/str-universitatii/dressing-02.jpg";
import dressing03 from "@/assets/proiecte/str-universitatii/dressing-03.jpg";
import bucatarie01 from "@/assets/proiecte/str-universitatii/bucatarie-01.jpg";
import bucatarie02 from "@/assets/proiecte/str-universitatii/bucatarie-02.jpg";
import bucatarie03 from "@/assets/proiecte/str-universitatii/bucatarie-03.jpg";
import bucatarie04 from "@/assets/proiecte/str-universitatii/bucatarie-04.jpg";
import bucatarie05 from "@/assets/proiecte/str-universitatii/bucatarie-05.jpg";
import bucatarie06 from "@/assets/proiecte/str-universitatii/bucatarie-06.jpg";
import bucatarie07 from "@/assets/proiecte/str-universitatii/bucatarie-07.jpg";
import living01 from "@/assets/proiecte/str-universitatii/living-01.jpg";
import living02 from "@/assets/proiecte/str-universitatii/living-02.jpg";
import living03 from "@/assets/proiecte/str-universitatii/living-03.jpg";
import living04 from "@/assets/proiecte/str-universitatii/living-04.jpg";
import dormitor01 from "@/assets/proiecte/str-universitatii/dormitor-01.jpg";
import dormitor02 from "@/assets/proiecte/str-universitatii/dormitor-02.jpg";
import dormitor03 from "@/assets/proiecte/str-universitatii/dormitor-03.jpg";
import dormitor04 from "@/assets/proiecte/str-universitatii/dormitor-04.jpg";
import dormitor05 from "@/assets/proiecte/str-universitatii/dormitor-05.jpg";
import dormitor06 from "@/assets/proiecte/str-universitatii/dormitor-06.jpg";
import dormitor07 from "@/assets/proiecte/str-universitatii/dormitor-07.jpg";
import dormitor08 from "@/assets/proiecte/str-universitatii/dormitor-08.jpg";
import dormitorDoi01 from "@/assets/proiecte/str-universitatii/dormitor-doi-01.jpg";
import dormitorDoi02 from "@/assets/proiecte/str-universitatii/dormitor-doi-02.jpg";
import baie01 from "@/assets/proiecte/str-universitatii/baie-01.jpg";
import antreu01 from "@/assets/proiecte/str-universitatii/antreu-01.jpg";
import antreu02 from "@/assets/proiecte/str-universitatii/antreu-02.jpg";
import antreu03 from "@/assets/proiecte/str-universitatii/antreu-03.jpg";
import antreu04 from "@/assets/proiecte/str-universitatii/antreu-04.jpg";
import antreu05 from "@/assets/proiecte/str-universitatii/antreu-05.jpg";

/* Avatarele reale ale recenzenților de pe Google (vezi secțiunea Testimonials). */
import recTatiana from "@/assets/recenzii/tatiana-ursachi.jpg";
import recTania from "@/assets/recenzii/tania-burca.jpg";
import recEverest from "@/assets/recenzii/everest-visuals.jpg";
/* Fotografiile pe care clienții le-au atașat recenziilor lor pe Google. */
import fotoTatiana01 from "@/assets/recenzii/foto-tatiana-01.jpg";
import fotoTatiana02 from "@/assets/recenzii/foto-tatiana-02.jpg";
import fotoEverest01 from "@/assets/recenzii/foto-everest-01.jpg";
import fotoEverest02 from "@/assets/recenzii/foto-everest-02.jpg";

/* Ședința Strada Miorița — locală. */
import mioAntreu01 from "@/assets/proiecte/str-miorita/antreu-01.jpg";
import mioAntreu02 from "@/assets/proiecte/str-miorita/antreu-02.jpg";
import mioAntreu03 from "@/assets/proiecte/str-miorita/antreu-03.jpg";
import mioLiving01 from "@/assets/proiecte/str-miorita/living-01.jpg";
import mioLiving02 from "@/assets/proiecte/str-miorita/living-02.jpg";
import mioLiving03 from "@/assets/proiecte/str-miorita/living-03.jpg";
import mioLiving04 from "@/assets/proiecte/str-miorita/living-04.jpg";
import mioLiving05 from "@/assets/proiecte/str-miorita/living-05.jpg";
import mioLiving06 from "@/assets/proiecte/str-miorita/living-06.jpg";
import mioBucatarie01 from "@/assets/proiecte/str-miorita/bucatarie-01.jpg";
import mioBucatarie02 from "@/assets/proiecte/str-miorita/bucatarie-02.jpg";
import mioBucatarie03 from "@/assets/proiecte/str-miorita/bucatarie-03.jpg";
import mioBucatarie04 from "@/assets/proiecte/str-miorita/bucatarie-04.jpg";
import mioDormitor01 from "@/assets/proiecte/str-miorita/dormitor-01.jpg";
import mioDormitor02 from "@/assets/proiecte/str-miorita/dormitor-02.jpg";
import mioDormitor03 from "@/assets/proiecte/str-miorita/dormitor-03.jpg";
import mioDormitor04 from "@/assets/proiecte/str-miorita/dormitor-04.jpg";
import mioDressing01 from "@/assets/proiecte/str-miorita/dressing-01.jpg";
import mioBaie01 from "@/assets/proiecte/str-miorita/baie-01.jpg";
import mioBaie02 from "@/assets/proiecte/str-miorita/baie-02.jpg";
import mioBaie03 from "@/assets/proiecte/str-miorita/baie-03.jpg";

/* Ședința Strada Valentin Roșca — locală. */
import vrBirou01 from "@/assets/proiecte/str-valentin-rosca/birou-01.jpg";
import vrDressing01 from "@/assets/proiecte/str-valentin-rosca/dressing-01.jpg";
import vrDressing02 from "@/assets/proiecte/str-valentin-rosca/dressing-02.jpg";
import vrDormitor01 from "@/assets/proiecte/str-valentin-rosca/dormitor-01.jpg";
import vrDormitor02 from "@/assets/proiecte/str-valentin-rosca/dormitor-02.jpg";
import vrDormitor03 from "@/assets/proiecte/str-valentin-rosca/dormitor-03.jpg";
import vrDormitor04 from "@/assets/proiecte/str-valentin-rosca/dormitor-04.jpg";
import vrDormitor05 from "@/assets/proiecte/str-valentin-rosca/dormitor-05.jpg";
import vrDormitor06 from "@/assets/proiecte/str-valentin-rosca/dormitor-06.jpg";
import vrDormitor07 from "@/assets/proiecte/str-valentin-rosca/dormitor-07.jpg";
import vrDormitorDoi01 from "@/assets/proiecte/str-valentin-rosca/dormitor-doi-01.jpg";
import vrBucatarie01 from "@/assets/proiecte/str-valentin-rosca/bucatarie-01.jpg";
import vrBucatarie02 from "@/assets/proiecte/str-valentin-rosca/bucatarie-02.jpg";
import vrBucatarie03 from "@/assets/proiecte/str-valentin-rosca/bucatarie-03.jpg";
import vrBucatarie04 from "@/assets/proiecte/str-valentin-rosca/bucatarie-04.jpg";
import vrBucatarie05 from "@/assets/proiecte/str-valentin-rosca/bucatarie-05.jpg";
import vrBaie01 from "@/assets/proiecte/str-valentin-rosca/baie-01.jpg";
import vrBaie02 from "@/assets/proiecte/str-valentin-rosca/baie-02.jpg";
import vrBaie03 from "@/assets/proiecte/str-valentin-rosca/baie-03.jpg";
import vrBaie04 from "@/assets/proiecte/str-valentin-rosca/baie-04.jpg";
import vrBaie05 from "@/assets/proiecte/str-valentin-rosca/baie-05.jpg";
import vrBaie06 from "@/assets/proiecte/str-valentin-rosca/baie-06.jpg";
import vrBaie07 from "@/assets/proiecte/str-valentin-rosca/baie-07.jpg";

/* Ședința Strada Bucovinei — locală. */
import bucAntreu01 from "@/assets/proiecte/str-bucovina/antreu-01.jpg";
import bucAntreu02 from "@/assets/proiecte/str-bucovina/antreu-02.jpg";
import bucAntreu03 from "@/assets/proiecte/str-bucovina/antreu-03.jpg";
import bucAntreu04 from "@/assets/proiecte/str-bucovina/antreu-04.jpg";
import bucScara01 from "@/assets/proiecte/str-bucovina/scara-01.jpg";
import bucScara02 from "@/assets/proiecte/str-bucovina/scara-02.jpg";
import bucScara03 from "@/assets/proiecte/str-bucovina/scara-03.jpg";
import bucScara04 from "@/assets/proiecte/str-bucovina/scara-04.jpg";
import bucScara05 from "@/assets/proiecte/str-bucovina/scara-05.jpg";
import bucBucatarie01 from "@/assets/proiecte/str-bucovina/bucatarie-01.jpg";
import bucBucatarie02 from "@/assets/proiecte/str-bucovina/bucatarie-02.jpg";
import bucBucatarie03 from "@/assets/proiecte/str-bucovina/bucatarie-03.jpg";
import bucBucatarie04 from "@/assets/proiecte/str-bucovina/bucatarie-04.jpg";
import bucBucatarie05 from "@/assets/proiecte/str-bucovina/bucatarie-05.jpg";
import bucBucatarie06 from "@/assets/proiecte/str-bucovina/bucatarie-06.jpg";
import bucBaie01 from "@/assets/proiecte/str-bucovina/baie-01.jpg";
import bucBaie02 from "@/assets/proiecte/str-bucovina/baie-02.jpg";
import bucDressing01 from "@/assets/proiecte/str-bucovina/dressing-01.jpg";
import bucDressing02 from "@/assets/proiecte/str-bucovina/dressing-02.jpg";
import bucDressing03 from "@/assets/proiecte/str-bucovina/dressing-03.jpg";

/* Ședința Strada Ialoveni — locală. */
import ialBucatarie01 from "@/assets/proiecte/str-ialoveni/bucatarie-01.jpg";
import ialBucatarie02 from "@/assets/proiecte/str-ialoveni/bucatarie-02.jpg";
import ialBucatarie03 from "@/assets/proiecte/str-ialoveni/bucatarie-03.jpg";
import ialBucatarie04 from "@/assets/proiecte/str-ialoveni/bucatarie-04.jpg";
import ialBucatarie05 from "@/assets/proiecte/str-ialoveni/bucatarie-05.jpg";
import ialBucatarie06 from "@/assets/proiecte/str-ialoveni/bucatarie-06.jpg";
import ialBucatarie07 from "@/assets/proiecte/str-ialoveni/bucatarie-07.jpg";
import ialLiving01 from "@/assets/proiecte/str-ialoveni/living-01.jpg";
import ialSala01 from "@/assets/proiecte/str-ialoveni/sala-01.jpg";
import ialSala02 from "@/assets/proiecte/str-ialoveni/sala-02.jpg";
import ialSala03 from "@/assets/proiecte/str-ialoveni/sala-03.jpg";
import ialDetaliu01 from "@/assets/proiecte/str-ialoveni/detaliu-01.jpg";

/* Ședința Strada Constantin Stere — locală. */
import csAntreu01 from "@/assets/proiecte/str-constantin-stere/antreu-01.jpg";
import csAntreu02 from "@/assets/proiecte/str-constantin-stere/antreu-02.jpg";
import csAntreu03 from "@/assets/proiecte/str-constantin-stere/antreu-03.jpg";
import csAntreu04 from "@/assets/proiecte/str-constantin-stere/antreu-04.jpg";
import csBucatarie01 from "@/assets/proiecte/str-constantin-stere/bucatarie-01.jpg";
import csBucatarie02 from "@/assets/proiecte/str-constantin-stere/bucatarie-02.jpg";
import csBucatarie03 from "@/assets/proiecte/str-constantin-stere/bucatarie-03.jpg";
import csBucatarie04 from "@/assets/proiecte/str-constantin-stere/bucatarie-04.jpg";
import csBucatarie05 from "@/assets/proiecte/str-constantin-stere/bucatarie-05.jpg";
import csBucatarie06 from "@/assets/proiecte/str-constantin-stere/bucatarie-06.jpg";
import csBucatarie07 from "@/assets/proiecte/str-constantin-stere/bucatarie-07.jpg";
import csLiving01 from "@/assets/proiecte/str-constantin-stere/living-01.jpg";
import csLiving02 from "@/assets/proiecte/str-constantin-stere/living-02.jpg";
import csLiving03 from "@/assets/proiecte/str-constantin-stere/living-03.jpg";
import csLiving04 from "@/assets/proiecte/str-constantin-stere/living-04.jpg";
import csBirou01 from "@/assets/proiecte/str-constantin-stere/birou-01.jpg";
import csBirou02 from "@/assets/proiecte/str-constantin-stere/birou-02.jpg";
import csCopii01 from "@/assets/proiecte/str-constantin-stere/copii-01.jpg";
import csCopii02 from "@/assets/proiecte/str-constantin-stere/copii-02.jpg";
import csCopii03 from "@/assets/proiecte/str-constantin-stere/copii-03.jpg";
import csCopii04 from "@/assets/proiecte/str-constantin-stere/copii-04.jpg";

/* Ședința Strada Moara Roșie — locală. Cinci cadre din arhiva WordPress
   (numerotarea `photo1716798924` a media library-ului), la 1280px pe latura
   lungă — sub standardul de 2400 al celorlalte ședințe, dar nu le mărim: e
   tot ce există din acest proiect. */
import mrBucatarie01 from "@/assets/proiecte/str-moara-rosie/bucatarie-01.jpg";
import mrBucatarie02 from "@/assets/proiecte/str-moara-rosie/bucatarie-02.jpg";
import mrBucatarie03 from "@/assets/proiecte/str-moara-rosie/bucatarie-03.jpg";
import mrBucatarie04 from "@/assets/proiecte/str-moara-rosie/bucatarie-04.jpg";
import mrBucatarie05 from "@/assets/proiecte/str-moara-rosie/bucatarie-05.jpg";
import ialvCover from "@/assets/proiecte/ialoveni/cover.jpg";
import ialvBucatarie01 from "@/assets/proiecte/ialoveni/bucatarie-01.jpg";
import ialvBucatarie02 from "@/assets/proiecte/ialoveni/bucatarie-02.jpg";
import ialvBucatarie03 from "@/assets/proiecte/ialoveni/bucatarie-03.jpg";
import ialvBucatarie04 from "@/assets/proiecte/ialoveni/bucatarie-04.jpg";
import ialvBucatarie05 from "@/assets/proiecte/ialoveni/bucatarie-05.jpg";
import ialvBucatarie06 from "@/assets/proiecte/ialoveni/bucatarie-06.jpg";
import ialvBucatarie07 from "@/assets/proiecte/ialoveni/bucatarie-07.jpg";
import ialvBucatarie08 from "@/assets/proiecte/ialoveni/bucatarie-08.jpg";
import ialvLiving01 from "@/assets/proiecte/ialoveni/living-01.jpg";
import ialvLiving02 from "@/assets/proiecte/ialoveni/living-02.jpg";
import ialvDormitor01 from "@/assets/proiecte/ialoveni/dormitor-01.jpg";
import ialvDormitor02 from "@/assets/proiecte/ialoveni/dormitor-02.jpg";
import ialvDormitorDoi01 from "@/assets/proiecte/ialoveni/dormitor-doi-01.jpg";
import ialvDormitorDoi02 from "@/assets/proiecte/ialoveni/dormitor-doi-02.jpg";
import ialvDormitorDoi03 from "@/assets/proiecte/ialoveni/dormitor-doi-03.jpg";
import ialvDormitorDoi04 from "@/assets/proiecte/ialoveni/dormitor-doi-04.jpg";
import ialvBaie01 from "@/assets/proiecte/ialoveni/baie-01.jpg";
import ialvBaie02 from "@/assets/proiecte/ialoveni/baie-02.jpg";
import ialvScara01 from "@/assets/proiecte/ialoveni/scara-01.jpg";
import mcbBucatarie01 from "@/assets/proiecte/bd-mircea-cel-batran/bucatarie-01.jpg";
import mcbBucatarie02 from "@/assets/proiecte/bd-mircea-cel-batran/bucatarie-02.jpg";
import mcbBucatarie03 from "@/assets/proiecte/bd-mircea-cel-batran/bucatarie-03.jpg";
import mcbBucatarie04 from "@/assets/proiecte/bd-mircea-cel-batran/bucatarie-04.jpg";
import mcbBucatarie05 from "@/assets/proiecte/bd-mircea-cel-batran/bucatarie-05.jpg";
import mcbBucatarie06 from "@/assets/proiecte/bd-mircea-cel-batran/bucatarie-06.jpg";
import mcbBucatarie07 from "@/assets/proiecte/bd-mircea-cel-batran/bucatarie-07.jpg";
import staBucatarie01 from "@/assets/proiecte/stauceni/bucatarie-01.jpg";
import staBucatarie02 from "@/assets/proiecte/stauceni/bucatarie-02.jpg";
import staBucatarie03 from "@/assets/proiecte/stauceni/bucatarie-03.jpg";
import staBucatarie04 from "@/assets/proiecte/stauceni/bucatarie-04.jpg";
import staBucatarie05 from "@/assets/proiecte/stauceni/bucatarie-05.jpg";
import staBucatarie06 from "@/assets/proiecte/stauceni/bucatarie-06.jpg";
import staBucatarie07 from "@/assets/proiecte/stauceni/bucatarie-07.jpg";
import staBucatarie08 from "@/assets/proiecte/stauceni/bucatarie-08.jpg";
import staBucatarie09 from "@/assets/proiecte/stauceni/bucatarie-09.jpg";
import staBucatarie10 from "@/assets/proiecte/stauceni/bucatarie-10.jpg";
import staBucatarie11 from "@/assets/proiecte/stauceni/bucatarie-11.jpg";
import moscBucatarie01 from "@/assets/proiecte/str-moscovei/bucatarie-01.jpg";
import moscBucatarie02 from "@/assets/proiecte/str-moscovei/bucatarie-02.jpg";
import moscBucatarie03 from "@/assets/proiecte/str-moscovei/bucatarie-03.jpg";
import moscBucatarie04 from "@/assets/proiecte/str-moscovei/bucatarie-04.jpg";
import moscBucatarie05 from "@/assets/proiecte/str-moscovei/bucatarie-05.jpg";
import moscBucatarie06 from "@/assets/proiecte/str-moscovei/bucatarie-06.jpg";
import moscBucatarie07 from "@/assets/proiecte/str-moscovei/bucatarie-07.jpg";
import moscBucatarie08 from "@/assets/proiecte/str-moscovei/bucatarie-08.jpg";
import moscBucatarie09 from "@/assets/proiecte/str-moscovei/bucatarie-09.jpg";
import moscBucatarie10 from "@/assets/proiecte/str-moscovei/bucatarie-10.jpg";
import moscBucatarie11 from "@/assets/proiecte/str-moscovei/bucatarie-11.jpg";
import moscBucatarie12 from "@/assets/proiecte/str-moscovei/bucatarie-12.jpg";
import moscBucatarie13 from "@/assets/proiecte/str-moscovei/bucatarie-13.jpg";
import moscBucatarie14 from "@/assets/proiecte/str-moscovei/bucatarie-14.jpg";
import moscLiving01 from "@/assets/proiecte/str-moscovei/living-01.jpg";
import moscLiving02 from "@/assets/proiecte/str-moscovei/living-02.jpg";
import moscLiving03 from "@/assets/proiecte/str-moscovei/living-03.jpg";
import moscLiving04 from "@/assets/proiecte/str-moscovei/living-04.jpg";
import moscLiving05 from "@/assets/proiecte/str-moscovei/living-05.jpg";
import moscLiving06 from "@/assets/proiecte/str-moscovei/living-06.jpg";
import moscLiving07 from "@/assets/proiecte/str-moscovei/living-07.jpg";
import moscLiving08 from "@/assets/proiecte/str-moscovei/living-08.jpg";
import moscDormitor01 from "@/assets/proiecte/str-moscovei/dormitor-01.jpg";
import moscDormitor02 from "@/assets/proiecte/str-moscovei/dormitor-02.jpg";
import moscDormitor03 from "@/assets/proiecte/str-moscovei/dormitor-03.jpg";
import moscCopii01 from "@/assets/proiecte/str-moscovei/copii-01.jpg";
import moscCopii02 from "@/assets/proiecte/str-moscovei/copii-02.jpg";
import moscCopii03 from "@/assets/proiecte/str-moscovei/copii-03.jpg";
import moscCopii04 from "@/assets/proiecte/str-moscovei/copii-04.jpg";
import moscCopii05 from "@/assets/proiecte/str-moscovei/copii-05.jpg";
import moscCopii06 from "@/assets/proiecte/str-moscovei/copii-06.jpg";
import moscBaie01 from "@/assets/proiecte/str-moscovei/baie-01.jpg";
import moscBaie02 from "@/assets/proiecte/str-moscovei/baie-02.jpg";
import moscBaie03 from "@/assets/proiecte/str-moscovei/baie-03.jpg";
import moscAntreu01 from "@/assets/proiecte/str-moscovei/antreu-01.jpg";
import moscAntreu02 from "@/assets/proiecte/str-moscovei/antreu-02.jpg";
import moscAntreu03 from "@/assets/proiecte/str-moscovei/antreu-03.jpg";
import moscAntreu04 from "@/assets/proiecte/str-moscovei/antreu-04.jpg";
import moscCover from "@/assets/proiecte/str-moscovei/cover.jpg";
import scmAntreu01 from "@/assets/proiecte/bd-stefan-cel-mare/antreu-01.jpg";
import scmAntreu02 from "@/assets/proiecte/bd-stefan-cel-mare/antreu-02.jpg";
import scmBucatarie01 from "@/assets/proiecte/bd-stefan-cel-mare/bucatarie-01.jpg";
import scmBucatarie02 from "@/assets/proiecte/bd-stefan-cel-mare/bucatarie-02.jpg";
import scmBucatarie03 from "@/assets/proiecte/bd-stefan-cel-mare/bucatarie-03.jpg";
import scmBucatarie04 from "@/assets/proiecte/bd-stefan-cel-mare/bucatarie-04.jpg";
import scmBucatarie05 from "@/assets/proiecte/bd-stefan-cel-mare/bucatarie-05.jpg";
import scmBucatarie06 from "@/assets/proiecte/bd-stefan-cel-mare/bucatarie-06.jpg";
import scmBucatarie07 from "@/assets/proiecte/bd-stefan-cel-mare/bucatarie-07.jpg";
import scmBucatarie08 from "@/assets/proiecte/bd-stefan-cel-mare/bucatarie-08.jpg";
import scmBucatarie09 from "@/assets/proiecte/bd-stefan-cel-mare/bucatarie-09.jpg";
import scmBucatarie10 from "@/assets/proiecte/bd-stefan-cel-mare/bucatarie-10.jpg";
import scmBucatarie11 from "@/assets/proiecte/bd-stefan-cel-mare/bucatarie-11.jpg";
import scmLiving01 from "@/assets/proiecte/bd-stefan-cel-mare/living-01.jpg";
import scmLiving02 from "@/assets/proiecte/bd-stefan-cel-mare/living-02.jpg";
import scmLiving03 from "@/assets/proiecte/bd-stefan-cel-mare/living-03.jpg";
import scmLiving04 from "@/assets/proiecte/bd-stefan-cel-mare/living-04.jpg";
import scmLiving05 from "@/assets/proiecte/bd-stefan-cel-mare/living-05.jpg";
import scmLiving06 from "@/assets/proiecte/bd-stefan-cel-mare/living-06.jpg";
import scmLiving07 from "@/assets/proiecte/bd-stefan-cel-mare/living-07.jpg";
import scmLiving08 from "@/assets/proiecte/bd-stefan-cel-mare/living-08.jpg";
import scmDormitor01 from "@/assets/proiecte/bd-stefan-cel-mare/dormitor-01.jpg";
import scmDormitor02 from "@/assets/proiecte/bd-stefan-cel-mare/dormitor-02.jpg";
import scmDormitor03 from "@/assets/proiecte/bd-stefan-cel-mare/dormitor-03.jpg";
import scmDormitor04 from "@/assets/proiecte/bd-stefan-cel-mare/dormitor-04.jpg";
import scmDormitor05 from "@/assets/proiecte/bd-stefan-cel-mare/dormitor-05.jpg";
import scmDormitor06 from "@/assets/proiecte/bd-stefan-cel-mare/dormitor-06.jpg";
import scmDormitor07 from "@/assets/proiecte/bd-stefan-cel-mare/dormitor-07.jpg";
import scmDormitor08 from "@/assets/proiecte/bd-stefan-cel-mare/dormitor-08.jpg";
import scmDormitor09 from "@/assets/proiecte/bd-stefan-cel-mare/dormitor-09.jpg";
import scmDormitor10 from "@/assets/proiecte/bd-stefan-cel-mare/dormitor-10.jpg";
import scmDormitor11 from "@/assets/proiecte/bd-stefan-cel-mare/dormitor-11.jpg";
import scmBaie01 from "@/assets/proiecte/bd-stefan-cel-mare/baie-01.jpg";
import scmBaie02 from "@/assets/proiecte/bd-stefan-cel-mare/baie-02.jpg";
import scmBaie03 from "@/assets/proiecte/bd-stefan-cel-mare/baie-03.jpg";
import scmBaie04 from "@/assets/proiecte/bd-stefan-cel-mare/baie-04.jpg";
import scmBaie05 from "@/assets/proiecte/bd-stefan-cel-mare/baie-05.jpg";
import scmBaie06 from "@/assets/proiecte/bd-stefan-cel-mare/baie-06.jpg";
import scmBaie07 from "@/assets/proiecte/bd-stefan-cel-mare/baie-07.jpg";
import scmBaie08 from "@/assets/proiecte/bd-stefan-cel-mare/baie-08.jpg";
import scmCover from "@/assets/proiecte/bd-stefan-cel-mare/cover.jpg";

export const SITE = {
  name: "MOBO Kitchens & Home",
  shortName: "MOBO",
  tagline: "Mobilier la comandă pentru toată casa",
  logo: "/wp/logomobo.png",
  logoWidth: 500,
  logoHeight: 172,
  phone: "+373 60 331 331",
  phoneHref: "tel:+37360331331",
  email: "info@mobo.md",
  address: "stradela Studenților 15A, Chișinău",
  /* Din 2026-09-04 calculatorul e pagină internă (/calculator), cu aceleași
     prețuri din CRM ca vechiul calculator.mobo.md — subdomeniul poate fi
     redirecționat aici când decide clientul. */
  calculator: "/calculator",
} as const;

/* Entitatea juridică din spatele brandului — apare pe /contacte și în footer,
   și este operatorul numit în paginile legale. Corectată de utilizator la
   2026-09-05, cu extras din registru: „Societatea cu Răspundere Limitată
   TIMBER INC" (a înlocuit Unlimited Art Unity SRL / 1022600057924). */
export const COMPANY = {
  legalName: "Timber Inc S.R.L.",
  idno: "1025600002305",
  /* Fișa Google a showroom-ului („Mobo Bucătării", stradela Studenților 15A),
     deschisă direct după id. Căutarea după textul adresei ajungea pe o altă
     intrare „Stradela Studenţilor 15a", la ~200 m, în zona verde — clientul a
     semnalat-o la 2026-10-10 („geolocația te aruncă în pădure"). */
  mapsHref: "https://maps.google.com/?cid=12379906918911695139",
  /* Coordonatele fișei, pentru datele structurate. */
  geo: { latitude: 47.0661384, longitude: 28.8466079 },
} as const;

/**
 * The shots the closing title sequence cuts between, in order.
 *
 * Only audited frames appear here — no sideways phone photos, no gift-bow promo
 * graphics. Each carries its own suggested camera move so the sequence reads as
 * cut coverage rather than the same push repeated five times.
 */
export type FilmShot = {
  src: string;
  alt: string;
  /** Camera move for this shot. The editor decides the actual values. */
  move: "push-in" | "pull-back" | "pan-left" | "pan-right" | "hold";
  /** Title card laid over this shot, if any. */
  card?: string;
};

export const FILM_SHOTS: FilmShot[] = [
  {
    src: "/wp/Bucatarie-la-comanda-MOBO26.jpg",
    alt: "Bucătărie albă pe colț, cu lumină naturală de la fereastră",
    move: "push-in",
    card: "Bucătării la comandă",
  },
  {
    src: "/wp/Bucatarie-la-comanda-MOBO-1-2.jpeg",
    alt: "Bucătărie cu insulă în verde pastel și corpuri din nuc",
    move: "pan-right",
    card: "Proiectate în Chișinău",
  },
  {
    src: "/wp/IMG_0073.jpg",
    alt: "Living deschis spre bucătărie, cu canapea albă și perete de marmură",
    move: "pull-back",
    card: "Măsurate la fața locului",
  },
  {
    src: "/wp/Bucatarie-la-comanda-MOBO24-scaled.jpg",
    alt: "Bucătărie albă cu vitrină iluminată și pardoseală de marmură",
    move: "pan-left",
    card: "Garanție 5 ani",
  },
  {
    /* Cadrul de închidere — din ședința locală Bucovinei; fostul MOBO31 de pe
       WordPress nu a putut fi recuperat după căderea hostingului vechi. */
    src: bucBucatarie01.src,
    alt: "Bucătărie albă cu insulă neagră și scară din lemn — proiect MOBO",
    move: "hold",
  },
];

/* „Bucătării" primul — cerință de client (produsul-far al brandului), cu
   click direct într-o galerie transversală a bucătăriilor din toate casele. */
export const NAV_LINKS = [
  { label: "Bucătării", href: "/bucatarii" },
  { label: "Proiecte", href: "/proiecte" },
  { label: "Servicii", href: "/servicii" },
  { label: "Despre Noi", href: "/despre-noi" },
  { label: "Contacte", href: "/contacte" },
] as const;

/* Cerință de client: termenii, confidențialitatea și GDPR trebuie să fie
   accesibile din bara de sus. Trăiesc într-o bandă utilitară discretă deasupra
   pilulei (se restrânge la scroll), în meniul mobil și în footer — nu printre
   linkurile principale, unde ar dilua navigarea. */
export const LEGAL_LINKS = [
  { label: "Termeni și condiții", href: "/termeni-si-conditii" },
  { label: "Politica de confidențialitate", href: "/politica-de-confidentialitate" },
  { label: "GDPR", href: "/gdpr" },
] as const;

export const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/mobokitchenshome/" },
  { label: "Facebook", href: "https://www.facebook.com/Mobo.md" },
  { label: "TikTok", href: "https://www.tiktok.com/@mobo.kitchens.home" },
  { label: "YouTube", href: "https://www.youtube.com/@MoboKitchenHome" },
  { label: "Telegram", href: "https://t.me/mobokitchens" },
] as const;

/* ------------------------------------------------------------------ Hero -- */

/**
 * USABLE PHOTOGRAPHY — audited, not assumed.
 *
 * mobo.md's media library was inspected image by image. Of 14 candidates only
 * these 6 are usable on a premium page:
 *
 *   REJECTED — 0.webp / 7.webp / 9.webp
 *       Not rooms at all. Promotional graphics of an oven and a dishwasher
 *       wrapped in gift bows on a lime square. They were never interior photos.
 *   REJECTED — MOBO7-2 / MOBO15-2 / mobila-living-la-comanda-1
 *       Phone photos whose content is stored sideways with no EXIF orientation
 *       tag, so nothing can auto-correct them. They render rotated 90°.
 *   REJECTED — MOBO19-1
 *       Awkward crop, subject cut off.
 *
 * The shoot MOBO needs before launch: bedroom, dressing, bathroom and kids'
 * room have NO usable photography whatsoever.
 */
const PHOTO = {
  /* Cadru local (Bucovinei) — a înlocuit MOBO31, pierdut odată cu hostingul. */
  kitchenWide: bucBucatarie01.src,
  /* White L-shaped kitchen, daylight from the window. */
  kitchenLight: "/wp/Bucatarie-la-comanda-MOBO26.jpg",
  /* Portrait. White + marble with a lit glass cabinet. */
  kitchenTall: "/wp/Bucatarie-la-comanda-MOBO24-scaled.jpg",
  /* Portrait. Sage green and walnut. */
  kitchenGreen: "/wp/Bucatarie-la-comanda-MOBO-1-2.jpeg",
  /* 16:9 living room, open plan onto the kitchen. */
  living: "/wp/IMG_0073.jpg",
  /* Portrait living corner. */
  livingTall: "/wp/photo1716799131-5.jpeg",
  /* 3D render — labelled as such wherever it appears. */
  render: "/wp/proiect-3d-mobila-bucatarie-la-comanda-1.png",
} as const;

export const HERO = {
  /* No eyebrow. The headline is the entry point; a label above it was
     decoration standing between the reader and the sentence. */
  title: "Garanție 5 ani la toate bucătăriile și mobilierul pentru casă.",
  subtitle:
    "Realizăm mobilier de orice tip, creat pentru casa ta — de la prima schiță 3D până la montajul final.",
  primaryCta: { label: "Calculator online", href: SITE.calculator },
  secondaryCta: { label: "Solicit calcul", href: "#contact" },
  /* Fotografia de hero e locală (client-supplied), nu din media library-ul
     WordPress: un living, nu o bucătărie — imaginea poartă aceeași idee ca
     sublinia „mobilier de orice tip". */
  image: "/hero.jpg",
  imageAlt:
    "Living modern mobilat la comandă — canapea modulară crem, pardoseală din lemn deschis și glisante cu profil negru",
  location: "Chișinău",
} as const;

/**
 * Fotografia din outro-ul de pe homepage — de la OutroE încoace e cadrul
 * întreg, full-bleed, cu wordmark-ul MOBO peste el (în OutroD era decupată
 * prin litere).
 * Cerință de client (2026-09-16): prin litere se vedeau „niște perdele" din
 * living-ul de hero; bucătăria albă din ședința Universității, cu fronturile
 * și masa în banda de mijloc, e ceea ce face MOBO — și se citește la 4K.
 */
export const OUTRO = { image: "/hero-bucatarie.jpg" } as const;

/**
 * Rotația de hero — cerință de client (2026-09-05): „poza să se schimbe".
 * Primul cadru e fotografia de hero (LCP, preîncărcată); restul se încarcă
 * leneș și se rotesc prin crossfade în Hero. Sub prefers-reduced-motion
 * rotația nu pornește.
 *
 * REZOLUȚIE — cerință de client (2026-09-12): pe hero intră DOAR cadre 4K.
 * Cadrele din ședințe au în repo maximum 2400px pe latura lungă, deci pe un
 * ecran 4K se înmoaie; toate patru vin acum din negativele de 3872px ale
 * ședinței Universității, exportate în /public. Rotația arată patru încăperi
 * diferite — living, bucătărie, dressing, dormitor — ceea ce spune sublinia
 * „mobilier de orice tip" mai bine decât trei bucătării la rând.
 */
export const HERO_SLIDES = [
  { src: HERO.image, alt: HERO.imageAlt },
  /* 2026-10-23, cerință de client: „pe homepage pot rula și câteva poze de la
     expoziție și proiectul nou". Două cadre de la standul MOBO de la Moldexpo
     2026 și două din ședința Ștefan cel Mare, intercalate cu cele vechi, ca
     să apară în primele secunde ale rotației. Toate la 3872px (regula 4K). */
  {
    src: "/hero-moldexpo-stand.jpg",
    alt: "Standul MOBO la Moldexpo 2026 — insulă de bucătărie crem, canapea albă și lămpi rotunde",
  },
  {
    src: "/hero-stefan-living.jpg",
    alt: "Living deschis spre bucătăria albă, cu canapea crem și vitrină din stejar — proiect MOBO, Ștefan cel Mare",
  },
  {
    src: "/hero-bucatarie.jpg",
    alt: "Bucătărie albă la comandă, deschisă spre masa rotundă din lemn — proiect MOBO",
  },
  {
    src: "/hero-moldexpo-bucatarie.jpg",
    alt: "Bucătărie expusă de MOBO la Moldexpo 2026 — fronturi crem cu lumină integrată și insulă cu blat alb",
  },
  {
    src: "/hero-stefan-dormitor.jpg",
    alt: "Dormitor cu dulap cu uși din sticlă fumurie și pat tapițat — proiect MOBO, Ștefan cel Mare",
  },
  {
    src: "/hero-dressing.jpg",
    alt: "Dressing cu fronturi din lemn și colț de machiaj cu oglindă rotundă — proiect MOBO",
  },
  {
    src: "/hero-dormitor.jpg",
    alt: "Dormitor cu mobilier la comandă, draperii până în tavan și pardoseală din lemn deschis — proiect MOBO",
  },
] as const;

/* ------------------------------------------------------------ Categories -- */

export type Category = {
  slug: string;
  label: string;
  image: string;
  blurb: string;
  /**
   * TRUE = this category has no photograph of its own and is currently borrowing
   * one. Four of the six do. The images previously here were the gift-bow promo
   * graphics, which is why Dressing showed a wrapped dishwasher.
   *
   * Everything marked `needsPhoto` must be reshot before launch. Nothing here is
   * a fake room render — they are all genuine MOBO work, just of the wrong room.
   */
  needsPhoto?: true;
};

export const CATEGORIES: Category[] = [
  {
    slug: "bucatarii",
    label: "Bucătării",
    image: PHOTO.kitchenLight,
    blurb: "Proiectate în jurul modului în care gătești.",
  },
  {
    slug: "living",
    label: "Mobilier Living",
    image: PHOTO.living,
    blurb: "Depozitare generoasă, fără să încarce camera.",
  },
  {
    slug: "dormitor",
    label: "Dormitor",
    image: PHOTO.livingTall,
    blurb: "Finisaje calde, mecanisme silențioase.",
    needsPhoto: true,
  },
  {
    slug: "dressing",
    label: "Dressing",
    image: PHOTO.kitchenTall,
    blurb: "Organizat la centimetru, până în tavan.",
    needsPhoto: true,
  },
  {
    slug: "baie",
    label: "Mobilier baie",
    image: PHOTO.kitchenGreen,
    blurb: "Rezistent la umiditate, croit pe loc.",
    needsPhoto: true,
  },
  {
    slug: "copii",
    label: "Cameră copii",
    image: PHOTO.render,
    blurb: "Crește odată cu copilul.",
    needsPhoto: true,
  },
];

/* -------------------------------------------------------------- Projects -- */

/**
 * Proiectele sunt împărțite PE CASE, nu pe încăperi — decizia clientului
 * (după referința D3 Buro): un proiect = o adresă, cu tot mobilierul făcut
 * acolo, nu „bucătării / livinguri" ca niște categorii de catalog.
 *
 * În interiorul unei case, galeria e împărțită PE SPAȚII — tot cerință de
 * client: parcurgi ședința foto cameră cu cameră, cu eticheta spațiului pe
 * primul cadru și în contor, nu ca un șir nediferențiat de fotografii.
 *
 * Strada Universității are ședința completă LOCAL: selecția de 30 de cadre a
 * clientului (arhiva de pe Drive), redimensionată pentru web și redenumită pe
 * spații — numele fișierelor de pe mobo.md expun numerotarea camerei
 * (DSC_xxxx), ceea ce clientul nu mai vrea. Celelalte patru proiecte rămân pe
 * media library-ul WordPress (un singur „spațiu" fără etichetă) până primim
 * și selecțiile lor.
 *
 * Cadrele locale sunt IMPORTURI STATICE din /assets, nu căi din /public:
 * Next le servește pe URL-uri cu hash + Cache-Control immutable, le știe
 * dimensiunile (deci `wide` se deduce, nu se declară) și generează singur
 * blur placeholder-ul pentru încărcare. Fișierele-sursă sunt JPEG q90 la
 * 2400px — vizual fără pierderi; singura compresie pe care o vede vizitatorul
 * e AVIF/WebP-ul produs de Next la servire.
 */
export type ProjectPhoto = {
  src: string | StaticImageData;
  /** Cadru landscape 3:2 — filmstrip-ul îi dă lățime în loc să-l taie pe portret. */
  wide?: boolean;
};

/**
 * Încăperile pe care le poate conține o ședință foto.
 *
 * Sunt CHEI, nu etichete: eticheta afișată vine din dicționarul de limbă
 * (`dict.spaces`). Până la 2026-09-14 aici stătea textul românesc, iar galeria
 * de bucătării îl filtra cu `label.includes("ucătărie")` — o potrivire pe
 * fragment care s-ar fi rupt tăcut la prima traducere, lăsând /bucatarii gol.
 */
export const SPACE_KEYS = [
  "antreu",
  "baie",
  "bar-bucatarie",
  "birou",
  "bucatarie",
  "bucatarie-dining",
  "camera-copilului",
  "dormitor",
  "dormitor-doi",
  "dormitor-matrimonial",
  "dressing",
  "living",
  "lounge",
  "sala-de-mese",
  "scara",
] as const;

export type SpaceKey = (typeof SPACE_KEYS)[number];

/** Ce spații intră în galeria transversală de bucătării. */
const KITCHEN_SPACE_KEYS: ReadonlySet<SpaceKey> = new Set<SpaceKey>([
  "bucatarie",
  "bucatarie-dining",
  "bar-bucatarie",
]);

/** Cum stau spațiile în date: cheie + cadre. */
export type ProjectSpaceData = {
  key: SpaceKey;
  photos: ProjectPhoto[];
};

/**
 * Ce consumă galeria: etichetă gata tradusă. Paginile fac traducerea cheii
 * înainte de a da mai departe, ca ProjectGallery să rămână fără limbă.
 */
export type ProjectSpace = {
  label?: string;
  photos: ProjectPhoto[];
};

export type Project = {
  slug: string;
  /** Numărul de cadre din galerie — selecția reală, nu inventat. */
  photoCount: number;
  href: string;
  cover: string | StaticImageData;
  /** Galeria, în ordinea în care parcurgi casa: spațiu după spațiu. */
  spaces: ProjectSpaceData[];
};

/** URL-ul unei coperți pentru contexte care cer string (og:image). */
export function coverUrl(cover: Project["cover"]): string {
  return typeof cover === "string" ? cover : cover.src;
}

/** Un spațiu din ședința locală — orientarea vine din dimensiunile reale. */
function spatiu(key: SpaceKey, ...images: StaticImageData[]): ProjectSpaceData {
  return {
    key,
    photos: images.map((img) => ({ src: img, ...(img.width > img.height ? { wide: true } : {}) })),
  };
}

export const PROJECTS: Project[] = [
  /* Ialoveni — selecția clientului pentru site (folderul „Ialoveni", primit
     2026-12-29): 19 cadre, toate păstrate. ALTĂ locuință decât „Strada Ialoveni"
     (str-ialoveni, barul din stejar afumat): aici e o casă cu bucătărie bej în L.
     Cadrele din același unghi nu stau una lângă alta (9304 și 9305 dinspre
     masă, 9266 și 9346 din față). Coperta e cadrul ales de client, DSC_9304:
     cadru LANDSCAPE, deci cover.jpg e un decupaj 3:4 din originalul de 4242px
     (de la 1900px spre dreapta: bucătăria întreagă, masa și florile). */
  {
    slug: "ialoveni",
    photoCount: 19,
    href: "/proiecte/ialoveni",
    cover: ialvCover,
    spaces: [
      spatiu("bucatarie-dining", ialvBucatarie01, ialvBucatarie02, ialvBucatarie03, ialvBucatarie04, ialvBucatarie05, ialvBucatarie06, ialvBucatarie07, ialvBucatarie08),
      spatiu("living", ialvLiving01, ialvLiving02),
      spatiu("dormitor", ialvDormitor01, ialvDormitor02),
      spatiu("dormitor-doi", ialvDormitorDoi01, ialvDormitorDoi02, ialvDormitorDoi03, ialvDormitorDoi04),
      spatiu("baie", ialvBaie01, ialvBaie02),
      spatiu("scara", ialvScara01),
    ],
  },
  /* Bulevardul Mircea cel Bătrân — selecția clientului pentru site (folderul
     „Mircea cel Batran", primit 2026-11-30): 7 cadre, toate păstrate. Doar
     bucătăria: fronturi bej mate în L, perete și blat cu model de marmură,
     coloane antracit cu frigiderul, cuptorul și o vitrină luminată. Cadrele din
     același unghi (spre chiuvetă: 5583, 5584, 5577) nu stau una lângă alta.
     Coperta e un cadru vertical nativ, DSC_5558 (vederea de ansamblu), ca la
     Ialoveni: cardul taie la 3:4 și un cadru landscape ar ieși mărit. Ședința
     completă (44 de cadre) e în galeria privată. */
  {
    slug: "bd-mircea-cel-batran",
    photoCount: 7,
    href: "/proiecte/bd-mircea-cel-batran",
    cover: mcbBucatarie01,
    spaces: [
      spatiu("bucatarie", mcbBucatarie01, mcbBucatarie02, mcbBucatarie03, mcbBucatarie04, mcbBucatarie05, mcbBucatarie06, mcbBucatarie07),
    ],
  },
  /* Stăuceni — selecția clientului pentru site (folderul „Stauceni", primit
     2026-11-30): 11 cadre, toate păstrate. Doar bucătăria: fronturi verde-salvie,
     dulapuri din lemn închis, perete cu model de marmură, plită pe gaz și o
     vitrină înaltă din sticlă pentru pahare. Cadrele din același unghi nu stau
     una lângă alta: ansamblul de la intrare (5592, 5591), colțul cu plita
     (5607, 5606) și plita văzută din față sau din lateral (5614, 5616) sunt
     despărțite de alte unghiuri. Coperta e cadru vertical nativ, DSC_5624
     (coloana din lemn cu cuptorul și bucătăria în fundal). Ședința completă
     (72 de cadre) e în galeria privată. */
  {
    slug: "stauceni",
    photoCount: 11,
    href: "/proiecte/stauceni",
    cover: staBucatarie01,
    spaces: [
      spatiu(
        "bucatarie",
        staBucatarie01,
        staBucatarie02,
        staBucatarie03,
        staBucatarie04,
        staBucatarie05,
        staBucatarie06,
        staBucatarie07,
        staBucatarie08,
        staBucatarie09,
        staBucatarie10,
        staBucatarie11,
      ),
    ],
  },
  /* Bulevardul Moscovei (fost „Strada", redenumit 2026-11-09 la cererea clientului) — selecția clientului pentru site (folderul „Str. Moscovei
     Site", 2026-10-30): 39 de fișiere, unul dublură („DSC_5313 (1)"), deci 38
     de cadre, toate păstrate. Clientul a mai urcat poze după prima descărcare
     (19 → 39), de aceea proiectul a fost refăcut în aceeași zi. Ordinea e cea
     cerută: bucătăria, zona TV, dormitorul (cu dulapul din sticlă striată),
     camera copiilor (două paturi, despărțitor din lamele, birou la fereastră),
     baia și antreul la urmă. În bucătărie (2026-11-01, la cererea clientului:
     „sunt poze din același unghi și par la fel la prima vedere") cele cinci
     cadre cu insula și masa văzute de la capătul mesei (5168 5313 5166 5253
     5306) nu mai stau una lângă alta: sunt pe pozițiile 1, 5, 9, 12 și 14, cu
     alte unghiuri între ele (spre living, coridorul, peretele negru, chiuveta).
     Coperta e cadrul ales de client, DSC_5168: cadru
     2:3, cover.jpg e un decupaj 3:4 din originalul de 4242px (330px tăiați de
     sus), ca lustra inelară să rămână în cadru. */
  {
    slug: "str-moscovei",
    photoCount: 38,
    href: "/proiecte/str-moscovei",
    cover: moscCover,
    spaces: [
      spatiu("bucatarie-dining", moscBucatarie01, moscBucatarie02, moscBucatarie03, moscBucatarie04, moscBucatarie05, moscBucatarie06, moscBucatarie07, moscBucatarie08, moscBucatarie09, moscBucatarie10, moscBucatarie11, moscBucatarie12, moscBucatarie13, moscBucatarie14),
      spatiu("living", moscLiving01, moscLiving02, moscLiving03, moscLiving04, moscLiving05, moscLiving06, moscLiving07, moscLiving08),
      spatiu("dormitor", moscDormitor01, moscDormitor02, moscDormitor03),
      spatiu("camera-copilului", moscCopii01, moscCopii02, moscCopii03, moscCopii04, moscCopii05, moscCopii06),
      spatiu("baie", moscBaie01, moscBaie02, moscBaie03),
      spatiu("antreu", moscAntreu01, moscAntreu02, moscAntreu03, moscAntreu04),
    ],
  },
  /* Ștefan cel Mare — ședința primită de la client pe 2026-10-23 (folderul
     „Stefan cel Mare (Site)"). Primul în listă, ca proiectul nou să intre în
     cele șase carduri de pe homepage. Din cele 45 de cadre au rămas 40: cinci
     erau același cadru repetat (regula de mai sus — tăiem repetițiile, nu
     acoperirea). Coperta e cadrul ales de client (2026-10-23): livingul
     deschis spre bucătărie, DSC_4752 — cadru LANDSCAPE, deci cover.jpg e un
     decupaj 3:4 făcut de noi din originalul de 4242px (poziție 0.62 pe
     orizontală: bucătăria întreagă, vitrina din stejar și colțul canapelei),
     nu o tăietură la întâmplare a browserului. */
  {
    slug: "bd-stefan-cel-mare",
    photoCount: 40,
    href: "/proiecte/bd-stefan-cel-mare",
    cover: scmCover,
    /* Ordinea e a clientului (2026-10-23): proiectul începe cu bucătăria,
       antreul vine la urmă. Tot atunci două cadre au fost mutate din antreu:
       poșeta pe polița din stejar e dulapul din dormitor (dormitor-11), nișa
       albă cu sticluțe face parte din baie (baie-08). */
    spaces: [
      spatiu("bucatarie-dining", scmBucatarie01, scmBucatarie02, scmBucatarie03, scmBucatarie04, scmBucatarie05, scmBucatarie06, scmBucatarie07, scmBucatarie08, scmBucatarie09, scmBucatarie10, scmBucatarie11),
      spatiu("living", scmLiving01, scmLiving02, scmLiving03, scmLiving04, scmLiving05, scmLiving06, scmLiving07, scmLiving08),
      spatiu("dormitor", scmDormitor01, scmDormitor02, scmDormitor03, scmDormitor04, scmDormitor05, scmDormitor06, scmDormitor07, scmDormitor08, scmDormitor09, scmDormitor10, scmDormitor11),
      spatiu("baie", scmBaie01, scmBaie02, scmBaie03, scmBaie04, scmBaie05, scmBaie06, scmBaie07, scmBaie08),
      spatiu("antreu", scmAntreu01, scmAntreu02),
    ],
  },
  /* Ședința foto completă, local. Ordinea spațiilor e parcursul fotografului
     prin casă; în fiecare spațiu, cadrul de ansamblu întâi, detaliile după. */
  {
    slug: "str-universitatii",
    photoCount: 30,
    href: "/proiecte/str-universitatii",
    /* Coperțile au fost alese din nou pe 2026-10-06, la cererea clientului
       („ceva mai frumos la fiecare proiect"): cadrul cel mai frumos al casei,
       tot PORTRET (regula de la Ialoveni), cu mobilierul MOBO în prim-plan —
       nu un perete de dressing, o baie sau o ușă de intrare. */
    cover: bucatarie02,
    spaces: [
      spatiu("dressing", dressing01, dressing02, dressing03),
      spatiu("bucatarie", bucatarie01, bucatarie02, bucatarie03, bucatarie04, bucatarie05, bucatarie06, bucatarie07),
      spatiu("living", living01, living02, living03, living04),
      spatiu("dormitor-matrimonial", dormitor01, dormitor02, dormitor03, dormitor04, dormitor05, dormitor06, dormitor07, dormitor08),
      spatiu("dormitor-doi", dormitorDoi01, dormitorDoi02),
      spatiu("baie", baie01),
      spatiu("antreu", antreu01, antreu02, antreu03, antreu04, antreu05),
    ],
  },
  {
    slug: "str-bucovina",
    photoCount: 20,
    href: "/proiecte/str-bucovina",
    cover: bucBucatarie02,
    spaces: [
      spatiu("antreu", bucAntreu01, bucAntreu02, bucAntreu03, bucAntreu04),
      spatiu("scara", bucScara01, bucScara02, bucScara03, bucScara04, bucScara05),
      spatiu("bucatarie", bucBucatarie01, bucBucatarie02, bucBucatarie03, bucBucatarie04, bucBucatarie05, bucBucatarie06),
      spatiu("baie", bucBaie01, bucBaie02),
      spatiu("dressing", bucDressing01, bucDressing02, bucDressing03),
    ],
  },
  {
    slug: "str-miorita",
    photoCount: 21,
    href: "/proiecte/str-miorita",
    cover: mioBucatarie02,
    spaces: [
      spatiu("antreu", mioAntreu01, mioAntreu02, mioAntreu03),
      spatiu("living", mioLiving01, mioLiving02, mioLiving03, mioLiving04, mioLiving05, mioLiving06),
      spatiu("bucatarie", mioBucatarie01, mioBucatarie02, mioBucatarie03, mioBucatarie04),
      spatiu("dormitor", mioDormitor01, mioDormitor02, mioDormitor03, mioDormitor04),
      spatiu("dressing", mioDressing01),
      spatiu("baie", mioBaie01, mioBaie02, mioBaie03),
    ],
  },
  {
    slug: "str-ialoveni",
    photoCount: 12,
    /* Coperta e un cadru VERTICAL — cerință de client: cardul taie la 3:4, iar
       cadrul landscape de lounge ieșea mărit și moale. bucatarie-03 e portret
       nativ și poartă semnătura proiectului: barul sub tavanul din lamele. */
    href: "/proiecte/str-ialoveni",
    cover: ialBucatarie03,
    spaces: [
      spatiu("lounge", ialLiving01),
      spatiu("bar-bucatarie", ialBucatarie01, ialBucatarie02, ialBucatarie03, ialBucatarie04, ialBucatarie05, ialBucatarie06, ialBucatarie07),
      spatiu("sala-de-mese", ialSala01, ialSala02, ialSala03, ialDetaliu01),
    ],
  },
  {
    slug: "str-valentin-rosca",
    photoCount: 23,
    href: "/proiecte/str-valentin-rosca",
    cover: vrDormitor05,
    spaces: [
      spatiu("birou", vrBirou01),
      spatiu("dressing", vrDressing01, vrDressing02),
      spatiu("dormitor-matrimonial", vrDormitor01, vrDormitor02, vrDormitor03, vrDormitor04, vrDormitor05, vrDormitor06, vrDormitor07),
      spatiu("dormitor-doi", vrDormitorDoi01),
      spatiu("bucatarie", vrBucatarie01, vrBucatarie02, vrBucatarie03, vrBucatarie04, vrBucatarie05),
      spatiu("baie", vrBaie01, vrBaie02, vrBaie03, vrBaie04, vrBaie05, vrBaie06, vrBaie07),
    ],
  },
  {
    slug: "str-constantin-stere",
    photoCount: 21,
    href: "/proiecte/str-constantin-stere",
    /* Copertă VERTICALĂ (regula stabilită la Ialoveni: cardul taie la 3:4,
       cadrele landscape ies moi) — 07, ales de client (08.10.2026): fronturile
       bej de sus, cuptorul și masa cu lalele, toată bucătăria într-un cadru. */
    cover: csBucatarie07,
    spaces: [
      spatiu("antreu", csAntreu01, csAntreu02, csAntreu03, csAntreu04),
      spatiu("bucatarie-dining", csBucatarie01, csBucatarie02, csBucatarie03, csBucatarie04, csBucatarie05, csBucatarie06, csBucatarie07),
      spatiu("living", csLiving01, csLiving02, csLiving03, csLiving04),
      spatiu("birou", csBirou01, csBirou02),
      spatiu("camera-copilului", csCopii01, csCopii02, csCopii03, csCopii04),
    ],
  },
  {
    slug: "str-moara-rosie",
    photoCount: 5,
    href: "/proiecte/str-moara-rosie",
    /* Copertă VERTICALĂ, ca la Ialoveni și Constantin Stere — 04 e portret
       nativ și e scena proiectului: masa ovală din stejar cu bucătăria albă
       în spate. */
    cover: mrBucatarie04,
    /* Un singur spațiu: bucătăria deschisă spre masă, de ansamblu spre detaliu. */
    spaces: [
      spatiu("bucatarie-dining", mrBucatarie01, mrBucatarie02, mrBucatarie03, mrBucatarie04, mrBucatarie05),
    ],
  },
];

export const PROJECTS_INDEX_HREF = "/proiecte";

/* ---------------------------------------------------- Galeria de bucătării -- */

/**
 * Cerință de client: „Bucătării" în meniu, cu click direct într-o galerie,
 * „organizată frumos". Nu e o colecție nouă de poze — e o tăietură
 * transversală prin aceleași ședințe: spațiul de bucătărie al fiecărui
 * proiect, etichetat cu adresa lui, în aceeași galerie pe spații de pe
 * paginile proiectelor. Un proiect nou cu bucătărie intră aici de la sine.
 */
export const KITCHENS_GALLERY: { slug: string; photos: ProjectPhoto[] }[] = PROJECTS.flatMap(
  (project) => {
    const kitchen = project.spaces.find((space) => KITCHEN_SPACE_KEYS.has(space.key));
    return kitchen ? [{ slug: project.slug, photos: kitchen.photos }] : [];
  },
);

export const KITCHENS_HREF = "/bucatarii";

/* --------------------------------------------------------------- Process -- */

export type Step = { n: string; title: string; description: string; icon: string };

export const PROCESS: Step[] = [
  {
    n: "01",
    title: "Consultație",
    description:
      "Începutul fiecărui proiect este o discuție personalizată. Scopul este să înțelegem nevoile și dorințele clientului pentru a crea un plan optim.",
    icon: "/wp/discussion.png",
  },
  {
    n: "02",
    title: "Măsurare",
    description:
      "Luăm măsurători exacte pentru a ne asigura că mobilierul se va încadra perfect. Acest pas garantează o utilizare optimă a spațiului.",
    icon: "/wp/ruler.png",
  },
  {
    n: "03",
    title: "Proiect 3D",
    description:
      "Realizăm un design personalizat care reflectă stilul și nevoile clientului. Fiecare proiect combină estetică, funcționalitate și calitate.",
    icon: "/wp/graphic-design.png",
  },
  {
    n: "04",
    title: "Prezentare",
    description:
      "Prezentăm clientului proiectul final pentru feedback și ajustări. Este etapa în care toate detaliile sunt stabilite.",
    icon: "/wp/presentation.png",
  },
  {
    n: "05",
    title: "Contractare",
    description:
      "Stabilim toate detaliile proiectului într-un contract clar și transparent. Clientul primește garanția calității.",
    icon: "/wp/contract.png",
  },
  {
    n: "06",
    title: "Producere",
    description:
      "Mobilierul este realizat cu precizie și atenție la detalii în atelierul nostru. Materialele premium garantează durabilitatea.",
    icon: "/wp/production-line.png",
  },
  {
    n: "07",
    title: "Livrare",
    description:
      "Mobilierul este livrat în siguranță, respectând termenii stabiliți. Livrarea include verificarea produselor înainte de instalare.",
    icon: "/wp/fast-delivery-3-1.png",
  },
  {
    n: "08",
    title: "Instalare",
    description:
      "Echipa noastră calificată instalează mobilierul cu profesionalism. Ne asigurăm că totul funcționează perfect.",
    icon: "/wp/support.png",
  },
  {
    n: "09",
    title: "Garanție",
    description:
      "Bucură-te de 5 ani garanție pentru toate produsele. Ne asigurăm că mobilierul tău va rezista testului timpului.",
    icon: "/wp/shield.png",
  },
];

/* ------------------------------------------------------------- Why / USP -- */

/* „Proiect 3D înainte de orice decizie" a dispărut de peste tot — clarificare
   de client: proiectul 3D se primește după contractare, nu e un cadou gratuit.
   Formularea corectă e „înainte de producție". */
export const ADVANTAGES = [
  "Proiect 3D detaliat al viitorului mobilier, înainte de producție.",
  "5 ani garanție și deservire la un singur apel, cu posibilitate de prelungire.",
  "Plată în 10 rate prin intermediul Microinvest.",
  "Abordare personalizată și încadrare rațională în buget.",
  "Trei categorii de materiale la alegere: Standard, Optim & Premium.",
  "Monitorizarea calității chiar în momentul montării.",
  "Predăm mobilierul doar după verificarea împreună cu clientul.",
] as const;

export const STATS = [
  { value: 5, suffix: " ani", label: "Garanție la tot mobilierul" },
  { value: 10, suffix: " rate", label: "Plată eșalonată prin Microinvest" },
  { value: 3, suffix: "", label: "Categorii de materiale la alegere" },
  { value: 9, suffix: " etape", label: "De la consultație la montaj" },
] as const;


/* ----------------------------------------------------------------- About -- */

export const ABOUT = {
  eyebrow: "Despre noi",
  title: "Transformăm fiecare locuință într-un spațiu confortabil, funcțional și plin de stil.",
  body: "MOBO Kitchens & Home este un brand creat pentru a transforma fiecare locuință într-un spațiu confortabil, funcțional și plin de stil. Suntem specializați în proiectarea și fabricarea de mobilă la comandă, cu un accent deosebit pe bucătăriile premium, oferind soluții personalizate pentru orice tip de spațiu și preferință.",
  mission:
    "Misiunea noastră: să creăm bucătării și mobilier de calitate premium care transformă casele în adevărate locuințe de vis — funcționale, estetice și adaptate nevoilor tale.",
  image: "/wp/proiect-3d-mobila-bucatarie-la-comanda-1.png",
} as const;

/* ----------------------------------------------------------- Testimonials -- */

/**
 * Recenziile REALE de pe profilul Google al MOBO („Mobo Bucătării", 4,8★,
 * 21 de note, 8 recenzii cu text — citite de pe Google Maps la 2026-09-05).
 * Cerință de client: recenziile de pe Google, cu fotografia omului acolo unde
 * profilul chiar are una.
 *
 * Textele sunt VERBATIM, cu ortografia autorului (unele fără diacritice).
 * Acolo unde Google trunchiază recenzia cu „…", textul e tăiat la ultima
 * propoziție completă — prefix exact, nimic parafrazat. Doar trei profiluri
 * au imagine reală (două persoane + un logo de firmă), salvate local în
 * assets/recenzii/; restul primesc cercul cu inițială, ca pe Google.
 */
export type Review = {
  name: string;
  text: string;
  /** Avatarul real de pe profilul Google, unde există. */
  photo?: StaticImageData;
  /** Fotografiile atașate recenziei chiar de client — cel mai puternic trust. */
  photos?: StaticImageData[];
};

export const REVIEWS: Review[] = [
  {
    name: "Tatiana Ursachi",
    photo: recTatiana,
    photos: [fotoTatiana01, fotoTatiana02],
    text: "Dupa o experienta neplacuta cu o alta companie, am apelat la Mobo Kitchens and Home prin recomandare si nu am ramas dezamagita :-) Designerul Corina mi-a inteles preferintele din prima.",
  },
  {
    name: "Svetlana Arcan",
    text: "Compania Mobo crează mobilier de calitate superioară din materiale premium, perfect pentru orice spațiu. Colecțiile dumnealor îmbină funcționalitatea cu estetica, oferind confort și eleganță pentru fiecare casa.",
  },
  {
    name: "Tania Burca",
    photo: recTania,
    text: "Super! Recomand cu drag baietii de la Mobo Bucatarii. Mi-au executat rapid design-ul bucatariei si al camerei copilului si acum deja sunt pe ultima suta de metri in procesul de montare. Operativi, organizati si fara surprize sau alte situatii de forta majora :)",
  },
  {
    name: "Everest Visuals",
    photo: recEverest,
    photos: [fotoEverest01, fotoEverest02],
    text: "Am apelat la echipa Mobo pentru doua proiecte de design interior si am ramas impresionati de profesionalismul si receptiviatea acestora. Am solicitat cateva modificari la proiecte care au fost executate rapid si calitativ.",
  },
  {
    name: "Olesea Corcebas",
    text: "Am avut o experiență excelentă cu MOBO Kitchens & Home! Dacă sunteți în căutarea unei companii de mobilier de calitate, îi recomand cu încredere. Cu ajutorul designerului Corina, toate ideile mele au devenit realitate.",
  },
  {
    name: "Lupu Marius",
    text: "Am avut o experiență extraordinară cu Mobo! De la prima interacțiune și până la livrarea mobilierului, totul a fost impecabil. Echipa lor este profesionistă, amabilă și foarte bine pregătită.",
  },
  {
    name: "Eugenia Ortoman",
    text: "Am făcut mobilierul pentru toată casa cu Mobo, o echipă tanara, dar îi recomand cu toată încrederea! Echipa a avut o răbdare incredibilă cu toate modificările și capriciile mele 😊",
  },
  {
    name: "Carolina Stoian",
    text: "Recomand cu drag Mobo kitchens&home. Am avut o experiență excelentă, de la prima discuție până la livrarea finală.",
  },
];

/** Nota și numărul de note de pe profilul Google (snapshot 2026-09-05). */
export const GOOGLE_RATING = { value: "4,8", count: 21 } as const;

/* ------------------------------------------------------------ Lead form -- */

/* Client, 2026-09-05: la „Ce mobilăm?" rămân exact aceste două exemple, iar
   întrebarea despre buget a dispărut din formular („asta ar putea speria").
   BUDGET_OPTIONS supraviețuiește doar pentru schema serverului — un lead vechi
   sau un client cu pagina în cache poate încă trimite un buget valid. */

/**
 * Ce mobilăm — ID-uri, nu etichete.
 *
 * Până la 2026-09-14 textul românesc era simultan eticheta afișată, valoarea
 * trimisă pe fir și enum-ul Zod de pe server. Cu site-ul în două limbi asta
 * s-ar fi rupt imediat: un vizitator rus ar fi trimis „Кухня", iar enum-ul
 * l-ar fi respins cu 422. Acum pe fir circulă ID-ul, iar eticheta vine din
 * dicționar.
 */
export const ROOM_IDS = ["kitchen", "whole-home"] as const;

export type RoomId = (typeof ROOM_IDS)[number];

/**
 * Valorile românești trimise de formular ÎNAINTE de 2026-09-14. Serverul le
 * acceptă în continuare: o pagină rămasă deschisă într-un tab sau servită din
 * cache încă postează textul vechi, și n-are de ce să piardă lead-ul.
 */
export const LEGACY_ROOM_VALUES = ["Bucătărie", "Întreaga locuință"] as const;

/** Ce scrie în CRM, indiferent de limba în care a completat vizitatorul —
    echipa MOBO citește CRM-ul în română. */
export const ROOM_CRM_LABEL: Record<RoomId, string> = {
  kitchen: "Bucătărie",
  "whole-home": "Întreaga locuință",
};

export const BUDGET_OPTIONS = [
  "Sub 30 000 MDL",
  "30 000 – 60 000 MDL",
  "60 000 – 120 000 MDL",
  "Peste 120 000 MDL",
  "Încă nu știu",
] as const;

/* ------------------------------------------------------- Pagina Servicii -- */

/**
 * Cele trei categorii de materiale dintre care alege clientul. Denumirile sunt
 * cele reale (MATERIALS); descrierile rezumă poziționarea fiecărei trepte fără
 * a promite branduri sau prețuri concrete pe treaptă.
 */
export const MATERIAL_TIERS = [
  {
    name: "Standard",
    blurb: "Soluția echilibrată: materiale verificate, finisaje curate și aceeași execuție atentă, la cel mai accesibil buget.",
  },
  {
    name: "Optim",
    blurb: "Cel mai des ales: plăci și feronerie de clasă superioară, mai multe decoruri și mecanisme silențioase incluse.",
  },
  {
    name: "Premium",
    blurb: "Materiale de top de la partenerii noștri europeni, fronturi speciale și accesorii din gamele înalte Blum și Hettich.",
  },
] as const;

/** Partenerii de materiale și feronerie, așa cum îi listează mobo.md. */
export const PARTNERS = [
  { name: "Egger", origin: "Austria", role: "plăci și decoruri" },
  { name: "AGT", origin: "Turcia", role: "fronturi MDF" },
  { name: "Fundermax", origin: "Austria", role: "suprafețe compacte" },
  { name: "SM'art", origin: "Italia", role: "suprafețe decorative" },
  { name: "Blum", origin: "Austria", role: "feronerie și soft-close" },
  { name: "Hettich", origin: "Germania", role: "sisteme de glisare" },
] as const;

/* ----------------------------------------------------- Pagina Despre noi -- */

export const ABOUT_PAGE = {
  headline: "Proiectăm și fabricăm mobilier la comandă pentru toată casa.",
  /** Repere reale, de pe mobo.md/despre-noi. */
  story:
    "MOBO Kitchens & Home a fost fondat în 2022 și lansat oficial la începutul lui 2023, ca un brand creat pentru a transforma fiecare locuință într-un spațiu confortabil, funcțional și plin de stil. În spatele lui stă o echipă de designeri, manageri de calitate și montatori care duce fiecare proiect de la prima măsurătoare până la montaj.",
  kitchens: [
    "Mobilier ergonomic, personalizat pe spațiul tău",
    "Soluții moderne cu sisteme de depozitare inteligente",
    "Materiale premium: Fundermax, AGT, SM'art, Egger",
    "Accesorii premium de la Hettich și Blum",
    "5 ani garanție pentru toate bucătăriile",
  ],
  beyondKitchens:
    "Mai mult decât bucătării: mobilăm toată casa — antreuri, dulapuri și dressinguri, ansambluri TV pentru living, mobilier de baie și de birou, plus mobilier tapițat pentru dormitoare.",
  team: [
    {
      role: "Designeri",
      blurb: "Cu studii de design interior, transformă fiecare măsurătoare într-un proiect 3D care arată exact ca rezultatul final.",
    },
    {
      role: "Manageri de calitate",
      blurb: "Urmăresc fiecare comandă din atelier până la montaj și verifică estetica și funcționarea fiecărui detaliu.",
    },
    {
      role: "Montatori calificați",
      blurb: "Cu ani de experiență în spate, instalează mobilierul precis și curat — și îl predau doar după verificarea împreună cu tine.",
    },
  ],
} as const;

/* ------------------------------------------------- Istoria (Despre noi) -- */

/**
 * Cronologia „Drumul nostru" de pe /despre-noi — istoria reală trimisă de
 * client (octombrie 2026): un reper pe an, din 2022 până azi.
 *
 * Aici stă doar structura; titlul, textul și punctele fiecărui an sunt în
 * dicționar, sub `history.<an>.title`, `.text`, `.point.<i>` și `.stat`.
 * Anul se tipărește direct din date — cifrele se citesc la fel în ambele limbi.
 * Un an nou = un obiect aici + cheile lui în content.ro.ts și content.ru.ts;
 * ultimul reper din listă e cel accentuat.
 */
export type Milestone = {
  year: string;
  /** Câte puncte are lista reperului (`history.<an>.point.0…`); 0 = doar text. */
  points: number;
  /** Cifra mare, numărată la intrarea în ecran; eticheta e `history.<an>.stat`. */
  stat?: { value: number; suffix: string };
};

export const HISTORY: Milestone[] = [
  { year: "2022", points: 0 },
  { year: "2023", points: 0 },
  { year: "2024", points: 2, stat: { value: 200, suffix: "+" } },
  { year: "2025", points: 3 },
  { year: "2026", points: 3 },
];

/* ---------------------------------------------------- Pagina Info clienți -- */

/**
 * Informațiile obligatorii privind protecția consumatorilor, preluate de pe
 * mobo.md/info-clienti. Autoritatea și datele ei de contact sunt publice.
 */
export const CONSUMER_INFO = {
  intro:
    "În conformitate cu legislația Republicii Moldova, consumatorii au dreptul de a fi informați și protejați. Pentru sesizări sau reclamații referitoare la produsele și serviciile noastre, contactează-ne mai întâi direct — răspundem în aceeași zi lucrătoare.",
  authority: {
    name: "Inspectoratul de Stat pentru Supravegherea Produselor Nealimentare și Protecția Consumatorilor",
    address: "str. Vasile Alecsandri 78, MD-2012, mun. Chișinău, Republica Moldova",
    phones: ["022 51 51 51", "022 50 19 81"],
    website: "https://consumator.gov.md",
    websiteLabel: "consumator.gov.md",
  },
} as const;
