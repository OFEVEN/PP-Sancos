var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleSatellite_1 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_SC_caracha_2 = new ol.format.GeoJSON();
var features_SC_caracha_2 = format_SC_caracha_2.readFeatures(json_SC_caracha_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SC_caracha_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SC_caracha_2.addFeatures(features_SC_caracha_2);
var lyr_SC_caracha_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SC_caracha_2, 
                style: style_SC_caracha_2,
                popuplayertitle: 'SC_caracha',
                interactive: true,
                title: '<img src="styles/legend/SC_caracha_2.png" /> SC_caracha'
            });
var lyr_p01_10_3 = new ol.layer.Image({
        opacity: 1,
        
    title: 'p01_10<br />\
    <img src="styles/legend/p01_10_3_0.png" /> 119.5587<br />\
    <img src="styles/legend/p01_10_3_1.png" /> 143.5345<br />\
    <img src="styles/legend/p01_10_3_2.png" /> 152.0661<br />\
    <img src="styles/legend/p01_10_3_3.png" /> 159.8652<br />\
    <img src="styles/legend/p01_10_3_4.png" /> 174.9874<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/p01_10_3.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8325201.848602, -1593472.529747, -8271604.545496, -1548914.756644]
        })
    });
var lyr_p02_10_4 = new ol.layer.Image({
        opacity: 1,
        
    title: 'p02_10<br />\
    <img src="styles/legend/p02_10_4_0.png" /> 129.2998<br />\
    <img src="styles/legend/p02_10_4_1.png" /> 142.3044<br />\
    <img src="styles/legend/p02_10_4_2.png" /> 155.3090<br />\
    <img src="styles/legend/p02_10_4_3.png" /> 168.3135<br />\
    <img src="styles/legend/p02_10_4_4.png" /> 181.3181<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/p02_10_4.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8325201.848602, -1593472.529747, -8271604.545496, -1548914.756644]
        })
    });
var lyr_p03_10_5 = new ol.layer.Image({
        opacity: 1,
        
    title: 'p03_10<br />\
    <img src="styles/legend/p03_10_5_0.png" /> 124.8591<br />\
    <img src="styles/legend/p03_10_5_1.png" /> 137.7023<br />\
    <img src="styles/legend/p03_10_5_2.png" /> 150.5456<br />\
    <img src="styles/legend/p03_10_5_3.png" /> 163.3888<br />\
    <img src="styles/legend/p03_10_5_4.png" /> 176.2321<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/p03_10_5.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8325201.848602, -1593472.529747, -8271604.545496, -1548914.756644]
        })
    });
var lyr_p04_10_6 = new ol.layer.Image({
        opacity: 1,
        
    title: 'p04_10<br />\
    <img src="styles/legend/p04_10_6_0.png" /> 40.1766<br />\
    <img src="styles/legend/p04_10_6_1.png" /> 46.6416<br />\
    <img src="styles/legend/p04_10_6_2.png" /> 53.1065<br />\
    <img src="styles/legend/p04_10_6_3.png" /> 59.5715<br />\
    <img src="styles/legend/p04_10_6_4.png" /> 66.0364<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/p04_10_6.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8325201.848602, -1593472.529747, -8271604.545496, -1548914.756644]
        })
    });
var lyr_p05_10_7 = new ol.layer.Image({
        opacity: 1,
        
    title: 'p05_10<br />\
    <img src="styles/legend/p05_10_7_0.png" /> 14.9653<br />\
    <img src="styles/legend/p05_10_7_1.png" /> 17.7365<br />\
    <img src="styles/legend/p05_10_7_2.png" /> 20.5078<br />\
    <img src="styles/legend/p05_10_7_3.png" /> 23.2790<br />\
    <img src="styles/legend/p05_10_7_4.png" /> 26.0502<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/p05_10_7.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8325201.848602, -1593472.529747, -8271604.545496, -1548914.756644]
        })
    });
var lyr_p06_10_8 = new ol.layer.Image({
        opacity: 1,
        
    title: 'p06_10<br />\
    <img src="styles/legend/p06_10_8_0.png" /> 6.1426<br />\
    <img src="styles/legend/p06_10_8_1.png" /> 7.7237<br />\
    <img src="styles/legend/p06_10_8_2.png" /> 9.3049<br />\
    <img src="styles/legend/p06_10_8_3.png" /> 10.8861<br />\
    <img src="styles/legend/p06_10_8_4.png" /> 12.4673<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/p06_10_8.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8325201.848602, -1593472.529747, -8271604.545496, -1548914.756644]
        })
    });
var lyr_p07_10_9 = new ol.layer.Image({
        opacity: 1,
        
    title: 'p07_10<br />\
    <img src="styles/legend/p07_10_9_0.png" /> 8.1901<br />\
    <img src="styles/legend/p07_10_9_1.png" /> 9.6920<br />\
    <img src="styles/legend/p07_10_9_2.png" /> 11.1940<br />\
    <img src="styles/legend/p07_10_9_3.png" /> 12.6959<br />\
    <img src="styles/legend/p07_10_9_4.png" /> 14.1979<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/p07_10_9.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8325201.848602, -1593472.529747, -8271604.545496, -1548914.756644]
        })
    });
var lyr_p08_10_10 = new ol.layer.Image({
        opacity: 1,
        
    title: 'p08_10<br />\
    <img src="styles/legend/p08_10_10_0.png" /> 14.8227<br />\
    <img src="styles/legend/p08_10_10_1.png" /> 16.9018<br />\
    <img src="styles/legend/p08_10_10_2.png" /> 18.9809<br />\
    <img src="styles/legend/p08_10_10_3.png" /> 21.0600<br />\
    <img src="styles/legend/p08_10_10_4.png" /> 23.1391<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/p08_10_10.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8325201.848602, -1593472.529747, -8271604.545496, -1548914.756644]
        })
    });
var lyr_p09_10_11 = new ol.layer.Image({
        opacity: 1,
        
    title: 'p09_10<br />\
    <img src="styles/legend/p09_10_11_0.png" /> 29.9012<br />\
    <img src="styles/legend/p09_10_11_1.png" /> 34.1175<br />\
    <img src="styles/legend/p09_10_11_2.png" /> 38.3338<br />\
    <img src="styles/legend/p09_10_11_3.png" /> 42.5501<br />\
    <img src="styles/legend/p09_10_11_4.png" /> 46.7664<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/p09_10_11.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8325201.848602, -1593472.529747, -8271604.545496, -1548914.756644]
        })
    });
var lyr_p10_10_12 = new ol.layer.Image({
        opacity: 1,
        
    title: 'p10_10<br />\
    <img src="styles/legend/p10_10_12_0.png" /> 47.3136<br />\
    <img src="styles/legend/p10_10_12_1.png" /> 54.0776<br />\
    <img src="styles/legend/p10_10_12_2.png" /> 60.8417<br />\
    <img src="styles/legend/p10_10_12_3.png" /> 67.6057<br />\
    <img src="styles/legend/p10_10_12_4.png" /> 74.3697<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/p10_10_12.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8325201.848602, -1593472.529747, -8271604.545496, -1548914.756644]
        })
    });
var lyr_p11_10_13 = new ol.layer.Image({
        opacity: 1,
        
    title: 'p11_10<br />\
    <img src="styles/legend/p11_10_13_0.png" /> 46.9224<br />\
    <img src="styles/legend/p11_10_13_1.png" /> 53.7527<br />\
    <img src="styles/legend/p11_10_13_2.png" /> 60.5831<br />\
    <img src="styles/legend/p11_10_13_3.png" /> 67.4135<br />\
    <img src="styles/legend/p11_10_13_4.png" /> 74.2439<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/p11_10_13.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8325201.848602, -1593472.529747, -8271604.545496, -1548914.756644]
        })
    });
var lyr_p12_10_14 = new ol.layer.Image({
        opacity: 1,
        
    title: 'p12_10<br />\
    <img src="styles/legend/p12_10_14_0.png" /> 82.7216<br />\
    <img src="styles/legend/p12_10_14_1.png" /> 93.6600<br />\
    <img src="styles/legend/p12_10_14_2.png" /> 104.5984<br />\
    <img src="styles/legend/p12_10_14_3.png" /> 115.5367<br />\
    <img src="styles/legend/p12_10_14_4.png" /> 126.4751<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/p12_10_14.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8325201.848602, -1593472.529747, -8271604.545496, -1548914.756644]
        })
    });
var lyr_p13_10_15 = new ol.layer.Image({
        opacity: 1,
        
    title: 'p13_10<br />\
    <img src="styles/legend/p13_10_15_0.png" /> 683.3401<br />\
    <img src="styles/legend/p13_10_15_1.png" /> 759.3996<br />\
    <img src="styles/legend/p13_10_15_2.png" /> 835.4591<br />\
    <img src="styles/legend/p13_10_15_3.png" /> 911.5186<br />\
    <img src="styles/legend/p13_10_15_4.png" /> 987.5781<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/p13_10_15.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8325201.848602, -1593472.529747, -8271604.545496, -1548914.756644]
        })
    });

lyr_OSMStandard_0.setVisible(true);lyr_GoogleSatellite_1.setVisible(true);lyr_SC_caracha_2.setVisible(true);lyr_p01_10_3.setVisible(true);lyr_p02_10_4.setVisible(true);lyr_p03_10_5.setVisible(true);lyr_p04_10_6.setVisible(true);lyr_p05_10_7.setVisible(true);lyr_p06_10_8.setVisible(true);lyr_p07_10_9.setVisible(true);lyr_p08_10_10.setVisible(true);lyr_p09_10_11.setVisible(true);lyr_p10_10_12.setVisible(true);lyr_p11_10_13.setVisible(true);lyr_p12_10_14.setVisible(true);lyr_p13_10_15.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_GoogleSatellite_1,lyr_SC_caracha_2,lyr_p01_10_3,lyr_p02_10_4,lyr_p03_10_5,lyr_p04_10_6,lyr_p05_10_7,lyr_p06_10_8,lyr_p07_10_9,lyr_p08_10_10,lyr_p09_10_11,lyr_p10_10_12,lyr_p11_10_13,lyr_p12_10_14,lyr_p13_10_15];
lyr_SC_caracha_2.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'COMID': 'COMID', 'Tot_Drain_': 'Tot_Drain_', 'RegionHy': 'RegionHy', 'FID_Export': 'FID_Export', 'FID_Expo_1': 'FID_Expo_1', 'FID_Expo_2': 'FID_Expo_2', 'OBJECTID': 'OBJECTID', 'COMID_1': 'COMID_1', 'Tot_Drain1': 'Tot_Drain1', 'RegionHy_1': 'RegionHy_1', 'Shape_Leng': 'Shape_Leng', 'FID__micro': 'FID__micro', 'cat': 'cat', 'value': 'value', 'label': 'label', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Area': 'Shape_Area', 'Nombre_Mc': 'Nombre_Mc', });
lyr_SC_caracha_2.set('fieldImages', {'OBJECTID_1': 'TextEdit', 'COMID': 'TextEdit', 'Tot_Drain_': 'TextEdit', 'RegionHy': 'TextEdit', 'FID_Export': 'TextEdit', 'FID_Expo_1': 'TextEdit', 'FID_Expo_2': 'TextEdit', 'OBJECTID': 'TextEdit', 'COMID_1': 'TextEdit', 'Tot_Drain1': 'TextEdit', 'RegionHy_1': 'TextEdit', 'Shape_Leng': 'TextEdit', 'FID__micro': 'TextEdit', 'cat': 'TextEdit', 'value': 'TextEdit', 'label': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Area': 'TextEdit', 'Nombre_Mc': 'TextEdit', });
lyr_SC_caracha_2.set('fieldLabels', {'OBJECTID_1': 'inline label - always visible', 'COMID': 'inline label - always visible', 'Tot_Drain_': 'inline label - always visible', 'RegionHy': 'inline label - always visible', 'FID_Export': 'inline label - always visible', 'FID_Expo_1': 'inline label - always visible', 'FID_Expo_2': 'inline label - always visible', 'OBJECTID': 'inline label - always visible', 'COMID_1': 'inline label - always visible', 'Tot_Drain1': 'inline label - always visible', 'RegionHy_1': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', 'FID__micro': 'inline label - always visible', 'cat': 'inline label - always visible', 'value': 'inline label - always visible', 'label': 'inline label - always visible', 'Shape_Le_1': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', 'Nombre_Mc': 'inline label - always visible', });
lyr_SC_caracha_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});