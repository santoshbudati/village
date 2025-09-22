ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([80.432594, 16.489302, 80.440356, 16.493911]);
var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_village_1 = new ol.format.GeoJSON();
var features_village_1 = format_village_1.readFeatures(json_village_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_village_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_village_1.addFeatures(features_village_1);
var lyr_village_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_village_1, 
                style: style_village_1,
                popuplayertitle: 'village',
                interactive: true,
                title: '<img src="styles/legend/village_1.png" /> village'
            });

lyr_OSMStandard_0.setVisible(true);lyr_village_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_village_1];
lyr_village_1.set('fieldAliases', {'id': 'id', 'name': 'name', 'area': 'area', });
lyr_village_1.set('fieldImages', {'id': '', 'name': '', 'area': '', });
lyr_village_1.set('fieldLabels', {'id': 'no label', 'name': 'no label', 'area': 'no label', });
lyr_village_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});