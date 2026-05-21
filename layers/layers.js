var wms_layers = [];


        var lyr_Positronretina_0 = new ol.layer.Tile({
            'title': 'Positron (retina)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}@2x.png'
            })
        });
var format_kecamatan_genteng_ar_1 = new ol.format.GeoJSON();
var features_kecamatan_genteng_ar_1 = format_kecamatan_genteng_ar_1.readFeatures(json_kecamatan_genteng_ar_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kecamatan_genteng_ar_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kecamatan_genteng_ar_1.addFeatures(features_kecamatan_genteng_ar_1);
var lyr_kecamatan_genteng_ar_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kecamatan_genteng_ar_1, 
                style: style_kecamatan_genteng_ar_1,
                popuplayertitle: 'kecamatan_genteng_ar',
                interactive: true,
    title: 'kecamatan_genteng_ar<br />\
    <img src="styles/legend/kecamatan_genteng_ar_1_0.png" /> Embong Kaliasin<br />\
    <img src="styles/legend/kecamatan_genteng_ar_1_1.png" /> Genteng<br />\
    <img src="styles/legend/kecamatan_genteng_ar_1_2.png" /> Kapasari<br />\
    <img src="styles/legend/kecamatan_genteng_ar_1_3.png" /> Ketabang<br />\
    <img src="styles/legend/kecamatan_genteng_ar_1_4.png" /> Peneleh<br />\
    <img src="styles/legend/kecamatan_genteng_ar_1_5.png" /> <br />' });
var format_intersection_2 = new ol.format.GeoJSON();
var features_intersection_2 = format_intersection_2.readFeatures(json_intersection_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_intersection_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_intersection_2.addFeatures(features_intersection_2);
var lyr_intersection_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_intersection_2, 
                style: style_intersection_2,
                popuplayertitle: 'intersection',
                interactive: true,
                title: '<img src="styles/legend/intersection_2.png" /> intersection'
            });
var format_serviceareajalanservice_area_lines_3 = new ol.format.GeoJSON();
var features_serviceareajalanservice_area_lines_3 = format_serviceareajalanservice_area_lines_3.readFeatures(json_serviceareajalanservice_area_lines_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_serviceareajalanservice_area_lines_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_serviceareajalanservice_area_lines_3.addFeatures(features_serviceareajalanservice_area_lines_3);
var lyr_serviceareajalanservice_area_lines_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_serviceareajalanservice_area_lines_3, 
                style: style_serviceareajalanservice_area_lines_3,
                popuplayertitle: 'service area jalan — service_area_lines',
                interactive: true,
                title: '<img src="styles/legend/serviceareajalanservice_area_lines_3.png" /> service area jalan — service_area_lines'
            });
var format_jalan_clean_4 = new ol.format.GeoJSON();
var features_jalan_clean_4 = format_jalan_clean_4.readFeatures(json_jalan_clean_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalan_clean_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalan_clean_4.addFeatures(features_jalan_clean_4);
var lyr_jalan_clean_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalan_clean_4, 
                style: style_jalan_clean_4,
                popuplayertitle: 'jalan_clean',
                interactive: true,
                title: '<img src="styles/legend/jalan_clean_4.png" /> jalan_clean'
            });
var format_halte_pt_5 = new ol.format.GeoJSON();
var features_halte_pt_5 = format_halte_pt_5.readFeatures(json_halte_pt_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_halte_pt_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_halte_pt_5.addFeatures(features_halte_pt_5);
var lyr_halte_pt_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_halte_pt_5, 
                style: style_halte_pt_5,
                popuplayertitle: 'halte_pt',
                interactive: true,
                title: '<img src="styles/legend/halte_pt_5.png" /> halte_pt'
            });

lyr_Positronretina_0.setVisible(true);lyr_kecamatan_genteng_ar_1.setVisible(true);lyr_intersection_2.setVisible(true);lyr_serviceareajalanservice_area_lines_3.setVisible(true);lyr_jalan_clean_4.setVisible(true);lyr_halte_pt_5.setVisible(true);
var layersList = [lyr_Positronretina_0,lyr_kecamatan_genteng_ar_1,lyr_intersection_2,lyr_serviceareajalanservice_area_lines_3,lyr_jalan_clean_4,lyr_halte_pt_5];
lyr_kecamatan_genteng_ar_1.set('fieldAliases', {'full_id': 'full_id', 'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', 'LuasAsli': 'LuasAsli', 'LuasTerjan': 'LuasTerjan', });
lyr_intersection_2.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', 'Nama_Halte': 'Nama_Halte', 'Keterangan': 'Keterangan', 'Sumber': 'Sumber', 'ID': 'ID', 'type': 'type', 'start': 'start', 'LuasTerjangkau': 'LuasTerjangkau', 'LuasAsli': 'LuasAsli', 'P_Terjankau': 'P_Terjankau', 'P_GakTerjan': 'P_GakTerjan', });
lyr_serviceareajalanservice_area_lines_3.set('fieldAliases', {'fid': 'fid', 'Nama_Halte': 'Nama_Halte', 'Keterangan': 'Keterangan', 'Sumber': 'Sumber', 'ID': 'ID', 'type': 'type', 'start': 'start', });
lyr_jalan_clean_4.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'bridge': 'bridge', 'tunnel': 'tunnel', 'width': 'width', 'highway': 'highway', 'surface': 'surface', 'railway': 'railway', 'layer': 'layer', 'oneway': 'oneway', 'name': 'name', 'smoothness': 'smoothness', 'ID': 'ID', });
lyr_halte_pt_5.set('fieldAliases', {'Nama_Halte': 'Nama_Halte', 'Keterangan': 'Keterangan', 'Sumber': 'Sumber', 'ID': 'ID', });
lyr_kecamatan_genteng_ar_1.set('fieldImages', {'full_id': 'TextEdit', 'Kecamatan': 'TextEdit', 'Kelurahan': 'TextEdit', 'LuasAsli': 'TextEdit', 'LuasTerjan': 'TextEdit', });
lyr_intersection_2.set('fieldImages', {'fid': '', 'full_id': '', 'Kecamatan': '', 'Kelurahan': '', 'Nama_Halte': '', 'Keterangan': '', 'Sumber': '', 'ID': '', 'type': '', 'start': '', 'LuasTerjangkau': '', 'LuasAsli': '', 'P_Terjankau': '', 'P_GakTerjan': '', });
lyr_serviceareajalanservice_area_lines_3.set('fieldImages', {'fid': '', 'Nama_Halte': '', 'Keterangan': '', 'Sumber': '', 'ID': '', 'type': '', 'start': '', });
lyr_jalan_clean_4.set('fieldImages', {'fid': '', 'osm_id': '', 'bridge': '', 'tunnel': '', 'width': '', 'highway': '', 'surface': '', 'railway': '', 'layer': '', 'oneway': '', 'name': '', 'smoothness': '', 'ID': '', });
lyr_halte_pt_5.set('fieldImages', {'Nama_Halte': '', 'Keterangan': '', 'Sumber': '', 'ID': '', });
lyr_kecamatan_genteng_ar_1.set('fieldLabels', {'full_id': 'hidden field', 'Kecamatan': 'inline label - visible with data', 'Kelurahan': 'inline label - visible with data', 'LuasAsli': 'hidden field', 'LuasTerjan': 'hidden field', });
lyr_intersection_2.set('fieldLabels', {'fid': 'hidden field', 'full_id': 'hidden field', 'Kecamatan': 'inline label - visible with data', 'Kelurahan': 'inline label - visible with data', 'Nama_Halte': 'inline label - visible with data', 'Keterangan': 'inline label - visible with data', 'Sumber': 'hidden field', 'ID': 'hidden field', 'type': 'hidden field', 'start': 'hidden field', 'LuasTerjangkau': 'hidden field', 'LuasAsli': 'hidden field', 'P_Terjankau': 'hidden field', 'P_GakTerjan': 'hidden field', });
lyr_serviceareajalanservice_area_lines_3.set('fieldLabels', {'fid': 'hidden field', 'Nama_Halte': 'inline label - visible with data', 'Keterangan': 'inline label - visible with data', 'Sumber': 'hidden field', 'ID': 'hidden field', 'type': 'hidden field', 'start': 'hidden field', });
lyr_jalan_clean_4.set('fieldLabels', {'fid': 'hidden field', 'osm_id': 'hidden field', 'bridge': 'hidden field', 'tunnel': 'hidden field', 'width': 'hidden field', 'highway': 'hidden field', 'surface': 'hidden field', 'railway': 'hidden field', 'layer': 'hidden field', 'oneway': 'hidden field', 'name': 'hidden field', 'smoothness': 'hidden field', 'ID': 'hidden field', });
lyr_halte_pt_5.set('fieldLabels', {'Nama_Halte': 'inline label - visible with data', 'Keterangan': 'hidden field', 'Sumber': 'hidden field', 'ID': 'hidden field', });
lyr_halte_pt_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});