var wms_layers = [];

        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type': 'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
    attributions: '<a href=""></a>',
                url: 'http://a.tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });var format_Study_Area_P_1 = new ol.format.GeoJSON();
var features_Study_Area_P_1 = format_Study_Area_P_1.readFeatures(json_Study_Area_P_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Study_Area_P_1 = new ol.source.Vector({
    attributions: '<a href=""></a>',
});
jsonSource_Study_Area_P_1.addFeatures(features_Study_Area_P_1);var lyr_Study_Area_P_1 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Study_Area_P_1, 
                style: style_Study_Area_P_1,
                title: '<img src="styles/legend/Study_Area_P_1.png" /> Study_Area_P'
            });var format_properties_rental_2 = new ol.format.GeoJSON();
var features_properties_rental_2 = format_properties_rental_2.readFeatures(json_properties_rental_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_properties_rental_2 = new ol.source.Vector({
    attributions: '<a href=""></a>',
});
jsonSource_properties_rental_2.addFeatures(features_properties_rental_2);var lyr_properties_rental_2 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_properties_rental_2, 
                style: style_properties_rental_2,
                title: '<img src="styles/legend/properties_rental_2.png" /> properties_rental'
            });var format_properties_sale_3 = new ol.format.GeoJSON();
var features_properties_sale_3 = format_properties_sale_3.readFeatures(json_properties_sale_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_properties_sale_3 = new ol.source.Vector({
    attributions: '<a href=""></a>',
});
jsonSource_properties_sale_3.addFeatures(features_properties_sale_3);var lyr_properties_sale_3 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_properties_sale_3, 
                style: style_properties_sale_3,
                title: '<img src="styles/legend/properties_sale_3.png" /> properties_sale'
            });var format_Juliana_park_4 = new ol.format.GeoJSON();
var features_Juliana_park_4 = format_Juliana_park_4.readFeatures(json_Juliana_park_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Juliana_park_4 = new ol.source.Vector({
    attributions: '<a href=""></a>',
});
jsonSource_Juliana_park_4.addFeatures(features_Juliana_park_4);var lyr_Juliana_park_4 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Juliana_park_4, 
                style: style_Juliana_park_4,
                title: '<img src="styles/legend/Juliana_park_4.png" /> Juliana_park'
            });var format_Buildings_5 = new ol.format.GeoJSON();
var features_Buildings_5 = format_Buildings_5.readFeatures(json_Buildings_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Buildings_5 = new ol.source.Vector({
    attributions: '<a href=""></a>',
});
jsonSource_Buildings_5.addFeatures(features_Buildings_5);var lyr_Buildings_5 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Buildings_5, 
                style: style_Buildings_5,
                title: '<img src="styles/legend/Buildings_5.png" /> Buildings'
            });var format_Swimming_Pools_6 = new ol.format.GeoJSON();
var features_Swimming_Pools_6 = format_Swimming_Pools_6.readFeatures(json_Swimming_Pools_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Swimming_Pools_6 = new ol.source.Vector({
    attributions: '<a href=""></a>',
});
jsonSource_Swimming_Pools_6.addFeatures(features_Swimming_Pools_6);var lyr_Swimming_Pools_6 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Swimming_Pools_6, 
                style: style_Swimming_Pools_6,
                title: '<img src="styles/legend/Swimming_Pools_6.png" /> Swimming_Pools'
            });var format_Trees_7 = new ol.format.GeoJSON();
var features_Trees_7 = format_Trees_7.readFeatures(json_Trees_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Trees_7 = new ol.source.Vector({
    attributions: '<a href=""></a>',
});
jsonSource_Trees_7.addFeatures(features_Trees_7);var lyr_Trees_7 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Trees_7, 
                style: style_Trees_7,
                title: '<img src="styles/legend/Trees_7.png" /> Trees'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_Study_Area_P_1.setVisible(true);lyr_properties_rental_2.setVisible(true);lyr_properties_sale_3.setVisible(true);lyr_Juliana_park_4.setVisible(true);lyr_Buildings_5.setVisible(true);lyr_Swimming_Pools_6.setVisible(true);lyr_Trees_7.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Study_Area_P_1,lyr_properties_rental_2,lyr_properties_sale_3,lyr_Juliana_park_4,lyr_Buildings_5,lyr_Swimming_Pools_6,lyr_Trees_7];
lyr_Study_Area_P_1.set('fieldAliases', {'id': 'id', 'name': 'name', 'shape_leng': 'shape_leng', 'shape_le_1': 'shape_le_1', 'shape_area': 'shape_area', });
lyr_properties_rental_2.set('fieldAliases', {'id': 'id', 'pnl_cadast': 'pnl_cadast', 'pnl_cada_1': 'pnl_cada_1', 'pnl_cada_2': 'pnl_cada_2', 'pnl_cada_3': 'pnl_cada_3', 'pnl_cada_4': 'pnl_cada_4', 'pnl_cada_5': 'pnl_cada_5', 'pnl_cada_6': 'pnl_cada_6', 'pnl_cada_7': 'pnl_cada_7', 'pnl_cada_8': 'pnl_cada_8', 'pnl_cada_9': 'pnl_cada_9', 'pnl_cad_10': 'pnl_cad_10', 'pnl_cad_11': 'pnl_cad_11', 'pnl_cad_12': 'pnl_cad_12', 'pnl_cad_13': 'pnl_cad_13', 'pnl_cad_14': 'pnl_cad_14', 'pnl_cad_15': 'pnl_cad_15', 'pnl_cad_16': 'pnl_cad_16', 'pnl_cad_17': 'pnl_cad_17', 'pnl_cad_18': 'pnl_cad_18', 'pnl_cad_19': 'pnl_cad_19', 'pnl_cad_20': 'pnl_cad_20', 'pnl_cad_21': 'pnl_cad_21', 'shape_leng': 'shape_leng', 'propertynu': 'propertynu', 'streetnumb': 'streetnumb', 'streetname': 'streetname', 'bedrooms': 'bedrooms', 'bathrooms': 'bathrooms', 'dining_roo': 'dining_roo', 'lounges': 'lounges', 'garages': 'garages', 'open_plan': 'open_plan', 'ownerid': 'ownerid', 'ownerfirst': 'ownerfirst', 'ownersurna': 'ownersurna', 'rentable': 'rentable', 'leasenumbe': 'leasenumbe', 'tenantid': 'tenantid', 'tenant_fir': 'tenant_fir', 'tenant_sur': 'tenant_sur', 'leasestart': 'leasestart', 'leaseend': 'leaseend', 'objectid_1': 'objectid_1', 'tenantid_1': 'tenantid_1', 'tenant_f_1': 'tenant_f_1', 'tenant_s_1': 'tenant_s_1', 'objectid_2': 'objectid_2', 'propnum': 'propnum', 'valyear': 'valyear', 'valuations': 'valuations', 'objectid_3': 'objectid_3', 'shape_le_1': 'shape_le_1', 'shape_area': 'shape_area', });
lyr_properties_sale_3.set('fieldAliases', {'id': 'id', 'pnl_cadast': 'pnl_cadast', 'pnl_cada_1': 'pnl_cada_1', 'pnl_cada_2': 'pnl_cada_2', 'pnl_cada_3': 'pnl_cada_3', 'pnl_cada_4': 'pnl_cada_4', 'pnl_cada_5': 'pnl_cada_5', 'pnl_cada_6': 'pnl_cada_6', 'pnl_cada_7': 'pnl_cada_7', 'pnl_cada_8': 'pnl_cada_8', 'pnl_cada_9': 'pnl_cada_9', 'pnl_cad_10': 'pnl_cad_10', 'pnl_cad_11': 'pnl_cad_11', 'pnl_cad_12': 'pnl_cad_12', 'pnl_cad_13': 'pnl_cad_13', 'pnl_cad_14': 'pnl_cad_14', 'pnl_cad_15': 'pnl_cad_15', 'pnl_cad_16': 'pnl_cad_16', 'pnl_cad_17': 'pnl_cad_17', 'pnl_cad_18': 'pnl_cad_18', 'pnl_cad_19': 'pnl_cad_19', 'pnl_cad_20': 'pnl_cad_20', 'pnl_cad_21': 'pnl_cad_21', 'shape_leng': 'shape_leng', 'propertynu': 'propertynu', 'streetnumb': 'streetnumb', 'streetname': 'streetname', 'bedrooms': 'bedrooms', 'bathrooms': 'bathrooms', 'dining_roo': 'dining_roo', 'lounges': 'lounges', 'garages': 'garages', 'open_plan': 'open_plan', 'ownerid': 'ownerid', 'ownerfirst': 'ownerfirst', 'ownersurna': 'ownersurna', 'rentable': 'rentable', 'leasenumbe': 'leasenumbe', 'tenantid': 'tenantid', 'tenant_fir': 'tenant_fir', 'tenant_sur': 'tenant_sur', 'leasestart': 'leasestart', 'leaseend': 'leaseend', 'objectid_1': 'objectid_1', 'tenantid_1': 'tenantid_1', 'tenant_f_1': 'tenant_f_1', 'tenant_s_1': 'tenant_s_1', 'objectid_2': 'objectid_2', 'propnum': 'propnum', 'valyear': 'valyear', 'valuations': 'valuations', 'objectid_3': 'objectid_3', 'shape_le_1': 'shape_le_1', 'shape_area': 'shape_area', });
lyr_Juliana_park_4.set('fieldAliases', {'id': 'id', });
lyr_Buildings_5.set('fieldAliases', {'id': 'id', 'bldng_id': 'bldng_id', 'name': 'name', 'zoning': 'zoning', 'shape_leng': 'shape_leng', 'buff_dist': 'buff_dist', 'orig_fid': 'orig_fid', 'shape_le_1': 'shape_le_1', 'shape_le_2': 'shape_le_2', 'shape_area': 'shape_area', });
lyr_Swimming_Pools_6.set('fieldAliases', {'id': 'id', 'pool': 'pool', });
lyr_Trees_7.set('fieldAliases', {'id': 'id', });
lyr_Study_Area_P_1.set('fieldImages', {'id': 'TextEdit', 'name': 'TextEdit', 'shape_leng': 'TextEdit', 'shape_le_1': 'TextEdit', 'shape_area': 'TextEdit', });
lyr_properties_rental_2.set('fieldImages', {'id': 'TextEdit', 'pnl_cadast': 'TextEdit', 'pnl_cada_1': 'TextEdit', 'pnl_cada_2': 'TextEdit', 'pnl_cada_3': 'TextEdit', 'pnl_cada_4': 'TextEdit', 'pnl_cada_5': 'TextEdit', 'pnl_cada_6': 'TextEdit', 'pnl_cada_7': 'TextEdit', 'pnl_cada_8': 'TextEdit', 'pnl_cada_9': 'TextEdit', 'pnl_cad_10': 'TextEdit', 'pnl_cad_11': 'TextEdit', 'pnl_cad_12': 'TextEdit', 'pnl_cad_13': 'TextEdit', 'pnl_cad_14': 'TextEdit', 'pnl_cad_15': 'TextEdit', 'pnl_cad_16': 'TextEdit', 'pnl_cad_17': 'TextEdit', 'pnl_cad_18': 'TextEdit', 'pnl_cad_19': 'TextEdit', 'pnl_cad_20': 'TextEdit', 'pnl_cad_21': 'TextEdit', 'shape_leng': 'TextEdit', 'propertynu': 'TextEdit', 'streetnumb': 'TextEdit', 'streetname': 'TextEdit', 'bedrooms': 'TextEdit', 'bathrooms': 'TextEdit', 'dining_roo': 'TextEdit', 'lounges': 'TextEdit', 'garages': 'TextEdit', 'open_plan': 'TextEdit', 'ownerid': 'TextEdit', 'ownerfirst': 'TextEdit', 'ownersurna': 'TextEdit', 'rentable': 'TextEdit', 'leasenumbe': 'TextEdit', 'tenantid': 'TextEdit', 'tenant_fir': 'TextEdit', 'tenant_sur': 'TextEdit', 'leasestart': 'DateTime', 'leaseend': 'DateTime', 'objectid_1': 'TextEdit', 'tenantid_1': 'TextEdit', 'tenant_f_1': 'TextEdit', 'tenant_s_1': 'TextEdit', 'objectid_2': 'TextEdit', 'propnum': 'TextEdit', 'valyear': 'TextEdit', 'valuations': 'TextEdit', 'objectid_3': 'TextEdit', 'shape_le_1': 'TextEdit', 'shape_area': 'TextEdit', });
lyr_properties_sale_3.set('fieldImages', {'id': 'TextEdit', 'pnl_cadast': 'TextEdit', 'pnl_cada_1': 'TextEdit', 'pnl_cada_2': 'TextEdit', 'pnl_cada_3': 'TextEdit', 'pnl_cada_4': 'TextEdit', 'pnl_cada_5': 'TextEdit', 'pnl_cada_6': 'TextEdit', 'pnl_cada_7': 'TextEdit', 'pnl_cada_8': 'TextEdit', 'pnl_cada_9': 'TextEdit', 'pnl_cad_10': 'TextEdit', 'pnl_cad_11': 'TextEdit', 'pnl_cad_12': 'TextEdit', 'pnl_cad_13': 'TextEdit', 'pnl_cad_14': 'TextEdit', 'pnl_cad_15': 'TextEdit', 'pnl_cad_16': 'TextEdit', 'pnl_cad_17': 'TextEdit', 'pnl_cad_18': 'TextEdit', 'pnl_cad_19': 'TextEdit', 'pnl_cad_20': 'TextEdit', 'pnl_cad_21': 'TextEdit', 'shape_leng': 'TextEdit', 'propertynu': 'TextEdit', 'streetnumb': 'TextEdit', 'streetname': 'TextEdit', 'bedrooms': 'TextEdit', 'bathrooms': 'TextEdit', 'dining_roo': 'TextEdit', 'lounges': 'TextEdit', 'garages': 'TextEdit', 'open_plan': 'TextEdit', 'ownerid': 'TextEdit', 'ownerfirst': 'TextEdit', 'ownersurna': 'TextEdit', 'rentable': 'TextEdit', 'leasenumbe': 'TextEdit', 'tenantid': 'TextEdit', 'tenant_fir': 'TextEdit', 'tenant_sur': 'TextEdit', 'leasestart': 'DateTime', 'leaseend': 'DateTime', 'objectid_1': 'TextEdit', 'tenantid_1': 'TextEdit', 'tenant_f_1': 'TextEdit', 'tenant_s_1': 'TextEdit', 'objectid_2': 'TextEdit', 'propnum': 'TextEdit', 'valyear': 'TextEdit', 'valuations': 'TextEdit', 'objectid_3': 'TextEdit', 'shape_le_1': 'TextEdit', 'shape_area': 'TextEdit', });
lyr_Juliana_park_4.set('fieldImages', {'id': 'Range', });
lyr_Buildings_5.set('fieldImages', {'id': 'TextEdit', 'bldng_id': 'TextEdit', 'name': 'TextEdit', 'zoning': 'TextEdit', 'shape_leng': 'TextEdit', 'buff_dist': 'TextEdit', 'orig_fid': 'TextEdit', 'shape_le_1': 'TextEdit', 'shape_le_2': 'TextEdit', 'shape_area': 'TextEdit', });
lyr_Swimming_Pools_6.set('fieldImages', {'id': 'TextEdit', 'pool': 'TextEdit', });
lyr_Trees_7.set('fieldImages', {'id': 'Range', });
lyr_Study_Area_P_1.set('fieldLabels', {'id': 'no label', 'name': 'no label', 'shape_leng': 'no label', 'shape_le_1': 'no label', 'shape_area': 'no label', });
lyr_properties_rental_2.set('fieldLabels', {'id': 'no label', 'pnl_cadast': 'no label', 'pnl_cada_1': 'no label', 'pnl_cada_2': 'no label', 'pnl_cada_3': 'no label', 'pnl_cada_4': 'no label', 'pnl_cada_5': 'no label', 'pnl_cada_6': 'no label', 'pnl_cada_7': 'no label', 'pnl_cada_8': 'no label', 'pnl_cada_9': 'no label', 'pnl_cad_10': 'no label', 'pnl_cad_11': 'no label', 'pnl_cad_12': 'no label', 'pnl_cad_13': 'no label', 'pnl_cad_14': 'no label', 'pnl_cad_15': 'no label', 'pnl_cad_16': 'no label', 'pnl_cad_17': 'no label', 'pnl_cad_18': 'no label', 'pnl_cad_19': 'no label', 'pnl_cad_20': 'no label', 'pnl_cad_21': 'no label', 'shape_leng': 'no label', 'propertynu': 'header label', 'streetnumb': 'header label', 'streetname': 'header label', 'bedrooms': 'header label', 'bathrooms': 'header label', 'dining_roo': 'header label', 'lounges': 'header label', 'garages': 'header label', 'open_plan': 'header label', 'ownerid': 'header label', 'ownerfirst': 'header label', 'ownersurna': 'header label', 'rentable': 'header label', 'leasenumbe': 'no label', 'tenantid': 'no label', 'tenant_fir': 'no label', 'tenant_sur': 'no label', 'leasestart': 'no label', 'leaseend': 'no label', 'objectid_1': 'no label', 'tenantid_1': 'no label', 'tenant_f_1': 'no label', 'tenant_s_1': 'no label', 'objectid_2': 'no label', 'propnum': 'header label', 'valyear': 'no label', 'valuations': 'no label', 'objectid_3': 'no label', 'shape_le_1': 'no label', 'shape_area': 'no label', });
lyr_properties_sale_3.set('fieldLabels', {'id': 'no label', 'pnl_cadast': 'no label', 'pnl_cada_1': 'no label', 'pnl_cada_2': 'no label', 'pnl_cada_3': 'no label', 'pnl_cada_4': 'no label', 'pnl_cada_5': 'no label', 'pnl_cada_6': 'no label', 'pnl_cada_7': 'no label', 'pnl_cada_8': 'no label', 'pnl_cada_9': 'no label', 'pnl_cad_10': 'no label', 'pnl_cad_11': 'no label', 'pnl_cad_12': 'no label', 'pnl_cad_13': 'no label', 'pnl_cad_14': 'no label', 'pnl_cad_15': 'no label', 'pnl_cad_16': 'no label', 'pnl_cad_17': 'no label', 'pnl_cad_18': 'no label', 'pnl_cad_19': 'no label', 'pnl_cad_20': 'no label', 'pnl_cad_21': 'no label', 'shape_leng': 'no label', 'propertynu': 'no label', 'streetnumb': 'no label', 'streetname': 'no label', 'bedrooms': 'no label', 'bathrooms': 'no label', 'dining_roo': 'no label', 'lounges': 'no label', 'garages': 'no label', 'open_plan': 'no label', 'ownerid': 'no label', 'ownerfirst': 'no label', 'ownersurna': 'no label', 'rentable': 'no label', 'leasenumbe': 'no label', 'tenantid': 'no label', 'tenant_fir': 'no label', 'tenant_sur': 'no label', 'leasestart': 'no label', 'leaseend': 'no label', 'objectid_1': 'no label', 'tenantid_1': 'no label', 'tenant_f_1': 'no label', 'tenant_s_1': 'no label', 'objectid_2': 'no label', 'propnum': 'no label', 'valyear': 'header label', 'valuations': 'header label', 'objectid_3': 'no label', 'shape_le_1': 'no label', 'shape_area': 'no label', });
lyr_Juliana_park_4.set('fieldLabels', {'id': 'no label', });
lyr_Buildings_5.set('fieldLabels', {'id': 'no label', 'bldng_id': 'no label', 'name': 'header label', 'zoning': 'header label', 'shape_leng': 'no label', 'buff_dist': 'no label', 'orig_fid': 'no label', 'shape_le_1': 'no label', 'shape_le_2': 'no label', 'shape_area': 'header label', });
lyr_Swimming_Pools_6.set('fieldLabels', {'id': 'no label', 'pool': 'no label', });
lyr_Trees_7.set('fieldLabels', {'id': 'no label', });
lyr_Trees_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});