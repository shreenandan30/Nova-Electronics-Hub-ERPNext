const records = [
["Apex Peripheral Distributors","Aster Learning Centre","NOVA-MOUSE",20,8,350,599,1],
["Apex Peripheral Distributors","Bengaluru Design Studio","NOVA-KEYBOARD",21,9,550,899,1],
["Bluechip Storage Supply","Cedar Consulting Services","NOVA-HEADSET",22,10,900,1399,1],
["Bluechip Storage Supply","Deccan Travel Desk","NOVA-WEBCAM",23,11,1600,2399,1],
["CircuitBridge Accessories","Evergreen Clinic Office","NOVA-SSD",24,12,2800,3799,1],
["CircuitBridge Accessories","Falcon Logistics Office","NOVA-USB",25,13,300,499,1],
["Delta Display Traders","Greenfield Academy","NOVA-HUB",26,14,1100,1699,1],
["Delta Display Traders","Horizon Architecture Studio","NOVA-MONITOR",27,15,6800,8999,1],
["Everlink Network Supply","Indigo Media House","NOVA-ROUTER",28,16,1500,2299,.5],
["Everlink Network Supply","Juniper Research Lab","NOVA-CABLE",29,17,180,349,.5]
].map(([supplier,customer,item_code,purchase_qty,sales_qty,purchase_rate,sales_rate,customer_paid_fraction])=>({supplier,customer,item_code,purchase_qty,sales_qty,purchase_rate,sales_rate,customer_paid_fraction}));