var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleSatelite_1 = new ol.layer.Tile({
            'title': 'Google Satelite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleTerrain_2 = new ol.layer.Tile({
            'title': 'Google Terrain',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=t&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleMaps_3 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=r&x={x}&y={y}&z={z}'
            })
        });
var format_NotImpacted_4 = new ol.format.GeoJSON();
var features_NotImpacted_4 = format_NotImpacted_4.readFeatures(json_NotImpacted_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NotImpacted_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NotImpacted_4.addFeatures(features_NotImpacted_4);
var lyr_NotImpacted_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NotImpacted_4, 
                style: style_NotImpacted_4,
                popuplayertitle: 'Not Impacted',
                interactive: true,
                title: '<img src="styles/legend/NotImpacted_4.png" /> Not Impacted'
            });
var format_ImpactHigh_5 = new ol.format.GeoJSON();
var features_ImpactHigh_5 = format_ImpactHigh_5.readFeatures(json_ImpactHigh_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ImpactHigh_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ImpactHigh_5.addFeatures(features_ImpactHigh_5);
var lyr_ImpactHigh_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ImpactHigh_5, 
                style: style_ImpactHigh_5,
                popuplayertitle: 'Impact High',
                interactive: true,
                title: '<img src="styles/legend/ImpactHigh_5.png" /> Impact High'
            });
var format_ImpactMid_6 = new ol.format.GeoJSON();
var features_ImpactMid_6 = format_ImpactMid_6.readFeatures(json_ImpactMid_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ImpactMid_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ImpactMid_6.addFeatures(features_ImpactMid_6);
var lyr_ImpactMid_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ImpactMid_6, 
                style: style_ImpactMid_6,
                popuplayertitle: 'Impact Mid',
                interactive: true,
                title: '<img src="styles/legend/ImpactMid_6.png" /> Impact Mid'
            });
var format_ImpactLow_7 = new ol.format.GeoJSON();
var features_ImpactLow_7 = format_ImpactLow_7.readFeatures(json_ImpactLow_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ImpactLow_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ImpactLow_7.addFeatures(features_ImpactLow_7);
var lyr_ImpactLow_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ImpactLow_7, 
                style: style_ImpactLow_7,
                popuplayertitle: 'Impact Low',
                interactive: true,
                title: '<img src="styles/legend/ImpactLow_7.png" /> Impact Low'
            });
var format_ImpactHigh_8 = new ol.format.GeoJSON();
var features_ImpactHigh_8 = format_ImpactHigh_8.readFeatures(json_ImpactHigh_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ImpactHigh_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ImpactHigh_8.addFeatures(features_ImpactHigh_8);
var lyr_ImpactHigh_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ImpactHigh_8, 
                style: style_ImpactHigh_8,
                popuplayertitle: 'Impact High',
                interactive: true,
                title: '<img src="styles/legend/ImpactHigh_8.png" /> Impact High'
            });
var format_ImpactMid_9 = new ol.format.GeoJSON();
var features_ImpactMid_9 = format_ImpactMid_9.readFeatures(json_ImpactMid_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ImpactMid_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ImpactMid_9.addFeatures(features_ImpactMid_9);
var lyr_ImpactMid_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ImpactMid_9, 
                style: style_ImpactMid_9,
                popuplayertitle: 'Impact Mid',
                interactive: true,
                title: '<img src="styles/legend/ImpactMid_9.png" /> Impact Mid'
            });
var format_ImpactLow_10 = new ol.format.GeoJSON();
var features_ImpactLow_10 = format_ImpactLow_10.readFeatures(json_ImpactLow_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ImpactLow_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ImpactLow_10.addFeatures(features_ImpactLow_10);
var lyr_ImpactLow_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ImpactLow_10, 
                style: style_ImpactLow_10,
                popuplayertitle: 'Impact Low',
                interactive: true,
                title: '<img src="styles/legend/ImpactLow_10.png" /> Impact Low'
            });
var format_NotImpacted_11 = new ol.format.GeoJSON();
var features_NotImpacted_11 = format_NotImpacted_11.readFeatures(json_NotImpacted_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NotImpacted_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NotImpacted_11.addFeatures(features_NotImpacted_11);
var lyr_NotImpacted_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NotImpacted_11, 
                style: style_NotImpacted_11,
                popuplayertitle: 'Not Impacted',
                interactive: true,
                title: '<img src="styles/legend/NotImpacted_11.png" /> Not Impacted'
            });
var format_NotImpacted_12 = new ol.format.GeoJSON();
var features_NotImpacted_12 = format_NotImpacted_12.readFeatures(json_NotImpacted_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NotImpacted_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NotImpacted_12.addFeatures(features_NotImpacted_12);
var lyr_NotImpacted_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NotImpacted_12, 
                style: style_NotImpacted_12,
                popuplayertitle: 'Not Impacted',
                interactive: true,
                title: '<img src="styles/legend/NotImpacted_12.png" /> Not Impacted'
            });
var format_NotImpacted_13 = new ol.format.GeoJSON();
var features_NotImpacted_13 = format_NotImpacted_13.readFeatures(json_NotImpacted_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NotImpacted_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NotImpacted_13.addFeatures(features_NotImpacted_13);
var lyr_NotImpacted_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NotImpacted_13, 
                style: style_NotImpacted_13,
                popuplayertitle: 'Not Impacted',
                interactive: true,
                title: '<img src="styles/legend/NotImpacted_13.png" /> Not Impacted'
            });
var format_NotImpacted_14 = new ol.format.GeoJSON();
var features_NotImpacted_14 = format_NotImpacted_14.readFeatures(json_NotImpacted_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NotImpacted_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NotImpacted_14.addFeatures(features_NotImpacted_14);
var lyr_NotImpacted_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NotImpacted_14, 
                style: style_NotImpacted_14,
                popuplayertitle: 'Not Impacted',
                interactive: true,
                title: '<img src="styles/legend/NotImpacted_14.png" /> Not Impacted'
            });
var format_ImpactHigh_15 = new ol.format.GeoJSON();
var features_ImpactHigh_15 = format_ImpactHigh_15.readFeatures(json_ImpactHigh_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ImpactHigh_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ImpactHigh_15.addFeatures(features_ImpactHigh_15);
var lyr_ImpactHigh_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ImpactHigh_15, 
                style: style_ImpactHigh_15,
                popuplayertitle: 'Impact High',
                interactive: true,
                title: '<img src="styles/legend/ImpactHigh_15.png" /> Impact High'
            });
var format_ImpactMid_16 = new ol.format.GeoJSON();
var features_ImpactMid_16 = format_ImpactMid_16.readFeatures(json_ImpactMid_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ImpactMid_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ImpactMid_16.addFeatures(features_ImpactMid_16);
var lyr_ImpactMid_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ImpactMid_16, 
                style: style_ImpactMid_16,
                popuplayertitle: 'Impact Mid',
                interactive: true,
                title: '<img src="styles/legend/ImpactMid_16.png" /> Impact Mid'
            });
var format_ImpactLow_17 = new ol.format.GeoJSON();
var features_ImpactLow_17 = format_ImpactLow_17.readFeatures(json_ImpactLow_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ImpactLow_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ImpactLow_17.addFeatures(features_ImpactLow_17);
var lyr_ImpactLow_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ImpactLow_17, 
                style: style_ImpactLow_17,
                popuplayertitle: 'Impact Low',
                interactive: true,
                title: '<img src="styles/legend/ImpactLow_17.png" /> Impact Low'
            });
var group_Aceh = new ol.layer.Group({
                                layers: [lyr_ImpactHigh_15,lyr_ImpactMid_16,lyr_ImpactLow_17,],
                                fold: 'close',
                                title: 'Aceh'});
var group_Bengkulu = new ol.layer.Group({
                                layers: [lyr_NotImpacted_14,],
                                fold: 'close',
                                title: 'Bengkulu'});
var group_Jambi = new ol.layer.Group({
                                layers: [lyr_NotImpacted_13,],
                                fold: 'close',
                                title: 'Jambi'});
var group_Lampung = new ol.layer.Group({
                                layers: [lyr_NotImpacted_12,],
                                fold: 'close',
                                title: 'Lampung'});
var group_Riau = new ol.layer.Group({
                                layers: [lyr_NotImpacted_11,],
                                fold: 'close',
                                title: 'Riau'});
var group_Sumut = new ol.layer.Group({
                                layers: [lyr_ImpactHigh_8,lyr_ImpactMid_9,lyr_ImpactLow_10,],
                                fold: 'close',
                                title: 'Sumut'});
var group_Sumbar = new ol.layer.Group({
                                layers: [lyr_ImpactHigh_5,lyr_ImpactMid_6,lyr_ImpactLow_7,],
                                fold: 'close',
                                title: 'Sumbar'});
var group_Sumsel = new ol.layer.Group({
                                layers: [lyr_NotImpacted_4,],
                                fold: 'close',
                                title: 'Sumsel'});
var group_ViewStyle = new ol.layer.Group({
                                layers: [lyr_OpenStreetMap_0,lyr_GoogleSatelite_1,lyr_GoogleTerrain_2,lyr_GoogleMaps_3,],
                                fold: 'close',
                                title: 'View Style'});

lyr_OpenStreetMap_0.setVisible(true);lyr_GoogleSatelite_1.setVisible(true);lyr_GoogleTerrain_2.setVisible(true);lyr_GoogleMaps_3.setVisible(true);lyr_NotImpacted_4.setVisible(true);lyr_ImpactHigh_5.setVisible(true);lyr_ImpactMid_6.setVisible(true);lyr_ImpactLow_7.setVisible(true);lyr_ImpactHigh_8.setVisible(true);lyr_ImpactMid_9.setVisible(true);lyr_ImpactLow_10.setVisible(true);lyr_NotImpacted_11.setVisible(true);lyr_NotImpacted_12.setVisible(true);lyr_NotImpacted_13.setVisible(true);lyr_NotImpacted_14.setVisible(true);lyr_ImpactHigh_15.setVisible(true);lyr_ImpactMid_16.setVisible(true);lyr_ImpactLow_17.setVisible(true);
var layersList = [group_ViewStyle,group_Sumsel,group_Sumbar,group_Sumut,group_Riau,group_Lampung,group_Jambi,group_Bengkulu,group_Aceh];
lyr_NotImpacted_4.set('fieldAliases', {'City': 'City', 'Province': 'Province', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_ImpactHigh_5.set('fieldAliases', {'City': 'City', 'Province': 'Province', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_ImpactMid_6.set('fieldAliases', {'City': 'City', 'Province': 'Province', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_ImpactLow_7.set('fieldAliases', {'City': 'City', 'Province': 'Province', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_ImpactHigh_8.set('fieldAliases', {'City': 'City', 'Province': 'Province', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_ImpactMid_9.set('fieldAliases', {'City': 'City', 'Province': 'Province', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_ImpactLow_10.set('fieldAliases', {'City': 'City', 'Province': 'Province', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_NotImpacted_11.set('fieldAliases', {'City': 'City', 'Province': 'Province', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_NotImpacted_12.set('fieldAliases', {'City': 'City', 'Province': 'Province', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_NotImpacted_13.set('fieldAliases', {'City': 'City', 'Province': 'Province', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_NotImpacted_14.set('fieldAliases', {'City': 'City', 'Province': 'Province', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_ImpactHigh_15.set('fieldAliases', {'City': 'City', 'Province': 'Province', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_ImpactMid_16.set('fieldAliases', {'City': 'City', 'Provinsi': 'Provinsi', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_ImpactLow_17.set('fieldAliases', {'City': 'City', 'Province': 'Province', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_NotImpacted_4.set('fieldImages', {'City': '', 'Province': '', 'SHAPE_Leng': '', 'SHAPE_Area': '', });
lyr_ImpactHigh_5.set('fieldImages', {'City': '', 'Province': '', 'SHAPE_Leng': '', 'SHAPE_Area': '', });
lyr_ImpactMid_6.set('fieldImages', {'City': '', 'Province': '', 'SHAPE_Leng': '', 'SHAPE_Area': '', });
lyr_ImpactLow_7.set('fieldImages', {'City': 'TextEdit', 'Province': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_ImpactHigh_8.set('fieldImages', {'City': 'TextEdit', 'Province': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_ImpactMid_9.set('fieldImages', {'City': 'TextEdit', 'Province': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_ImpactLow_10.set('fieldImages', {'City': 'TextEdit', 'Province': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_NotImpacted_11.set('fieldImages', {'City': '', 'Province': '', 'SHAPE_Leng': '', 'SHAPE_Area': '', });
lyr_NotImpacted_12.set('fieldImages', {'City': '', 'Province': '', 'SHAPE_Leng': '', 'SHAPE_Area': '', });
lyr_NotImpacted_13.set('fieldImages', {'City': '', 'Province': '', 'SHAPE_Leng': '', 'SHAPE_Area': '', });
lyr_NotImpacted_14.set('fieldImages', {'City': '', 'Province': '', 'SHAPE_Leng': '', 'SHAPE_Area': '', });
lyr_ImpactHigh_15.set('fieldImages', {'City': 'TextEdit', 'Province': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_ImpactMid_16.set('fieldImages', {'City': 'TextEdit', 'Provinsi': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_ImpactLow_17.set('fieldImages', {'City': 'TextEdit', 'Province': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_NotImpacted_4.set('fieldLabels', {'City': 'no label', 'Province': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_ImpactHigh_5.set('fieldLabels', {'City': 'no label', 'Province': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_ImpactMid_6.set('fieldLabels', {'City': 'no label', 'Province': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_ImpactLow_7.set('fieldLabels', {'City': 'no label', 'Province': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_ImpactHigh_8.set('fieldLabels', {'City': 'no label', 'Province': 'inline label - always visible', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_ImpactMid_9.set('fieldLabels', {'City': 'no label', 'Province': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_ImpactLow_10.set('fieldLabels', {'City': 'no label', 'Province': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_NotImpacted_11.set('fieldLabels', {'City': 'no label', 'Province': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_NotImpacted_12.set('fieldLabels', {'City': 'no label', 'Province': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_NotImpacted_13.set('fieldLabels', {'City': 'no label', 'Province': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_NotImpacted_14.set('fieldLabels', {'City': 'no label', 'Province': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_ImpactHigh_15.set('fieldLabels', {'City': 'no label', 'Province': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_ImpactMid_16.set('fieldLabels', {'City': 'no label', 'Provinsi': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_ImpactLow_17.set('fieldLabels', {'City': 'no label', 'Province': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_ImpactLow_17.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});