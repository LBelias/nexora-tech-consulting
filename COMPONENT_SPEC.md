# Motion contract
Reveal: initial {opacity:0,y:12}, animate undefined, whileInView {opacity:1,y:0}, once, amount .2, duration .5, delay min(index,3)*.06, ease [.22,1,.36,1]. Reduced: initial false, animate {opacity:1,y:0}, duration 0.
Drawer: initial x 100%, animate x 0, exit x 100%, duration .18, primary ease, exit [.4,0,1,1].
Navbar, footer, cards, feedback: static. Links: color hover. Primary buttons and icon controls: background hover. Secondary buttons and fields: border hover. All micro transitions 180ms. Focus outline accent; disabled controls disabled natively. Sections use Reveal only.
