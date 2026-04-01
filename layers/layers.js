var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_Sumberagung_1 = new ol.format.GeoJSON();
var features_Sumberagung_1 = format_Sumberagung_1.readFeatures(json_Sumberagung_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sumberagung_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sumberagung_1.addFeatures(features_Sumberagung_1);
var lyr_Sumberagung_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sumberagung_1, 
                style: style_Sumberagung_1,
                popuplayertitle: 'Sumberagung',
                interactive: true,
                title: '<img src="styles/legend/Sumberagung_1.png" /> Sumberagung'
            });

lyr_GoogleHybrid_0.setVisible(true);lyr_Sumberagung_1.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_Sumberagung_1];
lyr_Sumberagung_1.set('fieldAliases', {'Id': 'Id', 'HAK': 'HAK', 'NIB': 'NIB', 'NO_HAK': 'NO_HAK', 'Pemilik': 'Pemilik', 'Luas': 'Luas', 'Status': 'Status', 'WADMPR': 'WADMPR', 'WADMKK': 'WADMKK', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'THNDATA': 'THNDATA', 'SBTNH': 'SBTNH', 'USUL': 'USUL', 'PTSKK': 'PTSKK', 'PTNTNH': 'PTNTNH', 'PLRG': 'PLRG', 'BID': 'BID', 'SER': 'SER', 'THNTER': 'THNTER', 'ITORA': 'ITORA', 'LERENG': 'LERENG', });
lyr_Sumberagung_1.set('fieldImages', {'Id': 'Range', 'HAK': 'TextEdit', 'NIB': 'TextEdit', 'NO_HAK': 'TextEdit', 'Pemilik': 'TextEdit', 'Luas': 'TextEdit', 'Status': 'TextEdit', 'WADMPR': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'THNDATA': 'TextEdit', 'SBTNH': 'TextEdit', 'USUL': 'TextEdit', 'PTSKK': 'TextEdit', 'PTNTNH': 'TextEdit', 'PLRG': 'TextEdit', 'BID': 'TextEdit', 'SER': 'TextEdit', 'THNTER': 'TextEdit', 'ITORA': 'TextEdit', 'LERENG': 'TextEdit', });
lyr_Sumberagung_1.set('fieldLabels', {'Id': 'hidden field', 'HAK': 'inline label - visible with data', 'NIB': 'inline label - visible with data', 'NO_HAK': 'inline label - visible with data', 'Pemilik': 'inline label - visible with data', 'Luas': 'inline label - visible with data', 'Status': 'inline label - visible with data', 'WADMPR': 'inline label - visible with data', 'WADMKK': 'inline label - visible with data', 'WADMKC': 'inline label - visible with data', 'WADMKD': 'inline label - visible with data', 'THNDATA': 'inline label - visible with data', 'SBTNH': 'inline label - visible with data', 'USUL': 'inline label - visible with data', 'PTSKK': 'inline label - visible with data', 'PTNTNH': 'inline label - visible with data', 'PLRG': 'inline label - visible with data', 'BID': 'hidden field', 'SER': 'hidden field', 'THNTER': 'hidden field', 'ITORA': 'hidden field', 'LERENG': 'inline label - visible with data', });
lyr_Sumberagung_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});