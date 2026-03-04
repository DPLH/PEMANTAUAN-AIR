var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleSatellite_1 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_PTSDA_2 = new ol.format.GeoJSON();
var features_PTSDA_2 = format_PTSDA_2.readFeatures(json_PTSDA_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PTSDA_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PTSDA_2.addFeatures(features_PTSDA_2);
var lyr_PTSDA_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PTSDA_2, 
                style: style_PTSDA_2,
                popuplayertitle: 'PT. SDA',
                interactive: true,
                title: '<img src="styles/legend/PTSDA_2.png" /> PT. SDA'
            });
var format_PTWBN_3 = new ol.format.GeoJSON();
var features_PTWBN_3 = format_PTWBN_3.readFeatures(json_PTWBN_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PTWBN_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PTWBN_3.addFeatures(features_PTWBN_3);
var lyr_PTWBN_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PTWBN_3, 
                style: style_PTWBN_3,
                popuplayertitle: 'PT WBN',
                interactive: true,
                title: '<img src="styles/legend/PTWBN_3.png" /> PT WBN'
            });
var format_PTANTAM_4 = new ol.format.GeoJSON();
var features_PTANTAM_4 = format_PTANTAM_4.readFeatures(json_PTANTAM_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PTANTAM_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PTANTAM_4.addFeatures(features_PTANTAM_4);
var lyr_PTANTAM_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PTANTAM_4, 
                style: style_PTANTAM_4,
                popuplayertitle: 'PT. ANTAM',
                interactive: true,
                title: '<img src="styles/legend/PTANTAM_4.png" /> PT. ANTAM'
            });
var format_PTFeni_5 = new ol.format.GeoJSON();
var features_PTFeni_5 = format_PTFeni_5.readFeatures(json_PTFeni_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PTFeni_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PTFeni_5.addFeatures(features_PTFeni_5);
var lyr_PTFeni_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PTFeni_5, 
                style: style_PTFeni_5,
                popuplayertitle: 'PT. Feni',
                interactive: true,
                title: '<img src="styles/legend/PTFeni_5.png" /> PT. Feni'
            });
var format_PTMJL_6 = new ol.format.GeoJSON();
var features_PTMJL_6 = format_PTMJL_6.readFeatures(json_PTMJL_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PTMJL_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PTMJL_6.addFeatures(features_PTMJL_6);
var lyr_PTMJL_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PTMJL_6, 
                style: style_PTMJL_6,
                popuplayertitle: 'PT. MJL',
                interactive: true,
                title: '<img src="styles/legend/PTMJL_6.png" /> PT. MJL'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_GoogleSatellite_1.setVisible(true);lyr_PTSDA_2.setVisible(true);lyr_PTWBN_3.setVisible(true);lyr_PTANTAM_4.setVisible(true);lyr_PTFeni_5.setVisible(true);lyr_PTMJL_6.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_GoogleSatellite_1,lyr_PTSDA_2,lyr_PTWBN_3,lyr_PTANTAM_4,lyr_PTFeni_5,lyr_PTMJL_6];
lyr_PTSDA_2.set('fieldAliases', {'Id': 'Id', 'Kode_Titik': 'Kode_Titik', 'IZIN_PERTE': 'IZIN_PERTE', });
lyr_PTWBN_3.set('fieldAliases', {'Id': 'Id', 'Kode_Titik': 'Kode_Titik', 'Nama_Sunga': 'Nama_Sunga', 'IZIN_PERTE': 'IZIN_PERTE', });
lyr_PTANTAM_4.set('fieldAliases', {'Id': 'Id', 'Kode_Titik': 'Kode_Titik', 'IZIN_PERTE': 'IZIN_PERTE', });
lyr_PTFeni_5.set('fieldAliases', {'Id': 'Id', 'Kode_Titik': 'Kode_Titik', 'IZIN_PERTE': 'IZIN_PERTE', });
lyr_PTMJL_6.set('fieldAliases', {'Id': 'Id', 'Kode_Titik': 'Kode_Titik', 'IZIN_PERTE': 'IZIN_PERTE', });
lyr_PTSDA_2.set('fieldImages', {'Id': '', 'Kode_Titik': '', 'IZIN_PERTE': '', });
lyr_PTWBN_3.set('fieldImages', {'Id': '', 'Kode_Titik': '', 'Nama_Sunga': '', 'IZIN_PERTE': '', });
lyr_PTANTAM_4.set('fieldImages', {'Id': '', 'Kode_Titik': '', 'IZIN_PERTE': '', });
lyr_PTFeni_5.set('fieldImages', {'Id': '', 'Kode_Titik': '', 'IZIN_PERTE': '', });
lyr_PTMJL_6.set('fieldImages', {'Id': '', 'Kode_Titik': '', 'IZIN_PERTE': '', });
lyr_PTSDA_2.set('fieldLabels', {'Id': 'inline label - always visible', 'Kode_Titik': 'inline label - always visible', 'IZIN_PERTE': 'inline label - always visible', });
lyr_PTWBN_3.set('fieldLabels', {'Id': 'inline label - always visible', 'Kode_Titik': 'inline label - always visible', 'Nama_Sunga': 'inline label - always visible', 'IZIN_PERTE': 'inline label - always visible', });
lyr_PTANTAM_4.set('fieldLabels', {'Id': 'inline label - always visible', 'Kode_Titik': 'inline label - always visible', 'IZIN_PERTE': 'inline label - always visible', });
lyr_PTFeni_5.set('fieldLabels', {'Id': 'inline label - always visible', 'Kode_Titik': 'inline label - always visible', 'IZIN_PERTE': 'inline label - always visible', });
lyr_PTMJL_6.set('fieldLabels', {'Id': 'inline label - always visible', 'Kode_Titik': 'inline label - always visible', 'IZIN_PERTE': 'inline label - always visible', });
lyr_PTMJL_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});