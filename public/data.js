const projects=[["BMSAFE","BMS Analog Front End Board","2025",["Re-engineered the Battery Management System (BMS) Analog Front End (AFE) to execute passive cell balancing, actively monitoring and dissipating excess cell voltage to ensure pack stability","Spearheaded a complete layout redesign, migrating from a restrictive M.2 form factor to a custom board-to-board connector configuration","Increased the total PCB surface area by 40%, enhancing thermal dissipation and improving field serviceability","Implemented best PCB design practice through differential routing for sensitive Iso-SPI channels, test pads for important nets, copper pour for power (onboard buck), GND vias, and teardrops on vias for increased manufacturability"]],["BOOST","5V - 28V Boost Converter","2025",["Selected TPS55340 IC through calculating switching current needed for our use case using TI’s documentation","Scraped TPS55340 data sheet to configure feedback, comp network, and frequency pins to achieve 28V output to 5V input in 28ms. Documenting results and calculations in teams Notion","Ran LTspice simulations to see and test transient startup/responses to load mimicking real use case, configuring output capacitors such that output voltage drops less than 5% when load switches on","Engineered breakout board for real life testing using Altium designer adding testpoints and LED indicators to aid in board bring-up","Implemented best layout principles through strategic placements of MLCCs minimizing hotloop and used Saturn PCB Toolkit to verify thermal capabilities","Verified components in BOM can handle switching velocity and current, choosing smaller package inductor and diode for ease of layout and selecting larger package capacitors to minimize DC-bias and higher current capacity"]],["ATTINY85PROGRAMMER","Arduino UNO R3-ATtiny85 Programming Shield","2026",["Designed a custom programming shield for the Arduino UNO R3 to program ATtiny85 microcontrollers."]],["LED_555","Heartbeat PCB","2026",["Engineered an educational LED-array PCB driven by an astable 555-timer circuit with variable frequency control","Mentored young students through the hardware lifecycle, providing hands-on instruction in fundamental circuit design and safe soldering practices for board assembly"]],["GARDENMONITORIOT","Garden Monitor PCB","2026",["Engineered a 4-layer, LiPo-powered IoT environmental monitor from schematic capture to PCB layout, integrating an ESP32-C3, an I2C SHT-40 air sensor, and an astable CMOS 555 timer for capacitive soil moisture sensing","Designed a custom capacitive probe utilizing specific polygon pours and keepouts to maximize fringing electric fields, ensuring high-sensitivity moisture detection while minimizing parasitic capacitance","Developed a discrete power-path management circuit utilizing a P-Channel MOSFET and Schottky diode to enable seamless load-sharing and safe, concurrent LiPo battery charging via a TP4056B IC.","Implemented rigorous PCB layout best practices, including strategic decoupling capacitor placement, antenna keepouts on the board edge, 90-ohm differential routing for USB 2.0, power trace widening, via stitching, teardrops, and thermal reliefs for large ICs"]],["BATMONITOR","AA & AAA Battery Health Checker","2026",["Engineered a custom PCB utilizing an ATtiny85 MCU to evaluate battery health by calculating internal resistance, achieved through open-circuit and MOSFET-switched load voltage measurements","Designed a compact, ergonomic board layout featuring integrated mounting points, tactile user input, and a clear LED diagnostic feedback system"]],["HORNDRIVER","STM32 Piezo Car Horn Driver","2025",["Engineering an STM32-based piezo car horn driver utilizing a flyback converter and a discrete MOSFET full-bridge","Designing the control circuitry and power stage for high-efficiency sound generation and robust power delivery"]],["SolarCellSoldering","Solar Cell Work","2025",["Developed a highly reliable mounting technique utilizing 0-ohm resistors and precisely calibrated hot-air rework parameters (high heat, low airflow velocity, and a specific incidence angle)","Characterized solar panel performance utilizing a digital multimeter and decade box to measure baseline open-circuit voltage and short-circuit current.","Swept load resistance to gather high-resolution voltage data in ~0.1V increments, ensuring high-fidelity data sets for Maximum Power Point Tracking (MPPT) calculations","Generated I-V curves and calculated the Maximum Power Point (MPP), aggregating all raw data and performance metrics into a centralized spreadsheet for ongoing electrical analysis"]],["NFC_BUISNESSCARD","NFC PCB Business Card","2025",["Designed an NFC based PCB business card utilizing a trace antenna to seamlessly transmit contact data to mobile devices","Leveraged parasitic energy harvesting to power the circuit entirely from the interrogating device's RF field, completely eliminating the need for an onboard battery"]]], photos=[["IMG_2953_comp","Juvenile red-tailed hawk","University of Waterloo, ON","f/7.1 • 1/1600 sec • ISO 400"],["IMG_9506_comp","Black-capped chickadee","Inglewood Bird Sanctuary, Calgary, AB","f/6.3 • 1/160 sec • ISO 400"],["ZackC-Bald-Eagle.jpg","Bald eagle","Calgary, AB","f/8 • 1/2000 sec • ISO 320"],["IMG_8456","Flowering Almond","Citadel, Calgary, AB","f/9 • 1/500 sec • ISO-100"],["IMG_8872","Sticky Purple Geranium","Citadel, Calgary, AB","f/5.6 • 1/800 sec • ISO-200"],["IMG_9016","Forget-Me-Nots","Citadel, Calgary, AB","f/7.1 • 1/1000 sec • ISO-100"],["IMG_9027","White Blue Flax","Citadel, Calgary, AB","f/7.1 • 1/1600 sec • ISO-200"],["IMG_9076","Alfalfa","Citadel, Calgary, AB","f/7.1 • 1/250 sec • ISO-100"],["IMG_9135","Blanketflower","Citadel, Calgary, AB","f/7.1 • 1/400 sec • ISO-100"],["IMG_9187","Showy Locoweed","Citadel, Calgary, AB","f/8 • 1/200 sec • ISO-100"],["IMG_9206","Cinquefoil","Citadel, Calgary, AB","f/8 • 1/250 sec • ISO-100"],["IMG_9208","Wild Rose","Citadel, Calgary, AB","f/8 • 1/500 sec • ISO-200"],["IMG_9223","Bladder Campion","Citadel, Calgary, AB","f/6.3 • 1/250 sec • ISO-400"]];
const birdPhotos=photos.slice(0,3).concat([
 [
  "IMG_0025_comp.jpg",
  "Duck at the reed bed",
  "",
  "",
  1024,
  665
 ],
 [
  "IMG_0057_comp.jpg",
  "Songbird among fallen branches",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_0078_comp.jpg",
  "Woodpecker in the shade",
  "",
  "",
  1024,
  779
 ],
 [
  "IMG_0107_comp.jpg",
  "A perch above the meadow",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_0170_comp.jpg",
  "Cormorant on a log",
  "",
  "",
  1024,
  645
 ],
 [
  "IMG_0195_comp.jpg",
  "Yellow songbird in a forked branch",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_0230_comp.jpg",
  "Mallards resting together",
  "",
  "",
  1024,
  731
 ],
 [
  "IMG_0470_comp.jpg",
  "Songbird among berries",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_1303_comp.jpg",
  "Snowy owl",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_1594_comp.jpg",
  "High above the treetops",
  "",
  "",
  1024,
  835
 ],
 [
  "IMG_2063_comp.jpg",
  "Chickadee in the leaves",
  "",
  "",
  1024,
  819
 ],
 [
  "IMG_2065_comp.jpg",
  "Chickadee in profile",
  "",
  "",
  1024,
  662
 ],
 [
  "IMG_2146_comp.jpg",
  "Hawk on a bare branch",
  "",
  "",
  1024,
  696
 ],
 [
  "IMG_2147_comp.jpg",
  "Hawk above the pines",
  "",
  "",
  1023,
  615
 ],
 [
  "IMG_2198_comp.jpg",
  "Yellow songbird among autumn leaves",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_2265_comp.jpg",
  "Banded tail in the canopy",
  "",
  "",
  1024,
  721
 ],
 [
  "IMG_2351_comp.jpg",
  "Hawk beside a tree trunk",
  "",
  "",
  1002,
  1024
 ],
 [
  "IMG_2371_comp.jpg",
  "A perch above the canopy",
  "",
  "",
  1024,
  767
 ],
 [
  "IMG_2417_comp.jpg",
  "Yellow against blue",
  "",
  "",
  1024,
  768
 ],
 [
  "IMG_2438_comp.jpg",
  "Two birds in flight",
  "",
  "",
  1024,
  659
 ],
 [
  "IMG_2443_comp.jpg",
  "Osprey overhead",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_2454_comp.jpg",
  "Sheltered in the tree fork",
  "",
  "",
  826,
  1024
 ],
 [
  "IMG_2498_comp.jpg",
  "In the crook of a branch",
  "",
  "",
  1023,
  544
 ],
 [
  "IMG_2510_comp.jpg",
  "Beneath the leaves",
  "",
  "",
  1024,
  817
 ],
 [
  "IMG_2574_comp.jpg",
  "Hawk on a fence post",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_2630_comp.jpg",
  "Wings tucked in flight",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_2639_comp.jpg",
  "A landing in black and white",
  "",
  "",
  1024,
  767
 ],
 [
  "IMG_2713_comp.jpg",
  "Black-capped chickadee",
  "",
  "",
  1024,
  778
 ],
 [
  "IMG_2793_comp.jpg",
  "Heron against autumn foliage",
  "",
  "",
  1024,
  778
 ],
 [
  "IMG_2799_comp.jpg",
  "White wings over the water",
  "",
  "",
  1024,
  684
 ],
 [
  "IMG_2929_comp.jpg",
  "Hawk on a utility pole",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_2950-alt_comp.jpg",
  "Wings spread on the rooftop",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_2963-alt_comp.jpg",
  "Hawk on the roofline",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_2963_comp.jpg",
  "Hawk on the roofline, second edit",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_2992_comp.jpg",
  "Hawk above the eaves",
  "",
  "",
  1024,
  514
 ],
 [
  "IMG_3107-2_comp.jpg",
  "Northern cardinal in the leaves",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_3107_comp.jpg",
  "Northern cardinal, second edit",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_3108_comp.jpg",
  "Cardinal reaching for berries",
  "",
  "",
  1023,
  731
 ],
 [
  "IMG_3171_comp.jpg",
  "Hawk among autumn leaves",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_3232_comp.jpg",
  "Owl in the evergreens",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_3234_comp.jpg",
  "Owl behind pine branches",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_3251_comp.jpg",
  "A distant perch",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_3274_comp.jpg",
  "Hawk soaring overhead",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_3305_comp.jpg",
  "Cardinal in the thicket",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_3727_comp.jpg",
  "Wings beside a bare tree",
  "",
  "",
  1024,
  902
 ],
 [
  "IMG_3728_comp.jpg",
  "Approaching the branch",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_3729_comp.jpg",
  "Wings outstretched",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_3730_comp.jpg",
  "Touchdown",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_3780_comp.jpg",
  "A catch on the water",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_3932_comp.jpg",
  "Osprey in flight",
  "",
  "",
  1024,
  699
 ],
 [
  "IMG_3935_comp.jpg",
  "Osprey banking",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_3994_comp.jpg",
  "Duckling along the shore",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_4497_comp.jpg",
  "A perch in the open",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_4525_comp.jpg",
  "Red-winged blackbird",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_4570_comp.jpg",
  "Songbird among red berries",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_4587_comp.jpg",
  "Bald eagle in flight",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_4653_comp.jpg",
  "Osprey above the riverbank",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_9033_comp.jpg",
  "Songbird in deep shade",
  "",
  "",
  1024,
  584
 ],
 [
  "IMG_9234_comp.jpg",
  "Among the willow leaves",
  "",
  "",
  1024,
  774
 ],
 [
  "IMG_9397_comp.jpg",
  "Yellow songbird in the canopy",
  "",
  "",
  1024,
  633
 ],
 [
  "IMG_9447_comp.jpg",
  "Perched among cattails",
  "",
  "",
  1024,
  684
 ],
 [
  "IMG_9465_comp.jpg",
  "Duckling on rippling water",
  "",
  "",
  1024,
  628
 ],
 [
  "IMG_9480_comp.jpg",
  "Shorebird on driftwood",
  "",
  "",
  1024,
  757
 ],
 [
  "IMG_9486_comp.jpg",
  "Woodpecker on a tree trunk",
  "",
  "",
  1024,
  939
 ],
 [
  "IMG_9500_comp.jpg",
  "Waxwing with a berry",
  "",
  "",
  1024,
  778
 ],
 [
  "IMG_9520_comp.jpg",
  "Songbird in the understory",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_9549_comp.jpg",
  "A splash on the pond",
  "",
  "",
  1023,
  693
 ],
 [
  "IMG_9555_comp.jpg",
  "Ducks on a floating platform",
  "",
  "",
  1024,
  667
 ],
 [
  "IMG_9571_comp.jpg",
  "Woodpecker among branches",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_9621_comp.jpg",
  "At the nest box",
  "",
  "",
  1024,
  809
 ],
 [
  "IMG_9745_comp.jpg",
  "Young bird in the branches",
  "",
  "",
  1024,
  1024
 ],
 [
  "IMG_9751_comp.jpg",
  "Young bird in the shade",
  "",
  "",
  1024,
  682
 ],
 [
  "IMG_9841_comp.jpg",
  "Above the highest leaves",
  "",
  "",
  1024,
  668
 ],
 [
  "IMG_9986_comp.jpg",
  "Songbird against blue sky",
  "",
  "",
  1024,
  682
 ],
 [
  "_T9A3760_comp.jpg",
  "Bald eagle in a bare tree",
  "",
  "",
  1024,
  682
 ]
]);
const flowerPhotos=photos.slice(3);
