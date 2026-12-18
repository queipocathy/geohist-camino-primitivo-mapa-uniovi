var wms_layers = [];


    var projection_ImgenesdesatliteSentinelyortofotosPNOA_0 = ol.proj.get('EPSG:3857');
    var projectionExtent_ImgenesdesatliteSentinelyortofotosPNOA_0 = projection_ImgenesdesatliteSentinelyortofotosPNOA_0.getExtent();
    var size_ImgenesdesatliteSentinelyortofotosPNOA_0 = ol.extent.getWidth(projectionExtent_ImgenesdesatliteSentinelyortofotosPNOA_0) / 256;
    var resolutions_ImgenesdesatliteSentinelyortofotosPNOA_0 = new Array(14);
    var matrixIds_ImgenesdesatliteSentinelyortofotosPNOA_0 = new Array(14);
    for (var z = 0; z < 14; ++z) {
        // generate resolutions and matrixIds arrays for this WMTS
        resolutions_ImgenesdesatliteSentinelyortofotosPNOA_0[z] = size_ImgenesdesatliteSentinelyortofotosPNOA_0 / Math.pow(2, z);
        matrixIds_ImgenesdesatliteSentinelyortofotosPNOA_0[z] = z;
    }
    var lyr_ImgenesdesatliteSentinelyortofotosPNOA_0 = new ol.layer.Tile({
                            source: new ol.source.WMTS(({
                                url: "https://www.ign.es/wmts/pnoa-ma",
                                attributions: ' ',
                                "layer": "OI.OrthoimageCoverage",
                                "TILED": "true",
             matrixSet: 'EPSG:3857',
             format: 'image/jpeg',
              projection: projection_ImgenesdesatliteSentinelyortofotosPNOA_0,
              tileGrid: new ol.tilegrid.WMTS({
                origin: ol.extent.getTopLeft(projectionExtent_ImgenesdesatliteSentinelyortofotosPNOA_0),
                resolutions: resolutions_ImgenesdesatliteSentinelyortofotosPNOA_0,
                matrixIds: matrixIds_ImgenesdesatliteSentinelyortofotosPNOA_0
              }),
              style: 'default',
              wrapX: true,
                                "VERSION": "1.0.0",
                            })),
                            title: 'Imágenes de satélite Sentinel y ortofotos PNOA',
                            opacity: 1.0,
                            
                            
                          });
var format_Lmitedeprovincias_1 = new ol.format.GeoJSON();
var features_Lmitedeprovincias_1 = format_Lmitedeprovincias_1.readFeatures(json_Lmitedeprovincias_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Lmitedeprovincias_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Lmitedeprovincias_1.addFeatures(features_Lmitedeprovincias_1);
var lyr_Lmitedeprovincias_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Lmitedeprovincias_1, 
                style: style_Lmitedeprovincias_1,
                popuplayertitle: 'Límite de provincias',
                interactive: false,
                title: '<img src="styles/legend/Lmitedeprovincias_1.png" /> Límite de provincias'
            });
var format_CaminoPrimitivo_2 = new ol.format.GeoJSON();
var features_CaminoPrimitivo_2 = format_CaminoPrimitivo_2.readFeatures(json_CaminoPrimitivo_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CaminoPrimitivo_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CaminoPrimitivo_2.addFeatures(features_CaminoPrimitivo_2);
var lyr_CaminoPrimitivo_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CaminoPrimitivo_2, 
                style: style_CaminoPrimitivo_2,
                popuplayertitle: 'Camino Primitivo',
                interactive: false,
                title: '<img src="styles/legend/CaminoPrimitivo_2.png" /> Camino Primitivo'
            });
var format_MonumentosdelCaminodeSantiago_3 = new ol.format.GeoJSON();
var features_MonumentosdelCaminodeSantiago_3 = format_MonumentosdelCaminodeSantiago_3.readFeatures(json_MonumentosdelCaminodeSantiago_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MonumentosdelCaminodeSantiago_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MonumentosdelCaminodeSantiago_3.addFeatures(features_MonumentosdelCaminodeSantiago_3);
var lyr_MonumentosdelCaminodeSantiago_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MonumentosdelCaminodeSantiago_3, 
                style: style_MonumentosdelCaminodeSantiago_3,
                popuplayertitle: 'Monumentos del Camino de Santiago',
                interactive: true,
                title: '<img src="styles/legend/MonumentosdelCaminodeSantiago_3.png" /> Monumentos del Camino de Santiago'
            });
var format_LmitedeCCAA_4 = new ol.format.GeoJSON();
var features_LmitedeCCAA_4 = format_LmitedeCCAA_4.readFeatures(json_LmitedeCCAA_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LmitedeCCAA_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LmitedeCCAA_4.addFeatures(features_LmitedeCCAA_4);
var lyr_LmitedeCCAA_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LmitedeCCAA_4, 
                style: style_LmitedeCCAA_4,
                popuplayertitle: 'Límite de CCAA',
                interactive: false,
                title: '<img src="styles/legend/LmitedeCCAA_4.png" /> Límite de CCAA'
            });

lyr_ImgenesdesatliteSentinelyortofotosPNOA_0.setVisible(true);lyr_Lmitedeprovincias_1.setVisible(true);lyr_CaminoPrimitivo_2.setVisible(true);lyr_MonumentosdelCaminodeSantiago_3.setVisible(true);lyr_LmitedeCCAA_4.setVisible(true);
var layersList = [lyr_ImgenesdesatliteSentinelyortofotosPNOA_0,lyr_Lmitedeprovincias_1,lyr_CaminoPrimitivo_2,lyr_MonumentosdelCaminodeSantiago_3,lyr_LmitedeCCAA_4];
lyr_Lmitedeprovincias_1.set('fieldAliases', {'INSPIREID': 'INSPIREID', 'COUNTRY': 'COUNTRY', 'NATLEV': 'NATLEV', 'NATLEVNAME': 'NATLEVNAME', 'NATCODE': 'NATCODE', 'NAMEUNIT': 'NAMEUNIT', 'CODNUT1': 'CODNUT1', 'CODNUT2': 'CODNUT2', 'CODNUT3': 'CODNUT3', });
lyr_CaminoPrimitivo_2.set('fieldAliases', {'id': 'id', 'agrupacion': 'agrupacion', 'id_camino': 'id_camino', 'camino': 'camino', 'id_etapa': 'id_etapa', 'etapa': 'etapa', 'lon_etapa': 'lon_etapa', 'lon_camino': 'lon_camino', 'pais': 'pais', 'fecha_edi': 'fecha_edi', });
lyr_MonumentosdelCaminodeSantiago_3.set('fieldAliases', {'Nombre del': 'Nombre del monumento', 'Localizaci': 'Localización', 'Espacio ge': 'Espacio geográfico', 'Datación': 'Datación', 'Fundación': 'Fundación', 'Estilo art': 'Estilo artístico', 'Fuente': 'Fuente', 'Imagen': 'Imagen', 'Etiquetas': 'Etiquetas', });
lyr_LmitedeCCAA_4.set('fieldAliases', {'INSPIREID': 'INSPIREID', 'NATIONALCO': 'NATIONALCO', 'COUNTRY': 'COUNTRY', 'NATLEV': 'NATLEV', 'NATLEVNAME': 'NATLEVNAME', 'LEGSTATUS': 'LEGSTATUS', 'ACCURACY': 'ACCURACY', 'NAME_BOUND': 'NAME_BOUND', 'DATE_BOUND': 'DATE_BOUND', 'URL_RESOUR': 'URL_RESOUR', });
lyr_Lmitedeprovincias_1.set('fieldImages', {'INSPIREID': 'TextEdit', 'COUNTRY': 'TextEdit', 'NATLEV': 'TextEdit', 'NATLEVNAME': 'TextEdit', 'NATCODE': 'TextEdit', 'NAMEUNIT': 'TextEdit', 'CODNUT1': 'TextEdit', 'CODNUT2': 'TextEdit', 'CODNUT3': 'TextEdit', });
lyr_CaminoPrimitivo_2.set('fieldImages', {'id': 'TextEdit', 'agrupacion': 'TextEdit', 'id_camino': 'TextEdit', 'camino': 'TextEdit', 'id_etapa': 'TextEdit', 'etapa': 'TextEdit', 'lon_etapa': 'TextEdit', 'lon_camino': 'TextEdit', 'pais': 'TextEdit', 'fecha_edi': 'TextEdit', });
lyr_MonumentosdelCaminodeSantiago_3.set('fieldImages', {'Nombre del': 'TextEdit', 'Localizaci': 'TextEdit', 'Espacio ge': 'TextEdit', 'Datación': 'TextEdit', 'Fundación': 'TextEdit', 'Estilo art': 'TextEdit', 'Fuente': 'TextEdit', 'Imagen': 'ExternalResource', 'Etiquetas': 'TextEdit', });
lyr_LmitedeCCAA_4.set('fieldImages', {'INSPIREID': 'TextEdit', 'NATIONALCO': 'TextEdit', 'COUNTRY': 'TextEdit', 'NATLEV': 'TextEdit', 'NATLEVNAME': 'TextEdit', 'LEGSTATUS': 'TextEdit', 'ACCURACY': 'TextEdit', 'NAME_BOUND': 'TextEdit', 'DATE_BOUND': 'DateTime', 'URL_RESOUR': 'TextEdit', });
lyr_Lmitedeprovincias_1.set('fieldLabels', {'INSPIREID': 'no label', 'COUNTRY': 'no label', 'NATLEV': 'no label', 'NATLEVNAME': 'no label', 'NATCODE': 'no label', 'NAMEUNIT': 'no label', 'CODNUT1': 'no label', 'CODNUT2': 'no label', 'CODNUT3': 'no label', });
lyr_CaminoPrimitivo_2.set('fieldLabels', {'id': 'no label', 'agrupacion': 'no label', 'id_camino': 'no label', 'camino': 'no label', 'id_etapa': 'no label', 'etapa': 'no label', 'lon_etapa': 'no label', 'lon_camino': 'no label', 'pais': 'no label', 'fecha_edi': 'no label', });
lyr_MonumentosdelCaminodeSantiago_3.set('fieldLabels', {'Nombre del': 'inline label - always visible', 'Localizaci': 'inline label - always visible', 'Espacio ge': 'inline label - always visible', 'Datación': 'inline label - always visible', 'Fundación': 'inline label - always visible', 'Estilo art': 'inline label - always visible', 'Fuente': 'inline label - always visible', 'Imagen': 'inline label - visible with data', 'Etiquetas': 'hidden field', });
lyr_LmitedeCCAA_4.set('fieldLabels', {'INSPIREID': 'no label', 'NATIONALCO': 'no label', 'COUNTRY': 'no label', 'NATLEV': 'no label', 'NATLEVNAME': 'no label', 'LEGSTATUS': 'no label', 'ACCURACY': 'no label', 'NAME_BOUND': 'no label', 'DATE_BOUND': 'no label', 'URL_RESOUR': 'no label', });
lyr_LmitedeCCAA_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});