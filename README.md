# Tanzania Water Points

Download WGS 84 point layers from a supplied 1,000-row extract of the Water Point Data Exchange (WPdx-Basic). The extract covers 10 regions and 16 districts and contains 998 published records. It represents the coverage of the supplied extract.

- [All 998 water points in one GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/tanzania-water-points.geojson)
- [All 10 regional layers in one ZIP](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/tanzania-water-points-by-region.zip)
- [All 16 district layers in one ZIP](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/tanzania-water-points-by-district.zip)
- [Download index CSV](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/download-index.csv)
- [Data-quality log CSV](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/data-quality.csv)

In QGIS, extract the ZIP if you used a bulk download, then drag the `.geojson` files into the map. Coordinates are stored in longitude, latitude order. Regional and district layers overlap, so use one level when counting water points.

## Region downloads

| Region | Points | Download |
| --- | ---: | --- |
| Dodoma | 2 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/dodoma.geojson) |
| Iringa | 2 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/iringa.geojson) |
| Kigoma | 965 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/kigoma.geojson) |
| Morogoro | 4 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/morogoro.geojson) |
| Mwanza | 3 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/mwanza.geojson) |
| Njombe | 1 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/njombe.geojson) |
| Pwani | 7 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/pwani.geojson) |
| Simiyu | 1 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/simiyu.geojson) |
| Singida | 10 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/singida.geojson) |
| Tabora | 3 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/regions/tabora.geojson) |

## District downloads

| Region | District | Points | Download |
| --- | --- | ---: | --- |
| Dodoma | Dodoma | 2 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/dodoma/dodoma.geojson) |
| Iringa | Kilolo | 1 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/iringa/kilolo.geojson) |
| Iringa | Mufindi | 1 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/iringa/mufindi.geojson) |
| Kigoma | Kasulu | 2 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/kigoma/kasulu.geojson) |
| Kigoma | Kigoma | 665 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/kigoma/kigoma.geojson) |
| Kigoma | Uvinza | 259 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/kigoma/uvinza.geojson) |
| Morogoro | Morogoro | 4 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/morogoro/morogoro.geojson) |
| Mwanza | Ilemela | 1 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/mwanza/ilemela.geojson) |
| Mwanza | Nyamagana | 2 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/mwanza/nyamagana.geojson) |
| Njombe | Ludewa | 1 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/njombe/ludewa.geojson) |
| Pwani | Kisarawe | 7 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/pwani/kisarawe.geojson) |
| Simiyu | Busega | 1 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/simiyu/busega.geojson) |
| Singida | Ikungi | 1 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/singida/ikungi.geojson) |
| Singida | Manyoni | 3 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/singida/manyoni.geojson) |
| Singida | Singida | 6 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/singida/singida.geojson) |
| Tabora | Igunga | 3 | [GeoJSON](https://raw.githubusercontent.com/Heed725/Tanzania-WaterPoint-Datas/main/districts/tabora/igunga.geojson) |

## Source and processing

- Source extract `jfkt-jmqa.csv` from [WPdx-Basic](https://data.waterpointdata.org/dataset/Water-Point-Data-Exchange-WPdx-Basic-/jfkt-jmqa). Each feature credits its contributing `source` and `dataset_title` and links to the source dataset in `data_lnk`. See the [WPdx data submission policy](https://www.waterpointdata.org/data-submission-policy/) for attribution and licensing terms.
- Assigned regions and districts by intersecting the points with the [District Council boundaries](https://github.com/Heed725/Tanzania_Admin_Shapefiles/tree/9dd48fd70f399d49e4df12cf2c704901beed8db2) in `District_Council.shp`. The output uses `reg_name` and `dist_name` for grouping. The original source and WPdx administrative labels remain available as attributes. Where polygon and WPdx district labels differ, the polygon determines the download group.
- Corrected four GETF records by swapping latitude and longitude. The corrected coordinates fall in Morogoro District and agree with the source region. Filter on `coordinates_swapped` to identify them.
- Kept 39 Kigoma records with WPdx's Lake Tanganyika label and no intersecting district in the Kigoma and all-points GeoJSON files. Their `district` is null, so the district ZIP contains 959 records. Two WPdx records labelled Burundi with no Tanzanian boundary match are listed in the data-quality log and excluded from the layers.
- Kept source and WPdx status values as supplied. Use `status_clean` to filter by WPdx's status categories or `water_source_category` to filter by water source type. Treat these values as historical observations. Coordinate corrections did not recalculate status or ward information.
