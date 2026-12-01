# Tanzania Water Points

[![Interactive map](https://img.shields.io/badge/Interactive_Map-Open-066B83?style=flat-square)](https://heed725.github.io/Tanzania-WaterPoint-Datas/)
[![ADM2 districts](https://img.shields.io/badge/ADM2_Districts-150-1766A3?style=flat-square)](#adm2-districts)
[![District councils](https://img.shields.io/badge/District_Councils-195-066B83?style=flat-square)](#district-councils)
[![Regions](https://img.shields.io/badge/Regions-31-138457?style=flat-square)](#regions)
[![Data source](https://img.shields.io/badge/Data_Source-WPdx--Basic-235A73?style=flat-square)](https://data.waterpointdata.org/dataset/Water-Point-Data-Exchange-WPdx-Basic-/jfkt-jmqa)

[Open the interactive map](https://heed725.github.io/Tanzania-WaterPoint-Datas/) to browse areas, view their points, and download GeoJSON.

Download WGS 84 point layers from the nationwide Water Point Data Exchange (WPdx-Basic) export. The index covers **all 150 ADM2 districts and 31 regions** in the [Tanzania boundary dataset](https://github.com/Heed725/Tanzania_Admin_Shapefiles/tree/9dd48fd70f399d49e4df12cf2c704901beed8db2), including **11 Zanzibar districts**. The map also provides the source layer’s **195 district council units** as a separate download level.

- [All 195 council water-point layers (ZIP)](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/tanzania-water-points-by-council.zip)
- [Council download index with map links (CSV)](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/council-download-index.csv)
- [All 150 ADM2 district layers (ZIP)](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/tanzania-water-points-by-district.zip)
- [All 31 regional layers (ZIP)](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/tanzania-water-points-by-region.zip)
- [Download index (CSV)](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/download-index.csv)
- [WPdx contributors and source datasets (CSV)](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/data-sources.csv)
- [Coordinate checks and exclusions (CSV)](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/data-quality.csv)

The district layers contain 25,996 records in 74 districts. The other 76 districts, including all 11 in Zanzibar, have empty GeoJSON layers because this WPdx export supplied no records assignable to them. **Zero means no assigned WPdx records for that district.** The regional layers contain 26,088 records, including 92 points with a WPdx region but no confirmed district.

To use the data in QGIS, extract either ZIP and drag the individual GeoJSON files into the map. Each regional and district file is also available below. Use a single grouping level when counting records.

## District councils

| Boundary layer | Administrative level | Source archive |
| --- | --- | --- |
| District Councils | Admin Level 2 | [District_Council.zip](https://github.com/Heed725/Tanzania_Admin_Shapefiles/releases/download/layer-downloads/District_Council.zip) |

The **Councils** view on the [interactive map](https://heed725.github.io/Tanzania-WaterPoint-Datas/) uses the 195 individual units in the archive, including district, town, municipal, and city councils. The **Districts** view groups councils that share a district code into 150 districts. For example, Arumeru District includes Arusha District Council and Meru District Council.

The 25,996 district-matched WPdx records each intersect one council. There are 89 councils with at least one WPdx record and 106 with empty layers. All 195 council layers are in the [council ZIP](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/tanzania-water-points-by-council.zip). Use the [council index](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/council-download-index.csv) to locate a file in the ZIP or open an individual council on the map.

## Data credits

<a href="https://www.waterpointdata.org/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/wpdx-logo-dark.png">
    <img alt="Water Point Data Exchange (WPdx) logo" src="assets/wpdx-logo.png" width="200">
  </picture>
</a>

Water-point data comes from the [Water Point Data Exchange (WPdx-Basic)](https://data.waterpointdata.org/dataset/Water-Point-Data-Exchange-WPdx-Basic-/jfkt-jmqa). Thank you to WPdx and the organizations that collected and shared the records. The [contributor and source index](data-sources.csv) credits each contributing organization and links to its dataset. See the [WPdx data submission policy](https://www.waterpointdata.org/data-submission-policy/) for reuse and attribution terms.

Logo courtesy of [WPdx](https://www.waterpointdata.org/). Tanzania data filtering, district grouping, GeoJSON exports, and the interactive map are by [Heed725](https://github.com/Heed725).

## Regions

| Region | WPdx records | Download |
| --- | ---: | --- |
| Arusha | 1175 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/arusha.geojson) |
| Dar es Salaam | 2 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/dar-es-salaam.geojson) |
| Dodoma | 2953 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/dodoma.geojson) |
| Geita | 355 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/geita.geojson) |
| Iringa | 53 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/iringa.geojson) |
| Kagera | 2808 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/kagera.geojson) |
| Kaskazini Pemba | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/kaskazini-pemba.geojson) |
| Kaskazini Unguja | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/kaskazini-unguja.geojson) |
| Katavi | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/katavi.geojson) |
| Kigoma | 2130 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/kigoma.geojson) |
| Kilimanjaro | 1923 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/kilimanjaro.geojson) |
| Kusini Pemba | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/kusini-pemba.geojson) |
| Kusini Unguja | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/kusini-unguja.geojson) |
| Lindi | 193 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/lindi.geojson) |
| Manyara | 149 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/manyara.geojson) |
| Mara | 358 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/mara.geojson) |
| Mbeya | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/mbeya.geojson) |
| Mjini Magharibi | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/mjini-magharibi.geojson) |
| Morogoro | 1307 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/morogoro.geojson) |
| Mtwara | 421 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/mtwara.geojson) |
| Mwanza | 1046 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/mwanza.geojson) |
| Njombe | 2117 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/njombe.geojson) |
| Pwani | 1422 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/pwani.geojson) |
| Rukwa | 487 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/rukwa.geojson) |
| Ruvuma | 823 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/ruvuma.geojson) |
| Shinyanga | 445 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/shinyanga.geojson) |
| Simiyu | 992 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/simiyu.geojson) |
| Singida | 2131 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/singida.geojson) |
| Songwe | 801 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/songwe.geojson) |
| Tabora | 1652 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/tabora.geojson) |
| Tanga | 345 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/tanga.geojson) |

## ADM2 districts

### Arusha

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Arumeru | 02-02 | 47 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/arusha/arumeru.geojson) |
| Arusha | 02-06 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/arusha/arusha.geojson) |
| Karatu | 02-04 | 512 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/arusha/karatu.geojson) |
| Longido | 02-03 | 307 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/arusha/longido.geojson) |
| Monduli | 02-01 | 307 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/arusha/monduli.geojson) |
| Ngorongoro | 02-05 | 2 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/arusha/ngorongoro.geojson) |

### Dar es Salaam

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Ilala | 07-02 | 2 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/dar-es-salaam/ilala.geojson) |
| Kigamboni | 07-04 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/dar-es-salaam/kigamboni.geojson) |
| Kinondoni | 07-01 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/dar-es-salaam/kinondoni.geojson) |
| Temeke | 07-03 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/dar-es-salaam/temeke.geojson) |
| Ubungo | 07-05 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/dar-es-salaam/ubungo.geojson) |

### Dodoma

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Bahi | 01-06 | 353 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/dodoma/bahi.geojson) |
| Chamwino | 01-04 | 454 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/dodoma/chamwino.geojson) |
| Chemba | 01-07 | 436 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/dodoma/chemba.geojson) |
| Dodoma | 01-05 | 367 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/dodoma/dodoma.geojson) |
| Kondoa | 01-01 | 569 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/dodoma/kondoa.geojson) |
| Kongwa | 01-03 | 380 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/dodoma/kongwa.geojson) |
| Mpwapwa | 01-02 | 394 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/dodoma/mpwapwa.geojson) |

### Geita

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Bukombe | 25-04 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/geita/bukombe.geojson) |
| Chato | 25-05 | 345 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/geita/chato.geojson) |
| Geita | 25-01 | 7 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/geita/geita.geojson) |
| Mbogwe | 25-03 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/geita/mbogwe.geojson) |
| Nyang'hwale | 25-02 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/geita/nyang-hwale.geojson) |

### Iringa

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Iringa | 11-01 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/iringa/iringa.geojson) |
| Kilolo | 11-03 | 4 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/iringa/kilolo.geojson) |
| Mufindi | 11-02 | 49 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/iringa/mufindi.geojson) |

### Kagera

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Biharamulo | 18-04 | 244 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/kagera/biharamulo.geojson) |
| Bukoba | 18-02 | 567 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/kagera/bukoba.geojson) |
| Karagwe | 18-01 | 23 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/kagera/karagwe.geojson) |
| Kyerwa | 18-06 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/kagera/kyerwa.geojson) |
| Missenyi | 18-07 | 522 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/kagera/missenyi.geojson) |
| Muleba | 18-03 | 480 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/kagera/muleba.geojson) |
| Ngara | 18-05 | 972 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/kagera/ngara.geojson) |

### Kaskazini Pemba

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Micheweni | 54-02 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/kaskazini-pemba/micheweni.geojson) |
| Wete | 54-01 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/kaskazini-pemba/wete.geojson) |

### Kaskazini Unguja

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Kaskazini A | 51-01 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/kaskazini-unguja/kaskazini-a.geojson) |
| Kaskazini B | 51-02 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/kaskazini-unguja/kaskazini-b.geojson) |

### Katavi

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Mlele | 23-03 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/katavi/mlele.geojson) |
| Mpanda | 23-01 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/katavi/mpanda.geojson) |
| Tanganyika | 23-02 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/katavi/tanganyika.geojson) |

### Kigoma

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Buhigwe | 16-05 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/kigoma/buhigwe.geojson) |
| Kakonko | 16-06 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/kigoma/kakonko.geojson) |
| Kasulu | 16-02 | 4 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/kigoma/kasulu.geojson) |
| Kibondo | 16-01 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/kigoma/kibondo.geojson) |
| Kigoma | 16-03 | 1468 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/kigoma/kigoma.geojson) |
| Uvinza | 16-04 | 570 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/kigoma/uvinza.geojson) |

### Kilimanjaro

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Hai | 03-05 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/kilimanjaro/hai.geojson) |
| Moshi | 03-04 | 3 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/kilimanjaro/moshi.geojson) |
| Mwanga | 03-02 | 1306 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/kilimanjaro/mwanga.geojson) |
| Rombo | 03-01 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/kilimanjaro/rombo.geojson) |
| Same | 03-03 | 614 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/kilimanjaro/same.geojson) |
| Siha | 03-06 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/kilimanjaro/siha.geojson) |

### Kusini Pemba

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Chake Chake | 55-01 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/kusini-pemba/chake-chake.geojson) |
| Mkoani | 55-02 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/kusini-pemba/mkoani.geojson) |

### Kusini Unguja

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Kati | 52-01 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/kusini-unguja/kati.geojson) |
| Kusini | 52-02 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/kusini-unguja/kusini.geojson) |

### Lindi

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Kilwa | 08-01 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/lindi/kilwa.geojson) |
| Lindi | 08-02 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/lindi/lindi.geojson) |
| Liwale | 08-04 | 192 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/lindi/liwale.geojson) |
| Nachingwea | 08-03 | 1 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/lindi/nachingwea.geojson) |
| Ruangwa | 08-05 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/lindi/ruangwa.geojson) |

### Manyara

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Babati | 21-01 | 8 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/manyara/babati.geojson) |
| Hanang | 21-02 | 1 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/manyara/hanang.geojson) |
| Kiteto | 21-05 | 140 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/manyara/kiteto.geojson) |
| Mbulu | 21-03 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/manyara/mbulu.geojson) |
| Simanjiro | 21-04 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/manyara/simanjiro.geojson) |

### Mara

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Bunda | 20-04 | 358 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/mara/bunda.geojson) |
| Butiama | 20-05 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/mara/butiama.geojson) |
| Musoma | 20-03 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/mara/musoma.geojson) |
| Rorya | 20-06 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/mara/rorya.geojson) |
| Serengeti | 20-02 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/mara/serengeti.geojson) |
| Tarime | 20-01 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/mara/tarime.geojson) |

### Mbeya

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Chunya | 12-01 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/mbeya/chunya.geojson) |
| Kyela | 12-03 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/mbeya/kyela.geojson) |
| Mbarali | 12-05 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/mbeya/mbarali.geojson) |
| Mbeya | 12-02 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/mbeya/mbeya.geojson) |
| Rungwe | 12-04 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/mbeya/rungwe.geojson) |

### Mjini Magharibi

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Magharibi A | 53-02 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/mjini-magharibi/magharibi-a.geojson) |
| Magharibi B | 53-03 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/mjini-magharibi/magharibi-b.geojson) |
| Mjini | 53-01 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/mjini-magharibi/mjini.geojson) |

### Morogoro

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Gairo | 05-07 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/morogoro/gairo.geojson) |
| Kilombero | 05-03 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/morogoro/kilombero.geojson) |
| Kilosa | 05-01 | 1 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/morogoro/kilosa.geojson) |
| Malinyi | 05-05 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/morogoro/malinyi.geojson) |
| Morogoro | 05-02 | 757 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/morogoro/morogoro.geojson) |
| Mvomero | 05-06 | 549 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/morogoro/mvomero.geojson) |
| Ulanga | 05-04 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/morogoro/ulanga.geojson) |

### Mtwara

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Masasi | 09-03 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/mtwara/masasi.geojson) |
| Mtwara | 09-01 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/mtwara/mtwara.geojson) |
| Nanyumbu | 09-05 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/mtwara/nanyumbu.geojson) |
| Newala | 09-02 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/mtwara/newala.geojson) |
| Tandahimba | 09-04 | 421 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/mtwara/tandahimba.geojson) |

### Mwanza

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Ilemela | 19-06 | 8 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/mwanza/ilemela.geojson) |
| Kwimba | 19-04 | 1 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/mwanza/kwimba.geojson) |
| Magu | 19-02 | 656 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/mwanza/magu.geojson) |
| Misungwi | 19-07 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/mwanza/misungwi.geojson) |
| Nyamagana | 19-03 | 32 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/mwanza/nyamagana.geojson) |
| Sengerema | 19-05 | 348 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/mwanza/sengerema.geojson) |
| Ukerewe | 19-01 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/mwanza/ukerewe.geojson) |

### Njombe

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Ludewa | 22-02 | 12 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/njombe/ludewa.geojson) |
| Makete | 22-03 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/njombe/makete.geojson) |
| Njombe | 22-01 | 844 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/njombe/njombe.geojson) |
| Wanging'ombe | 22-04 | 1261 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/njombe/wanging-ombe.geojson) |

### Pwani

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Bagamoyo | 06-01 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/pwani/bagamoyo.geojson) |
| Kibaha | 06-02 | 2 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/pwani/kibaha.geojson) |
| Kibiti | 06-07 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/pwani/kibiti.geojson) |
| Kisarawe | 06-03 | 812 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/pwani/kisarawe.geojson) |
| Mafia | 06-06 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/pwani/mafia.geojson) |
| Mkuranga | 06-04 | 608 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/pwani/mkuranga.geojson) |
| Rufiji | 06-05 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/pwani/rufiji.geojson) |

### Rukwa

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Kalambo | 15-01 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/rukwa/kalambo.geojson) |
| Nkasi | 15-03 | 487 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/rukwa/nkasi.geojson) |
| Sumbawanga | 15-02 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/rukwa/sumbawanga.geojson) |

### Ruvuma

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Mbinga | 10-03 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/ruvuma/mbinga.geojson) |
| Namtumbo | 10-05 | 823 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/ruvuma/namtumbo.geojson) |
| Nyasa | 10-04 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/ruvuma/nyasa.geojson) |
| Songea | 10-02 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/ruvuma/songea.geojson) |
| Tunduru | 10-01 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/ruvuma/tunduru.geojson) |

### Shinyanga

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Kahama | 17-01 | 445 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/shinyanga/kahama.geojson) |
| Kishapu | 17-02 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/shinyanga/kishapu.geojson) |
| Shinyanga | 17-03 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/shinyanga/shinyanga.geojson) |

### Simiyu

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Bariadi | 24-01 | 2 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/simiyu/bariadi.geojson) |
| Busega | 24-05 | 437 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/simiyu/busega.geojson) |
| Itilima | 24-02 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/simiyu/itilima.geojson) |
| Maswa | 24-04 | 550 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/simiyu/maswa.geojson) |
| Meatu | 24-03 | 3 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/simiyu/meatu.geojson) |

### Singida

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Ikungi | 13-04 | 526 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/singida/ikungi.geojson) |
| Iramba | 13-01 | 309 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/singida/iramba.geojson) |
| Manyoni | 13-03 | 408 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/singida/manyoni.geojson) |
| Mkalama | 13-05 | 295 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/singida/mkalama.geojson) |
| Singida | 13-02 | 593 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/singida/singida.geojson) |

### Songwe

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Ileje | 26-04 | 2 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/songwe/ileje.geojson) |
| Mbozi | 26-03 | 625 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/songwe/mbozi.geojson) |
| Momba | 26-01 | 174 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/songwe/momba.geojson) |
| Songwe | 26-02 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/songwe/songwe.geojson) |

### Tabora

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Igunga | 14-02 | 250 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/tabora/igunga.geojson) |
| Kaliua | 14-07 | 364 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/tabora/kaliua.geojson) |
| Nzega | 14-01 | 385 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/tabora/nzega.geojson) |
| Sikonge | 14-05 | 161 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/tabora/sikonge.geojson) |
| Tabora | 14-06 | 96 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/tabora/tabora.geojson) |
| Urambo | 14-04 | 203 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/tabora/urambo.geojson) |
| Uyui | 14-03 | 193 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/tabora/uyui.geojson) |

### Tanga

| District | ADM2 code | WPdx records | Download |
| --- | --- | ---: | --- |
| Handeni | 04-06 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/tanga/handeni.geojson) |
| Kilindi | 04-07 | 1 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/tanga/kilindi.geojson) |
| Korogwe | 04-02 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/tanga/korogwe.geojson) |
| Lushoto | 04-01 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/tanga/lushoto.geojson) |
| Mkinga | 04-08 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/tanga/mkinga.geojson) |
| Muheza | 04-03 | 344 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/tanga/muheza.geojson) |
| Pangani | 04-05 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/tanga/pangani.geojson) |
| Tanga | 04-04 | 0 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/tanga/tanga.geojson) |

## Water-point categories on the map

Select a council, district, or region and choose **Show points**. Filter by water source, technology, reported condition, or facility type. Source and technology filters include available detailed labels, such as borehole/tubewell and specific hand-pump models. Marker colors show the reported condition. Download the matching points with their source group, technology group, and facility classification added as GeoJSON attributes.

Groups and facility labels come from WPdx-Basic. Where WPdx has no category, the map displays **Not categorized by WPdx** and the export leaves that category null. Detailed labels remain available where supplied. Facility categories and reported condition describe the source records and do not provide a current drinking-water quality assessment.

## Sources and processing

- Queried the [WPdx-Basic dataset](https://data.waterpointdata.org/dataset/Water-Point-Data-Exchange-WPdx-Basic-/jfkt-jmqa) on 1 December 2026 using source country codes TZ and TZA, source country name Tanzania, or WPdx's cleaned country code TZA. The query returned 28,312 unique records and included every row ID in the original 1,000-row extract. Excluded 2,175 records whose source country identified another country. See the [WPdx data submission policy](https://www.waterpointdata.org/data-submission-policy/) for attribution and licensing terms.
- Grouped the 195 council polygons in [District_Council.shp](https://github.com/Heed725/Tanzania_Admin_Shapefiles/blob/9dd48fd70f399d49e4df12cf2c704901beed8db2/District_Council.shp) by regional and district codes. Districts with several councils have one ADM2 download. A point received an ADM2 code when it intersected exactly one district. A point without a district match could still be included under its recognized WPdx region if its cleaned country was Tanzania. Excluded 49 records without a confirmed Tanzania location.
- Corrected four reversed coordinate pairs that matched the source region of Morogoro after swapping. Kept each WPdx row as a feature, so distinct rows can have the same location. Status and report date describe the original observation. The `source_id` attribute links to the contributor and dataset in `data-sources.csv`.
