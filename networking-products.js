(() => {
  // Product names and specifications follow manufacturer listings; confirm local stock and regional revision before sale.
  const products = [
    ['TP-Link','Archer AX55','Router','Wi-Fi 6 · AX3000: 2402 Mbps (5 GHz) + 574 Mbps (2.4 GHz)',['Dual-band Wi-Fi 6 with OFDMA and HE160','Four external antennas with Beamforming','Gigabit WAN/LAN, USB 3.0, HomeShield and OneMesh'],'assets/networking/tp-link-archer-ax55.jpg'],
    ['TP-Link','Archer AX73','Router','Wi-Fi 6 · AX5400: 4804 Mbps (5 GHz) + 574 Mbps (2.4 GHz)',['Six external antennas; OFDMA and MU-MIMO','1.5 GHz triple-core CPU','Gigabit Ethernet, USB 3.0, OneMesh and HomeShield'],'assets/networking/tp-link-archer-ax73.jpg'],
    ['TP-Link','Archer AX23','Router','Wi-Fi 6 · AX1800: 1201 Mbps (5 GHz) + 574 Mbps (2.4 GHz)',['Dual-band Wi-Fi 6 with OFDMA','Four external antennas and Beamforming','Gigabit Ethernet ports; WPA3 and OneMesh'],'assets/networking/tp-link-archer-ax23.jpg'],
    ['TP-Link','Archer AX12','Router','Wi-Fi 6 · AX1500: 1201 Mbps (5 GHz) + 300 Mbps (2.4 GHz)',['Dual-band Wi-Fi 6 with OFDMA','Four antennas and gigabit Ethernet ports','WPA3 security; EasyMesh support varies by region and hardware revision'],'assets/networking/tp-link-archer-ax12.jpg'],
    ['TP-Link','Archer AX21','Router','Wi-Fi 6 · AX1800: 1201 Mbps (5 GHz) + 574 Mbps (2.4 GHz)',['Four high-performance antennas with Beamforming','Gigabit WAN and four Gigabit LAN ports','OFDMA, WPA3, and OneMesh support'],'assets/networking/tp-link-archer-ax21.jpg'],
    ['TP-Link','Archer AX3000 Pro','Router','Wi-Fi 6 · AX3000: 2402 Mbps (5 GHz) + 574 Mbps (2.4 GHz)',['2.5 Gbps WAN/LAN port plus Gigabit Ethernet ports','160 MHz channels, OFDMA, and MU-MIMO','USB 3.0, HomeShield, and OneMesh'],'assets/networking/tp-link-archer-ax3000-pro.jpg'],
    ['TP-Link','Archer BE550','Router','Wi-Fi 7 · BE9300 tri-band up to 9.2 Gbps',['2.4 GHz, 5 GHz and 6 GHz tri-band Wi-Fi 7','Five 2.5 Gbps ports','MLO, 320 MHz channels and EasyMesh'],'assets/networking/tp-link-archer-be550.webp'],
    ['TP-Link','Archer BE230','Router','Wi-Fi 7 · BE3600 dual-band up to 3.6 Gbps',['Dual-band Wi-Fi 7 with Multi-Link Operation','Four external antennas; EasyMesh-compatible','2 × 2.5 Gbps ports and full-gigabit LAN ports'],'assets/networking/tp-link-archer-be230.webp'],
    ['TP-Link','TL-SG105','Switch','5 × 10/100/1000 Mbps Gigabit Ethernet ports',['Unmanaged plug-and-play desktop switch','Fanless metal case; desktop or wall mount','Auto-negotiation, Auto-MDI/MDIX and energy saving'],'assets/networking/tp-link-tl-sg105.jpg'],
    ['TP-Link','TL-SG108','Switch','8 × 10/100/1000 Mbps Gigabit Ethernet ports',['Unmanaged plug-and-play desktop switch','Fanless metal case with link/activity LEDs','Auto-negotiation, Auto-MDI/MDIX and energy saving'],'assets/networking/tp-link-tl-sg108.jpg'],
    ['TP-Link','TL-SG1005P','Switch','5-port Gigabit switch · 4 PoE+ ports · up to 65 W PoE budget',['Four PoE+ ports for access points, cameras and phones','One Gigabit non-PoE port','Plug-and-play with desktop metal case'],'assets/networking/tp-link-tl-sg1005p.jpg'],
    ['TP-Link','TL-SG1016','Switch','16 × 10/100/1000 Mbps Gigabit Ethernet ports',['Rack-mount 16-port unmanaged switch','Auto-negotiation and Auto-MDI/MDIX','Metal housing for small-business network wiring'],'assets/networking/tp-link-tl-sg1016.jpg'],
    ['TP-Link','TL-SG2210P','Switch','8 Gigabit PoE+ ports + 2 SFP slots · 53 W PoE budget',['Omada-managed switch with VLAN, QoS and ACLs','Eight PoE+ RJ45 ports and two Gigabit SFP slots','Central network management through Omada SDN'],'assets/networking/tp-link-tl-sg2210p.jpg'],
    ['TP-Link','Omada EAP610','Access point','Wi-Fi 6 · AX1800: 1201 Mbps (5 GHz) + 574 Mbps (2.4 GHz)',['Ceiling-mount dual-band business access point','Gigabit Ethernet; 802.3at PoE+ or DC power','Omada SDN, roaming, mesh, MU-MIMO and OFDMA'],'assets/networking/tp-link-omada-eap610.jpg'],
    ['TP-Link','Omada EAP245','Access point','Wi-Fi 5 · AC1750: 1300 Mbps (5 GHz) + 450 Mbps (2.4 GHz)',['Ceiling-mount dual-band access point with MU-MIMO and seamless roaming','Gigabit Ethernet; supports 802.3af/at or passive PoE','Legacy / end-of-life model; confirm hardware revision and local support'],'assets/networking/tp-link-eap245.jpg'],
    ['TP-Link','Omada EAP225','Access point','Wi-Fi 5 · AC1350: 867 Mbps (5 GHz) + 450 Mbps (2.4 GHz)',['Ceiling-mount dual-band access point with MU-MIMO and Omada management','Gigabit Ethernet; supports 802.3af/at PoE and passive PoE','Feature and band-rate details vary by hardware revision'],'assets/networking/tp-link-eap225.jpg'],
    ['TP-Link','Omada EAP110','Access point','Wi-Fi 4 · N300 up to 300 Mbps (2.4 GHz)',['Ceiling-mount single-band access point with captive portal and multi-SSID','Passive PoE power; intended for indoor wall or ceiling mounting','Legacy / end-of-life model; confirm hardware revision and local support'],'assets/networking/tp-link-eap110.jpg'],
    ['TP-Link','Omada EAP650','Access point','Wi-Fi 6 · AX3000: 2402 Mbps (5 GHz) + 574 Mbps (2.4 GHz)',['Ceiling-mount Wi-Fi 6 access point with HE160','Gigabit Ethernet; 802.3at PoE+ or DC power','Omada SDN management, roaming and mesh'],'assets/networking/tp-link-omada-eap650.jpg'],
    ['TP-Link','Omada EAP670','Access point','Wi-Fi 6 · AX5400: 4804 Mbps (5 GHz) + 574 Mbps (2.4 GHz)',['High-density ceiling-mount Wi-Fi 6 access point','2.5 Gigabit Ethernet; PoE+ or DC power','Omada SDN cloud/local management and mesh'],'assets/networking/tp-link-omada-eap670.jpg'],
    ['TP-Link','Omada EAP225-Outdoor','Access point','Wi-Fi 5 · AC1200: 867 Mbps (5 GHz) + 300 Mbps (2.4 GHz)',['Outdoor access point with weather-resistant housing','MU-MIMO, Omada Mesh and seamless roaming','PoE-powered installation for outdoor Wi-Fi zones'],'assets/networking/tp-link-omada-eap225-outdoor.png'],
    ['TP-Link','RE505X','Repeater','Wi-Fi 6 · AX1500: 1201 Mbps (5 GHz) + 300 Mbps (2.4 GHz)',['Dual-band Wi-Fi 6 range extender','Gigabit Ethernet port and two external antennas','OneMesh-compatible with select TP-Link routers'],'assets/networking/tp-link-re505x.jpg'],
    ['TP-Link','RE315','Repeater','Wi-Fi 5 · AC1200: 867 Mbps (5 GHz) + 300 Mbps (2.4 GHz)',['Dual-band mesh range extender','Two external antennas and Ethernet port','Works with TP-Link OneMesh routers'],'assets/networking/tp-link-re315.jpg'],
    ['Xiaomi','Mi WiFi Range Extender AC1200','Repeater','Dual-band Wi-Fi 5 · AC1200: 867 Mbps (5 GHz) + 300 Mbps (2.4 GHz)',['2×2 dual-band Wi-Fi with Range Extender and Access Point modes','10/100 Mbps Ethernet port','WPA/WPA2 security; speed depends on placement and connection'],'assets/networking/xiaomi-mi-wifi-range-extender-ac1200.png'],
    ['Xiaomi','Mi Wi-Fi Range Extender Pro (R03)','Repeater','Single-band 2.4 GHz Wi-Fi 4 · up to 300 Mbps',['Two external antennas and support for up to 16 connected devices','Plug-in range extender managed with the Mi Home app','WPA/WPA2 security'],'assets/networking/xiaomi-mi-wifi-range-extender-pro.png'],
    ['WAVLINK','WL-WN536AX6 MIGHTY LX2','Router','Wi-Fi 6 · AX6000: 4804 Mbps (5 GHz) + 1148 Mbps (2.4 GHz)',['2.5 Gbps WAN, four Gigabit LAN and USB 3.0','Eight 5 dBi antennas; OFDMA and 4×4 MU-MIMO','Everything Mesh, VPN, WPA3 and app/web management'],'assets/networking/wavlink-wl-wn536ax6-mighty-lx2.jpg'],
    ['WAVLINK','WL-WN592AX6 Giant Stream6','Router','Wi-Fi 6 · AX6000: 4803 Mbps (5 GHz) + 1147 Mbps (2.4 GHz)',['2.5 Gbps WAN + 2.5 Gbps LAN and three Gigabit LAN','USB 3.0, MU-MIMO and OFDMA','Everything Mesh, QoS and VPN support'],'assets/networking/wavlink-wl-wn592ax6-giant-stream6.jpg'],
    ['WAVLINK','WL-WN586X3-B MIGHTY EX1 Pro','Router','Wi-Fi 6 · AX3000: 2402 Mbps (5 GHz) + 573 Mbps (2.4 GHz)',['1 Gigabit WAN + 2 Gigabit LAN ports','Five foldable 5 dBi antennas; OFDMA and MU-MIMO','WPA2/WPA3 mix security and mesh compatibility'],'assets/networking/wavlink-wl-wn586x3-b-mighty-ex1-pro.jpg'],
    ['WAVLINK','WL-WN553X3-B HALO AIR X3','Router','Wi-Fi 6 · AX3000 mesh: 2402 Mbps (5 GHz) + 573 Mbps (2.4 GHz)',['Dual-band mesh router; available as multi-node kit','Gigabit WAN and LAN ports; TouchLink guest Wi-Fi','MU-MIMO, OFDMA, VPN and WPA3 features'],'assets/networking/wavlink-wl-wn553x3-b-halo-air-x3.jpg'],
    ['WAVLINK','WL-WN589HX3 AERIAL HD9G','Access point','Wi-Fi 6 · AX3000: 2402 Mbps (5 GHz) + 573 Mbps (2.4 GHz)',['Outdoor AP, repeater, mesh router and extender modes','IP67 weatherproof housing; active or passive PoE','Six 7 dBi antennas and Gigabit WAN/LAN'],'assets/networking/wavlink-wl-wn589hx3-aerial-hd9g.jpg'],
    ['WAVLINK','WL-WN573HX3 Outdoor AX3000','Access point','Wi-Fi 6 · AX3000: 2402 Mbps (5 GHz) + 573 Mbps (2.4 GHz)',['Outdoor mesh access point with IP67 enclosure','Four 8 dBi antennas; PoE or DC power options','Long-range outdoor Wi-Fi deployment'],'assets/networking/wavlink-wl-wn573hx3-outdoor-ax3000.jpg'],
    ['WAVLINK','WL-WN572HP3 WING 12M','Access point','Wi-Fi 5 · AC1200: 867 Mbps (5 GHz) + 300 Mbps (2.4 GHz)',['Outdoor AP, repeater, WISP and mesh extender modes','Four detachable 7 dBi antennas; passive PoE','Gigabit WAN/LAN ports and weatherproof enclosure'],'assets/networking/wavlink-wl-wn572hp3-wing-12m.jpg'],
    ['WAVLINK','WL-WN570HA2-GW Greenwood-5-1200','Access point','Wi-Fi 5 · AC1200: 867 Mbps (5 GHz) + 300 Mbps (2.4 GHz)',['Outdoor AP, router, repeater and AP+repeater modes','IP67 rated; active and passive PoE','Two 7 dBi antennas; up to 200 m open-area coverage'],'assets/networking/wavlink-wl-wn570ha2-gw-greenwood-5-1200.jpg'],
    ['WAVLINK','WL-WN583HX3 AERIAL D6XH','Repeater','Wi-Fi 6 · AX3000: 2402 Mbps (5 GHz) + 573 Mbps (2.4 GHz)',['Repeater, AP, router and mesh extender modes','One Gigabit Ethernet port','Four external 5 dBi antennas + one internal; WPA3'],'assets/networking/wavlink-wl-wn583hx3-aerial-d6xh.jpg'],
    ['WAVLINK','WL-WN583AX3 AERIAL D6X','Repeater','Wi-Fi 6 · AX3000 repeater/AP/router',['Wall-plug Wi-Fi 6 repeater with AP and router modes','External high-gain antennas and mesh compatibility','Confirm exact band rates for local hardware revision'],'assets/networking/wavlink-wl-wn583ax3-aerial-d6x.jpg'],
    ['WAVLINK','WL-WN575A4 AERIAL','Repeater','Wi-Fi 5 · AC1200: 867 Mbps (5 GHz) + 300 Mbps (2.4 GHz)',['Repeater and access point modes','Two detachable 5 dBi antennas','10/100 Mbps Ethernet; one-touch WPS setup'],'assets/networking/wavlink-wl-wn575a4-aerial.jpg'],
    ['TP-Link','Archer C20','Router','Wi-Fi 5 · AC750: 433 Mbps (5 GHz) + 300 Mbps (2.4 GHz)',['Dual-band wireless router with four external antennas','Four 10/100 Mbps ports and parental controls','Guest network and IPv6 support'],'assets/networking/tp-link-archer-c20.jpg'],
    ['TP-Link','Archer C50','Router','Wi-Fi 5 · AC1200: 867 Mbps (5 GHz) + 300 Mbps (2.4 GHz)',['Four external antennas and dual-band Wi-Fi','Four 10/100 Mbps LAN ports','Guest network and parental controls'],'assets/networking/tp-link-archer-c50.jpg'],
    ['TP-Link','Archer C6','Router','Wi-Fi 5 · AC1200: 867 Mbps (5 GHz) + 300 Mbps (2.4 GHz)',['Gigabit WAN and four Gigabit LAN ports','MU-MIMO and four external antennas','Access point mode and OneMesh on supported versions'],'assets/networking/tp-link-archer-c6.jpg'],
    ['TP-Link','Archer C80','Router','Wi-Fi 5 · AC1900: 1300 Mbps (5 GHz) + 600 Mbps (2.4 GHz)',['3×3 MU-MIMO and beamforming','Four Gigabit LAN ports','Four external antennas'],'assets/networking/tp-link-archer-c80.jpg'],
    ['TP-Link','Archer AX10','Router','Wi-Fi 6 · AX1500: 1201 Mbps (5 GHz) + 300 Mbps (2.4 GHz)',['Dual-band Wi-Fi 6 with OFDMA','Gigabit WAN and LAN ports','Triple-core processor and app setup'],'assets/networking/tp-link-archer-ax10.jpg'],
    ['TP-Link','Archer C54','Router','Wi-Fi 5 · AC1200: up to 867 Mbps (5 GHz) + 300 Mbps (2.4 GHz)',['Compact dual-band router with four antennas','Four Fast Ethernet ports','Router, access point and range-extender modes'],'assets/networking/tp-link-archer-c54.jpg'],
    ['TP-Link','RE200','Repeater','Wi-Fi 5 · AC750: 433 Mbps (5 GHz) + 300 Mbps (2.4 GHz)',['Dual-band plug-in range extender','Fast Ethernet port and access-point mode','Works with standard Wi-Fi routers'],'assets/networking/tp-link-re200.jpg'],
    ['TP-Link','RE305','Repeater','Wi-Fi 5 · AC1200: 867 Mbps (5 GHz) + 300 Mbps (2.4 GHz)',['Dual-band extender with two external antennas','Fast Ethernet port and AP mode','Smart signal indicator for placement'],'assets/networking/tp-link-re305.png'],
    ['TP-Link','RE450','Repeater','Wi-Fi 5 · AC1750: 1300 Mbps (5 GHz) + 450 Mbps (2.4 GHz)',['Three adjustable external antennas','Gigabit Ethernet port and AP mode','Signal indicator helps find a good location'],'assets/networking/tp-link-re450.jpg'],
    ['TP-Link','RE700X','Repeater','Wi-Fi 6 · AX3000 dual-band extender',['Gigabit Ethernet and access-point mode','Adaptive Path Selection and app management','Mesh compatible with supported TP-Link systems'],'assets/networking/tp-link-re700x.jpg'],
    ['TP-Link','TL-WR820N','Router','Wi-Fi 4 · N300 up to 300 Mbps (2.4 GHz)',['Two external antennas','Four 10/100 Mbps ports','IPTV, guest network and parental controls'],'assets/networking/tp-link-tl-wr820n.jpg'],
    ['TP-Link','TL-WR840N','Router','Wi-Fi 4 · N300 up to 300 Mbps (2.4 GHz)',['Two external antennas','One 10/100 Mbps WAN port and four 10/100 Mbps LAN ports','Single-band 2.4 GHz router with access point and range extender modes'],'assets/networking/tp-link-tl-wr840n.jpg'],
    ['TP-Link','TL-WR846N','Router','Wi-Fi 4 · N300 up to 300 Mbps (2.4 GHz)',['Four external antennas','One 10/100 Mbps WAN port and three 10/100 Mbps LAN ports','Single-band router with multi-mode operation and EasyMesh support'],'assets/networking/tp-link-tl-wr846n.jpg'],
    ['TP-Link','TL-SF1005D','Switch','5 × 10/100 Mbps Fast Ethernet ports',['Unmanaged plug-and-play desktop switch','Auto-negotiation and Auto-MDI/MDIX','Fanless compact housing'],'assets/networking/tp-link-tl-sf1005d.jpg'],
    ['TP-Link','TL-SG1008D','Switch','8 × 10/100/1000 Mbps Gigabit ports',['Unmanaged desktop switch','Auto-negotiation and green Ethernet','Plug and play'],'assets/networking/tp-link-tl-sg1008d.jpg'],
    ['TP-Link','TL-SG1008P','Switch','8 × Gigabit ports · 4 PoE+ ports',['PoE budget varies by hardware revision','Metal desktop housing','Plug-and-play PoE for APs, cameras and phones'],'assets/networking/tp-link-tl-sg1008p.jpg'],
    ['WAVLINK','WL-WN530BE2','Router','Wi-Fi 7 · BE5100: up to 4323 Mbps + 688 Mbps',['2.5G WAN and four Gigabit LAN ports','MLO and dual-band Wi-Fi 7','Mesh, access point and repeater modes'],'assets/networking/wavlink-wl-wn530be2.jpg'],
    ['WAVLINK','WL-WN531AX2 LUX DX4','Router','Wi-Fi 6 · AX1800: 1201 Mbps + 573 Mbps',['Gigabit WAN and four Gigabit LAN ports','USB 3.0 and four external antennas','MU-MIMO, OFDMA and WPA3'],'assets/networking/wavlink-wl-wn531ax2-lux-dx4.jpg'],
    ['WAVLINK','WL-WN583AX1','Repeater','Wi-Fi 6 · AX1800: 1201 Mbps + 573 Mbps',['Repeater, router and access-point modes','Gigabit WAN and LAN ports','Mesh and MU-MIMO support'],'assets/networking/wavlink-wl-wn583ax1.jpg'],
    ['WAVLINK','WL-WN102G3','Repeater','Wi-Fi 5 · AC1200: 866 Mbps + 300 Mbps',['Gigabit Ethernet port','Range extender and access-point modes','Dual-band coverage extension'],'assets/networking/wavlink-wl-wn102g3.jpg'],
    ['WAVLINK','WL-WN576G3','Repeater','Wi-Fi 5 · AC1200: 867 Mbps + 300 Mbps',['Gigabit LAN port','Repeater and access-point modes','Dual-band signal extension'],'assets/networking/wavlink-wl-wn576g3.jpg'],
    ['WAVLINK','WL-WN579G3 AERIAL X','Repeater','Wi-Fi 5 · AC1200 dual-band repeater',['Repeater, router and AP operation modes','External antennas and Gigabit Ethernet','WPS setup and signal indicator'],'assets/networking/wavlink-wl-wn579g3-aerial-x.jpg'],
    ['WAVLINK','WL-WN573HBE2 Outdoor','Access point','Wi-Fi 7 · BE5100 outdoor dual-band AP',['IP67 weather-resistant enclosure','Outdoor AP, repeater and mesh modes','Multi-antenna outdoor coverage'],'assets/networking/wavlink-wl-wn573hbe2-outdoor.webp'],
    ['Starlink','Gen 2 V2','Satellite internet','Starlink Standard Actuated Kit · second-generation motorized terminal',['Motorized self-orientation during initial setup','Includes Gen 2 Wi-Fi router','Best for fixed home or business connectivity'],'assets/networking/starlink-gen2-v2.png'],
    ['Starlink','Mini','Satellite internet','Compact portable terminal with integrated Wi-Fi',['Portable for home, travel and remote setups','Coverage up to 112 m² (1,200 ft²)','Integrated Wi-Fi and one Ethernet port'],'assets/networking/starlink-mini.webp'],
    ['Starlink','Mini X','Satellite internet','Starlink Mini X kit · portable terminal with integrated Wi-Fi and included Router Mini',['Includes the Starlink terminal with integrated Wi-Fi and Router Mini','Kit contents include a kickstand, Mini Pipe Adapter, flat mount and 15 m DC cable','Confirm regional kit contents and availability before ordering'],'assets/networking/starlink-mini-x.webp'],
    ['Starlink','Standard X','Satellite internet','Standard 4 X kit · Starlink V4 with Router 3',['Designed for residential and everyday high-demand use','Coverage up to 297 m² (3,200 ft²)','Includes Router 3 and 15 m Starlink cable'],'assets/networking/starlink-standard-x.webp'],
    ['Starlink','Standard','Satellite internet','Standard 4 kit · standard terminal bundled with Router Mini',['For home internet and everyday online activity','Includes Router Mini and Dual PoE power supply','Manual alignment using the Starlink app'],'assets/networking/starlink-standard.jpg'],
    ['Starlink','Standard V5','Satellite internet','Lightweight home internet kit with Router Mini included',['Kit includes Starlink V5, kickstand, Router Mini with stand and pipe adapter','Includes a 15 m Starlink cable, 1.5 m AC cable and 2 m Ethernet cable','Official specifications and kit contents: Starlink V5'],'assets/networking/starlink-v5.webp'],
    ['Starlink','Router 3','Router','Router accessory for Standard 4 X / V4 kits; also compatible with Starlink V5 and Mini',['Official shop lists compatibility with Starlink V4 or V5 and Mini','Separate router accessory; confirm kit contents and local stock'],'assets/networking/starlink-router-3.png'],
    ['Starlink','Router Mini','Router','Compact Starlink router accessory listed for Mini and V5 systems',['Official Starlink Router Mini accessory','Check the official shop for current kit compatibility and local availability'],'assets/networking/starlink-router-mini.png'],
    ['Starlink','Router Gen 2 V2 (UTR-211)','Router','Dual-band 802.11ac Wi-Fi router for the Standard Actuated Gen 2 system',['Dual-band Wi-Fi 5 (802.11ac)','Mesh-capable replacement router for Standard Actuated Gen 2','Legacy hardware; verify compatibility and stock before ordering'],'assets/networking/starlink-v2-router.jpg'],
    ['Starlink','DC-DC Power Supply (Standard 4 X)','Power supply','Starlink DC-DC power supply accessory listed as compatible with Standard 4 X',['Official shop lists compatibility with Standard 4 X','DC-DC power supply accessory; confirm power requirements and exact hardware revision'],'assets/networking/starlink-standard-x-dc-power-supply.png'],
    ['Starlink','Pipe Adapter (Standard 4 X)','Mount','Official Starlink pipe adapter compatible with Standard 4 and Standard 4 X',['Mounting accessory for Standard 4 or Standard 4 X','Check pipe dimensions and installation guidance before ordering'],'assets/networking/starlink-standard-x-pipe-adapter.png'],
    ['Starlink','Spacetek Mini Pole Adapter','Mount','Third-party Starlink Mini pole adapter by Spacetek',['Compatible with Starlink Mini (UTA-231)','Six-point tension design with ASA/ABS construction and stainless-steel hardware','Pole and installation compatibility should be confirmed before ordering'],'assets/networking/spacetek-starlink-mini-pole-adapter.jpg'],
    ['TP-Link','Omada EAP650-Outdoor','Access point','Wi-Fi 6 · AX3000: 2402 Mbps (5 GHz) + 574 Mbps (2.4 GHz)',['IP68 weatherproof outdoor access point with HE160','802.3at PoE+ or passive PoE power options','Omada Mesh, seamless roaming and centralized management'],'assets/networking/tp-link-eap650-outdoor.jpg'],
    ['TP-Link','CPE510 (5 GHz) Long-Range Outdoor CPE','Long-range outdoor access point','5 GHz · 300 Mbps · 13 dBi directional antenna · 15 km+ transmission under suitable conditions',['Supports AP, Client, AP Router and WISP modes','Designed for point-to-point, point-to-multipoint and outdoor Wi-Fi coverage','Outdoor enclosure with passive PoE; line of sight and installation determine real-world range'],'assets/networking/tp-link-cpe510.jpg'],
    ['TP-Link','CPE210 (2.4 GHz) Long-Range Outdoor CPE','Long-range outdoor access point','2.4 GHz · 300 Mbps · 9 dBi directional antenna · 5 km+ transmission under suitable conditions',['Supports AP, Client, AP Router and WISP modes','Designed for point-to-point, point-to-multipoint and outdoor Wi-Fi coverage','Outdoor enclosure with passive PoE; line of sight and installation determine real-world range'],'assets/networking/tp-link-cpe210.png'],
    ['TP-Link','CPE710 Long-Range Outdoor CPE','Long-range outdoor access point','5 GHz · 867 Mbps · 23 dBi directional antenna for long-distance wireless links',['Supports AP, Client, AP Router and WISP modes','2×2 MIMO directional antenna for point-to-point and point-to-multipoint links','IP65 enclosure with passive PoE; line of sight and installation determine real-world range'],'assets/networking/tp-link-cpe710.jpg'],
    ['TP-Link','Omada EAP211-Bridge KIT','Long-range outdoor access point','5 GHz · AC867 wireless bridge kit with up to 1 km transmission range',['Kit includes a matched pair of bridge access points for point-to-point or point-to-multipoint links','Three Gigabit Ethernet ports per unit; IP65 weatherproofing','Passive PoE power; line of sight and installation determine real-world range'],'assets/networking/tp-link-eap211-bridge-kit.jpg'],
    ['TP-Link','Omada EAP773','Access point','Wi-Fi 7 · BE11000 tri-band up to 11 Gbps',['Tri-band Wi-Fi 7 with Multi-Link Operation and 320 MHz channels','10 GbE PoE+ port; supports DC power','Up to 380+ concurrent clients; centralized Omada management'],'assets/networking/tp-link-omada-eap773.jpg'],
    ['TP-Link','Omada EAP772','Access point','Wi-Fi 7 · BE11000 tri-band up to 11 Gbps',['6 GHz, 5 GHz and 2.4 GHz tri-band Wi-Fi 7','2.5 GbE PoE+ port; 320 MHz channels and Multi-Link Operation','Centralized Omada cloud management and seamless roaming'],'assets/networking/tp-link-omada-eap772.jpg'],
    ['TP-Link','Omada EAP723','Access point','Wi-Fi 7 · BE5000 dual-band up to 5 Gbps',['2.4 GHz and 5 GHz Wi-Fi 7 with Multi-Link Operation','2.5 GbE PoE+ port','Ceiling-mount access point managed through Omada SDN'],'assets/networking/tp-link-omada-eap723.jpg'],
    ['TP-Link','Omada EAP683 UR','Access point','Wi-Fi 6 · AX6000 up to 5.95 Gbps',['4×4 Wi-Fi 6 with HE160 and 1024-QAM','2.5 GbE PoE+ port; PoE+ or DC power','Ultra-range coverage with Omada SDN management'],'assets/networking/tp-link-omada-eap683-ur.png'],
    ['TP-Link','Omada EAP660 HD','Access point','Wi-Fi 6 · AX3600 up to 3.6 Gbps',['High-density dual-band access point with OFDMA and MU-MIMO','2.5 GbE PoE+ port','Omada SDN management and seamless roaming'],'assets/networking/tp-link-omada-eap660-hd.png'],
    ['TP-Link','Omada EAP653','Access point','Wi-Fi 6 · AX3000 up to 3.0 Gbps',['Dual-band Wi-Fi 6 with MU-MIMO and OFDMA','Gigabit Ethernet with 802.3at PoE+','Slim ceiling-mount design with Omada SDN management'],'assets/networking/tp-link-omada-eap653.jpg'],
    ['TP-Link','Omada EAP650 D120-Outdoor','Access point','Wi-Fi 6 · AX3000 directional outdoor access point',['Built-in high-gain directional antennas','IP68 weatherproofing; 802.3at PoE+','Omada Mesh and seamless roaming'],'assets/networking/tp-link-omada-eap650-d120-outdoor.jpg'],
    ['TP-Link','Omada EAP625-Outdoor HD','Access point','Wi-Fi 6 · AX1800 high-density outdoor access point',['1201 Mbps on 5 GHz + 574 Mbps on 2.4 GHz','IP68 weatherproof enclosure with detachable antennas','PoE+ and Omada Mesh; designed for high-density deployments'],'assets/networking/tp-link-omada-eap625-outdoor-hd.jpg'],
    ['TP-Link','Omada EAP603-Outdoor','Access point','Wi-Fi 6 · AX1800 indoor/outdoor access point',['1201 Mbps on 5 GHz + 574 Mbps on 2.4 GHz','IP65 weatherproofing and 6 kV lightning protection','PoE+ or passive PoE; wall or pole mounting'],'assets/networking/tp-link-omada-eap603-outdoor.png'],
    ['TP-Link','Omada EAP725-Outdoor','Access point','Wi-Fi 7 · BE5000 dual-band outdoor access point',['Up to 5 Gbps Wi-Fi 7 with switchable directional/omnidirectional coverage','2.5 GbE PoE+ port and IP66 weather protection','Omada Mesh and centralized management'],'assets/networking/tp-link-omada-eap725-outdoor.jpg'],
    ['TP-Link','Omada EAP772-Outdoor','Access point','Wi-Fi 7 · BE11000 tri-band outdoor access point',['Tri-band Wi-Fi 7 with AFC-enabled 6 GHz coverage','2.5 GbE PoE+ port; IP68 weatherproof enclosure','Omada Mesh and centralized management'],'assets/networking/tp-link-omada-eap772-outdoor.jpg'],
    ['Starlink','Third-Party Universal AC/DC Power Adapter (Mini / V4)','Power supply','Unbranded replacement adapter advertised for Starlink Gen 3 V3 / Standard V4 and Mini · 48 V, 3 A, 144 W',['100–240 V AC input; 48 V DC, 3 A output','Third-party/unbranded product; not made by Starlink','Confirm connector, terminal revision, and regional plug before ordering'],'assets/networking/starlink-third-party-universal-power-adapter.jpg'],
    ['Starlink','Genuine Mini AC Power Supply (30 V / 2 A)','Power supply','Genuine Starlink Mini-specific replacement AC power supply · AU/NZ plug',['100–240 V AC input; 30 V DC, 2 A, 60 W output','For Starlink Mini only; not for Standard V4 / Gen 3 terminals','AU/NZ plug; check outlet compatibility and local stock'],'assets/networking/starlink-mini-power-supply.jpg'],
    ['Starlink','Gen 3 Cable · 15 m','Satellite internet','Third-party replacement cable for Starlink Standard Gen 3 / V4 systems',['15 m replacement cable with RJ45 connectors','Outdoor-rated shielded Ethernet cable; confirm terminal and connector compatibility before ordering','Aftermarket accessory; not manufactured by Starlink'],'assets/networking/starlink-gen3-cable.webp'],
    ['Starlink','Gen 3 Cable · 23 m','Satellite internet','Third-party replacement cable for Starlink Standard Gen 3 / V4 systems',['23 m replacement cable with RJ45 connectors','Outdoor-rated shielded Ethernet cable; confirm terminal and connector compatibility before ordering','Aftermarket accessory; not manufactured by Starlink'],'assets/networking/starlink-gen3-cable.webp'],
    ['Starlink','Gen 3 Cable · 46 m','Satellite internet','Third-party replacement cable for Starlink Standard Gen 3 / V4 systems',['46 m replacement cable with RJ45 connectors','Outdoor-rated shielded Ethernet cable; confirm terminal and connector compatibility before ordering','Aftermarket accessory; not manufactured by Starlink'],'assets/networking/starlink-gen3-cable.webp'],
    ['Starlink','Gen 3 Cable · 60 m','Satellite internet','Third-party long-run replacement cable for Starlink Standard Gen 3 / V4 systems',['60 m replacement cable with RJ45 connectors','Outdoor-rated shielded Ethernet cable; confirm terminal and connector compatibility before ordering','Aftermarket accessory; not manufactured by Starlink'],'assets/networking/starlink-gen3-cable.webp'],
    ['Starlink','V2 Cable · 15 m','Satellite internet','Replacement cable for Starlink Gen 2 rectangular dish and router',['15 m cable for Starlink Gen 2 / V2 systems','Uses Gen 2 proprietary connectors; not compatible with Gen 3 / V4 systems','Aftermarket replacement; confirm connector type before ordering'],'assets/networking/starlink-v2-15m-cable.png'],
  ];
  window.GMAX_PRODUCT_DATA = window.GMAX_PRODUCT_DATA || {};
  window.GMAX_PRODUCT_DATA.networking = { products };

  const categories = ['All equipment','Router','Switch','Access point','Long-range outdoor access point','Repeater','Satellite internet','Power supply','Mount'];
  const safe = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const grid = document.getElementById('network-product-grid');
  const filters = document.getElementById('network-category-filters');
  const search = document.getElementById('network-product-search');
  const count = document.getElementById('network-product-count');
  if (!grid || !filters || !search || !count) return;
  let selectedCategory = 'All equipment';
  let selectedBrand = 'All';
  filters.innerHTML = `<div class="network-filter-group" role="group" aria-label="Filter by equipment type">${categories.map((item,i)=>`<button type="button" class="network-filter${i===0?' active':''}" data-category="${safe(item)}" aria-pressed="${i===0}">${safe(item)}</button>`).join('')}</div><div class="network-filter-group" role="group" aria-label="Filter by brand"><button type="button" class="network-filter network-brand-filter active" data-brand="All" aria-pressed="true">All brands</button><button type="button" class="network-filter network-brand-filter" data-brand="TP-Link" aria-pressed="false">TP-Link</button><button type="button" class="network-filter network-brand-filter" data-brand="WAVLINK" aria-pressed="false">WAVLINK</button><button type="button" class="network-filter network-brand-filter" data-brand="Starlink" aria-pressed="false">Starlink</button><button type="button" class="network-filter network-brand-filter" data-brand="Xiaomi" aria-pressed="false">Xiaomi</button></div>`;
  function render() {
    const query = search.value.trim().toLowerCase();
    const visible = products.filter(p => (selectedCategory === 'All equipment' || p[2] === selectedCategory) && (selectedBrand === 'All' || p[0] === selectedBrand) && p.slice(0,4).join(' ').toLowerCase().includes(query));
    count.textContent = `${visible.length} products · ${visible.filter(p=>p[0]==='TP-Link').length} TP-Link · ${visible.filter(p=>p[0]==='WAVLINK').length} WAVLINK · ${visible.filter(p=>p[0]==='Starlink').length} Starlink · ${visible.filter(p=>p[0]==='Xiaomi').length} Xiaomi`;
    grid.innerHTML = visible.map(p => {
      const detailUrl = `product-specifications.html?kind=networking&id=${products.indexOf(p)}`;
      return `<article class="network-product-card product-card"><figure class="network-product-photo"><a class="product-photo-link" href="${detailUrl}" target="_blank" rel="noopener" aria-label="Open full specifications for ${safe(p[0]+' '+p[1])}"><div class="network-product-image"><img src="${safe(p[5])}" alt="${safe(p[0]+' '+p[1])}" loading="lazy"></div></a></figure><div class="network-product-info"><h3>${safe(p[0]+' '+p[1])}</h3><p class="network-product-speed">${safe(p[3])}</p><a class="network-buy-button product-spec-button" href="${detailUrl}" target="_blank" rel="noopener">ORDER NOW</a></div></article>`;
    }).join('');
    let empty = document.getElementById('no-network-results');
    if (!empty) {
      empty = document.createElement('p');
      empty.className = 'appliance-empty';
      empty.id = 'no-network-results';
      empty.textContent = 'No networking equipment matches your filters or search. Try another brand, category or keyword.';
      grid.after(empty);
    }
    grid.hidden = visible.length === 0;
    empty.hidden = visible.length > 0;
  }
  filters.addEventListener('click', event => {
    const categoryButton = event.target.closest('[data-category]');
    const brandButton = event.target.closest('[data-brand]');
    if (categoryButton) {
      selectedCategory = categoryButton.dataset.category;

      filters.querySelectorAll('[data-category]').forEach(button=>{const active=button===categoryButton;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});

    }
    if (brandButton) {
      selectedBrand = brandButton.dataset.brand;

      filters.querySelectorAll('[data-brand]').forEach(button=>{const active=button===brandButton;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});

    }
    render();
  });
  const urlParams = typeof URLSearchParams === 'function' && typeof location !== 'undefined' ? new URLSearchParams(location.search) : null;
  const initialQuery = urlParams ? (urlParams.get('q') || '').trim() : '';
  const initialCategory = urlParams ? (urlParams.get('category') || '').trim() : '';
  const initialBrand = urlParams ? (urlParams.get('brand') || '').trim() : '';
  if (initialQuery) search.value = initialQuery;
  if (initialCategory) {
    const matchedCat = categories.find(c => c.toLowerCase() === initialCategory.toLowerCase());
    if (matchedCat) {
      selectedCategory = matchedCat;
      filters.querySelectorAll('[data-category]').forEach(button => {
        const active = button.dataset.category === matchedCat;
        button.classList.toggle('active', active);
        button.setAttribute('aria-pressed', String(active));
      });
    }
  }
  if (initialBrand) {
    filters.querySelectorAll('[data-brand]').forEach(button => {
      const active = button.dataset.brand.toLowerCase() === initialBrand.toLowerCase();
      if (active) selectedBrand = button.dataset.brand;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }
  search.addEventListener('input',render);
  render();
})();
