const collections={
rainforest:{color:'#286548',wash:'#e7efdc',name:'Tropical Rainforest',items:[
{name:'The Power of One',type:'Documentary film & series project',location:'Colombia · Ecological restoration',description:'A story of one conservationist rebuilding a Colombian rainforest sanctuary. The planned series follows people restoring endangered ecosystems and the filmmakers sharing their work.',url:'https://powerofonefilm.com/series',image:'power.jpg',alt:'Photo highlight from The Power of One',credit:'The Power of One'},
{name:'Together for Water',type:'Community documentary project',location:'Ecuador · Water & community rights',description:'Afro-descendant and Indigenous youth in the Chocó Rainforest tell stories of their communities, their elders, and the collective defense of rivers and territory.',url:'https://www.together4water.com/',image:'water.jpg',alt:'Photo highlight from Together for Water',credit:'Together for Water / Roots & Routes IC'},
{name:'Films for the Forest',type:'Nonprofit film program',location:'Global · Forest conservation',description:'Rainforest Partnership’s international short-film collection brings together stories of forests, biodiversity, and the communities protecting them, using filmmaking to inspire conservation.',url:'https://www.filmsfortheforest.org/',image:'forest.jpg',alt:'Photo highlight from Films for the Forest',credit:'Understory / Colin Arisman, via Films for the Forest'}]},
ocean:{color:'#195c81',wash:'#e1eef4',name:'Aquatic',items:[
{name:'Meet the Ocean',type:'Conservation media nonprofit',location:'Ocean ecosystems · Science communication',description:'Through films, podcasts, and public events, Meet the Ocean connects audiences with marine science and conservation, helping inspire the next generation of ocean advocates.',url:'https://www.meettheocean.org/',image:'meet.jpg',alt:'Photo highlight from Meet the Ocean',credit:'Meet the Ocean'},
{name:'Oceanic Preservation Society',type:'Documentary & advocacy nonprofit',location:'Global · Wildlife & environmental protection',description:'The organization behind The Cove uses documentary filmmaking and visual storytelling to expose environmental threats and connect audiences with campaigns for change.',url:'https://opsociety.org/',image:'ops.jpg',alt:'Photo highlight from Oceanic Preservation Society',credit:'Oceanic Preservation Society'},
{name:'Oceanic Research Group',type:'Ocean education nonprofit',location:'Global · Marine life & education',description:'Educational films bring underwater life to students and audiences worldwide. Its programs include Jonathan Bird’s Blue World and the giant-screen film Secrets of the Sea.',url:'https://oceanicresearch.org/',image:'org.jpg',alt:'Photo highlight from Oceanic Research Group',credit:'Oceanic Research Group'}]},
desert:{color:'#925027',wash:'#f2e5cc',name:'Desert',items:[
{name:'Essential',type:'Nonprofit conservation film',location:'Oregon · High desert waterways',description:'Oregon Natural Desert Association follows the waterways that sustain life in Oregon’s high desert.',url:'https://onda.org/essential/',image:'essential.jpg',alt:'Illustrative landscape of Oregon’s high desert',credit:'Illustrative Oregon high-desert landscape / Bureau of Land Management'},
{name:'The Mojave Project',type:'Sponsored documentary & arts initiative',location:'Mojave Desert · Ecology, land & culture',description:'Kim Stringfellow uses short films, photography, and field reporting to explore how people live in and shape the Mojave Desert.',url:'https://mojaveproject.org/',image:'mojave.jpg',alt:'Illustrative Mojave Desert fieldwork photograph',credit:'Illustrative Mojave fieldwork / National Park Service'},
{name:'Exquisite Wasteland',type:'IDA-sponsored documentary project',location:'North American deserts · Biodiversity & land protection',description:'Scientists, artists, and advocates explore desert biodiversity and the threat of industrial development.',url:'https://www.documentary.org/project/exquisite-wasteland',image:'wasteland.jpg',alt:'Desert photo highlight for Exquisite Wasteland',credit:'Exquisite Wasteland / Backcountry Pictures'}]},
grassland:{
  name:'Grassland', color:'#3e5429', wash:'#eef1da',
  items:[
    {name:'American Prairie',type:'Conservation nonprofit',location:'Montana · Native prairie',
     url:"https://americanprairie.org/the-latest/wildagain/",
     description:"American Prairie co-produced Wild Again, a documentary set in Montana’s Missouri River Breaks.",
     image:"hero-grassland.webp",
     alt:"Grassland near the Alberta–Montana border",
     credit:"Qwexcxewq",
     photoSource:"https://commons.wikimedia.org/wiki/File:Sage_prairie_near_the_Alberta-Montana_border.jpg",
     photoLicense:"CC BY 4.0"},
    {"name": "Grassland Guardians", "type": "Documentary", "location": "Southern High Plains · Grassland stewardship", "description": "Meet people working to conserve the grasslands of the Southern High Plains.", "url": "https://www.pbs.org/video/grassland-guardians-ovhfgn/", "image": "card-bison.webp", "alt": "American bison herd grazing on open grassland", "credit": "Keith Weller, USDA ARS", "photoSource": "https://commons.wikimedia.org/wiki/File:Bison_herd.jpg", "photoLicense": "Public domain"},
    {"name": "Grasslands", "type": "Documentary", "location": "Canadian Prairies · Native grasslands", "description": "This documentary looks at the wildlife of Canada’s prairies and the people working to protect them.", "url": "https://www.291filmcompany.ca/grasslands-2014", "image": "card-tallgrass.webp", "alt": "Tallgrass prairie under an open sky", "credit": "Chris Light", "photoSource": "https://commons.wikimedia.org/wiki/File:Tallgrass_Prairie.jpg", "photoLicense": "CC BY-SA 4.0"}
  ]
},
savanna:{
  name:'Savanna', color:'#873f26', wash:'#f4e5d7',
  items:[
    {name:'WildlifeDirect',type:'Conservation media organization',location:'Kenya · Wildlife conservation',
     url:"https://wildlifedirect.org/wildlifedirect-tv/overview/",
     description:"WildlifeDirect’s Wildlife Warriors series follows Kenyan conservationists and the animals they protect.",
     image:"hero-savanna.webp",
     alt:"Open savanna in Serengeti National Park",
     credit:"Bjørn Christian Tørrissen",
     photoSource:"https://commons.wikimedia.org/wiki/File:Serengeti-Landscape-2012.JPG",
     photoLicense:"CC BY-SA 3.0"},
    {"name": "Lion: The Rise and Fall of the Marsh Pride", "type": "Documentary", "location": "Kenya · Lion conservation", "description": "Archival footage follows a Maasai Mara lion pride and the growing pressures on its habitat.", "url": "https://www.pbs.org/show/lion-rise-and-fall-marsh-pride/", "image": "card-lions.webp", "alt": "A male lion resting in Kenya’s Maasai Mara", "credit": "Smtunli", "photoSource": "https://commons.wikimedia.org/wiki/File:Male_lion_resting_Maasai_Mara_Kenya.jpg", "photoLicense": "CC BY-SA 4.0"},
    {"name": "Tusker: Brotherhood of Elephants", "type": "Documentary", "location": "Kenya · Elephant behavior", "description": "PBS Nature follows male elephants around Amboseli and Kilimanjaro, looking at how they form social bonds.", "url": "https://www.pbs.org/wnet/nature/about-tusker-brotherhood-of-elephants/34153/", "image": "card-elephants.webp", "alt": "Elephants in Amboseli, Kenya", "credit": "Action4ifaw", "photoSource": "https://commons.wikimedia.org/wiki/File:Elephants_in_Amboseli_Kenya.jpg", "photoLicense": "CC BY-SA 4.0"}
  ]
},
taiga:{
  name:'Taiga (Boreal Forest)', color:'#244763', wash:'#e4ebf2',
  items:[
    {name:'David Suzuki Foundation',type:'Conservation nonprofit',location:'Canada · Boreal forest protection',
     url:"https://davidsuzuki.org/project/boreal-forest/",
     description:"The foundation supports Indigenous-led conservation and advocates for boreal forest habitat.",
     image:"hero-taiga.webp",
     alt:"Boreal forest around a lake",
     credit:"TheTrueNorthStrongAndFree1",
     photoSource:"https://commons.wikimedia.org/wiki/File:Boreal_Forest_and_Lake.jpg",
     photoLicense:"CC BY-SA 4.0"},
    {name:'Restoring the Respectful Harvest',type:'Short film series',location:'Canada · Indigenous forest stewardship',
     url:"https://davidsuzuki.org/story/trailer-restoring-the-respectful-harvest/",
     description:"Indigenous speakers share how forest degradation affects their communities and how they care for the land.",
     image:"card-boreal-caribou.webp",
     alt:"A woodland caribou in Canada",
     credit:"ThartmannWiki",
     photoSource:"https://commons.wikimedia.org/wiki/File:Mountain-type_Woodland_Caribou.jpg",
     photoLicense:"CC BY-SA 4.0"},
    {"name": "Borealis", "type": "Documentary", "location": "Canada · Boreal forest ecology", "description": "Director Kevin McMahon explores how trees and other life in the boreal forest respond to fire, insects, and a changing climate.", "url": "https://www.nfb.ca/film/borealis/", "image": "card-canadian-taiga.webp", "alt": "A stretch of Canadian taiga", "credit": "Belissarius", "photoSource": "https://commons.wikimedia.org/wiki/File:Canadian_Taiga.jpg", "photoLicense": "CC BY-SA 3.0"}
  ]
},
temperate:{
  name:'Temperate Forest', color:'#376044', wash:'#e9efdb',
  items:[
    {name:'Save the Redwoods League',type:'Conservation nonprofit',location:'California · Redwood conservation',
     url:"https://www.savetheredwoods.org/explore/stories/new-documentary-reveals-secrets-of-california-redwoods/",
     description:"The league features a film about California’s redwoods and the scientists who study them.",
     image:"hero-temperate.webp",
     alt:"Coast redwoods in California",
     credit:"rbmoreno",
     photoSource:"https://commons.wikimedia.org/wiki/File:Redwood_forest.jpg",
     photoLicense:"CC BY-SA 4.0"},
    {"name": "Ancient Forest Alliance", "type": "Conservation nonprofit", "location": "British Columbia · Old-growth protection", "description": "A documentary introduces the alliance’s campaign to protect old-growth forests and support sustainable forestry.", "url": "https://ancientforestalliance.org/new-ancient-forest-alliance-documentary/", "image": "card-old-growth.webp", "alt": "Old-growth temperate rainforest on Vancouver Island", "credit": "Nwalters1976", "photoSource": "https://commons.wikimedia.org/wiki/File:Vancouver_Island_Old_Growth_Rainforest.jpg", "photoLicense": "CC BY-SA 4.0"},
    {"name": "Takayna", "type": "Short documentary", "location": "Tasmania · Temperate rainforest", "description": "A doctor and trail runner takes viewers into Tasmania’s takayna/Tarkine forest, where logging and mining threaten old-growth habitat.", "url": "https://www.patagonia.co.nz/blogs/stories/dispatches-from-the-edge-of-the-world", "image": "card-tarkine.webp", "alt": "A walking trail in Tasmania’s Tarkine", "credit": "Seeboundy", "photoSource": "https://commons.wikimedia.org/wiki/File:Tarkine_walks.JPG", "photoLicense": "CC BY-SA 3.0"}
  ]
},
tundra:{
  name:'Tundra', color:'#3b5372', wash:'#e8eef6',
  items:[
    {name:'Alaska Wilderness League',type:'Conservation nonprofit',location:'Alaska · Arctic refuge protection',
     url:"https://alaskawild.org/new-film-highlights-the-beauty-of-the-arctic-and-the-need-to-protect-it/",
     description:"The league helped bring The Arctic: Our Last Great Wilderness to audiences. The film explores Alaska’s Arctic National Wildlife Refuge.",
     image:"hero-tundra.webp",
     alt:"Alaskan tundra dotted with thaw lakes",
     credit:"Quintin Soloviev",
     photoSource:"https://commons.wikimedia.org/wiki/File:Alaska_tundra_and_thaw_lakes.jpg",
     photoLicense:"CC BY 4.0"},
    {"name": "Descent of the Refuge", "type": "Short documentary", "location": "Alaska · Brooks Range and coastal plain", "description": "Three friends ski through the Okpilak watershed and cross the Arctic Refuge coastal plain.", "url": "https://alaskawild.org/descent-of-the-refuge/", "image": "card-brooks-range.webp", "alt": "The Brooks Range and Arctic Refuge coastal plain from above", "credit": "Alaska Region U.S. Fish & Wildlife Service from Anchorage, United States", "photoSource": "https://commons.wikimedia.org/wiki/File:Aerial_view_of_coastal_plain_and_Brooks_Range._%2851357104717%29.jpg", "photoLicense": "Public domain"},
    {"name": "America’s Arctic: A Refuge Imperiled", "type": "Documentary", "location": "Alaska · Arctic refuge protection", "description": "Terra Mater Studios explores an Arctic refuge that supports caribou, polar bears, and migratory birds and faces pressure from oil drilling.", "url": "https://www.terramater.at/productions/americas-arctic-a-refuge-imperiled/", "image": "card-arctic-plain.webp", "alt": "The coastal plain of Alaska’s Arctic National Wildlife Refuge", "credit": "John and Karen Hollingsworth, U.S. Fish and Wildlife Service", "photoSource": "https://commons.wikimedia.org/wiki/File:Coastal_plain_Arctic_national_wildlife_refuge.jpg", "photoLicense": "Public domain"}
  ]
}
}

collections.ocean.items.push({
  name:'International Ocean Film Foundation', type:'Film festival & conservation organization',
  location:'San Francisco · Ocean stewardship',
  description:'Its festival brings together independent films about ocean life, coastal cultures, and marine conservation.',
  url:'https://intloceanfilmfest.org/'
});
const photos = {
  "rainforest": {
    "alt": "Tropical rainforest canopy in Guapi, Colombia",
    "credit": "Juandareina",
    "file": "https://commons.wikimedia.org/wiki/File:Selva_h%C3%BAmeda_tropical_de_Guapi.jpg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
  },
  "ocean": {
    "alt": "Fish swimming over a coral reef",
    "credit": "Jim E Maragos, U.S. Fish and Wildlife Service",
    "file": "https://commons.wikimedia.org/wiki/File:Colorful_underwater_landscape_of_a_coral_reef.jpg",
    "license": "Public domain",
    "licenseUrl": null
  },
  "desert": {
    "alt": "Saguaro cacti in the Sonoran Desert north of Phoenix",
    "credit": "Wars",
    "file": "https://commons.wikimedia.org/wiki/File:Sonoran_Desert_N_of_Phx_AZ_40951.JPG",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "grassland": {
    "alt": "Sage prairie near the Alberta–Montana border",
    "credit": "Qwexcxewq",
    "file": "https://commons.wikimedia.org/wiki/File:Sage_prairie_near_the_Alberta-Montana_border.jpg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
  },
  "savanna": {
    "alt": "Open savanna in Serengeti National Park",
    "credit": "Bjørn Christian Tørrissen",
    "file": "https://commons.wikimedia.org/wiki/File:Serengeti-Landscape-2012.JPG",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "temperate": {
    "alt": "Coast redwoods in a California forest",
    "credit": "rbmoreno",
    "file": "https://commons.wikimedia.org/wiki/File:Redwood_forest.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "taiga": {
    "alt": "A lake surrounded by boreal forest",
    "credit": "TheTrueNorthStrongAndFree1",
    "file": "https://commons.wikimedia.org/wiki/File:Boreal_Forest_and_Lake.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "tundra": {
    "alt": "Alaskan tundra dotted with thaw lakes",
    "credit": "Quintin Soloviev",
    "file": "https://commons.wikimedia.org/wiki/File:Alaska_tundra_and_thaw_lakes.jpg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
  }
};

const biomeOrder = ['rainforest','ocean','desert','grassland','savanna','temperate','taiga','tundra','mission'];
const nav = document.querySelector('nav');
const root = document.getElementById('collection');
nav.innerHTML = biomeOrder.map(key => `
  <button id="tab-${key}" role="tab" aria-controls="collection" data-tab="${key}">
    ${key === 'mission' ? '' : `<img src="assets/biome-${key}.png" alt="" width="49" height="42">`}
    <span>${collections[key]?.name || 'Mission'}</span>
  </button>`).join('');
const tabs = [...nav.querySelectorAll('button')];

function render(key) {
  if (!biomeOrder.includes(key)) key = 'rainforest';
  const data = collections[key];
  document.documentElement.dataset.theme = key;
  document.documentElement.style.setProperty('--accent', data?.color || '#294237');
  document.documentElement.style.setProperty('--wash', data?.wash || '#eef0ea');
  for (const tab of tabs) {
    const selected = tab.dataset.tab === key;
    tab.setAttribute('aria-selected', selected);
    tab.tabIndex = selected ? 0 : -1;
  }
  root.setAttribute('aria-labelledby', 'tab-' + key);
  const title = key === 'taiga' ? 'Taiga Collection' : data ? data.name + ' Collection' : 'Mission';
  document.title = title + ' — World in Film';
  if (key === 'mission') {
    root.innerHTML = `<section class="mission">
      <h1>Mission</h1>
      <p class="mission-lead">World in Film brings together documentaries and organizations working for environmental sustainability and human rights.</p>
      <p class="mission-note">Explore films across eight biomes and visit the projects’ official websites to watch or get involved.</p>
    </section>`;
    return;
  }
  root.innerHTML = `
    <section class="intro">
      <h1>${title}</h1>
      <figure class="biome-photo">
        <img src="assets/hero-${key}.webp" alt="${photos[key].alt}" width="1360" height="700" fetchpriority="high">
        <figcaption><a href="${photos[key].file}" target="_blank" rel="noopener noreferrer">Photo · ${photos[key].credit}</a> · ${photos[key].licenseUrl ? `<a href="${photos[key].licenseUrl}">${photos[key].license}</a>` : photos[key].license} · cropped for display</figcaption>
      </figure>
    </section>
    <section class="collection-body">
      <div class="collection-heading">
        <h2>Films &amp; Organizations</h2>
      </div>
      <div class="cards">${data.items.map(item => `
        <article class="card">
          ${item.image ? `<figure><img src="assets/${item.image}" alt="${item.alt}" loading="lazy"></figure>` : ''}
          <div class="card-content">
            <p class="type">${item.type}</p>
            <h3>${item.name}</h3>
            <p class="location">${item.location}</p>
            <p class="description">${item.description}</p>
            <a class="visit" href="${item.url}" target="_blank" rel="noopener noreferrer" aria-label="Explore ${item.name} (opens in a new tab)">Explore the project</a>
            ${item.credit ? `<p class="credit">Photo credit · ${item.photoSource ? `<a href="${item.photoSource}">${item.credit}</a> · ${item.photoLicense.startsWith('CC') ? `<a href="https://creativecommons.org/licenses/${item.photoLicense.startsWith('CC BY-SA') ? 'by-sa' : 'by'}/${item.photoLicense.split(' ').at(-1)}/">${item.photoLicense}</a>` : item.photoLicense} · illustrative crop` : item.credit}</p>` : ''}
          </div>
        </article>`).join('')}</div>
    </section>`;
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => { location.hash = tab.dataset.tab; });
  tab.addEventListener('keydown', event => {
    const destinations = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1
    };
    const next = destinations[event.key];
    if (!Number.isInteger(next)) return;
    event.preventDefault();
    tabs[next].focus();
    location.hash = tabs[next].dataset.tab;
  });
});

function renderLocation() {
  const key = location.hash.slice(1);
  render(key === 'aquatic' ? 'ocean' : key === 'tropical-rainforest' ? 'rainforest' : key);
}
window.addEventListener('hashchange', renderLocation);
renderLocation();
