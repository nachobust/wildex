// Sample species list: West USA (starter set, not a complete checklist).
// Swap or extend this file to change the album. Each entry:
//   id     – stable key (never change it once people have stamps saved)
//   name   – common name
//   sci    – scientific name
//   group  – mammal | bird | herp | fish | invert
//   rarity – common | uncommon | rare  (sets the stamp's value)
//   states – two-letter codes where it can be seen in the West
//   fact   – one short line shown on the stamp's card
window.ALBUM = {
  title: "West USA",
  states: ["WA","OR","CA","NV","ID","MT","WY","UT","CO","AZ","NM"],
  animals: [
    // Mammals
    {id:"grizzly-bear", name:"Grizzly bear", sci:"Ursus arctos horribilis", group:"mammal", rarity:"rare", states:["MT","WY","ID","WA"], fact:"Recognised by the muscular hump over its shoulders, which powers its digging."},
    {id:"black-bear", name:"American black bear", sci:"Ursus americanus", group:"mammal", rarity:"uncommon", states:["WA","OR","CA","NV","ID","MT","WY","UT","CO","AZ","NM"], fact:"Despite the name, many western black bears are brown, cinnamon or blond."},
    {id:"mountain-lion", name:"Mountain lion", sci:"Puma concolor", group:"mammal", rarity:"rare", states:["WA","OR","CA","NV","ID","MT","WY","UT","CO","AZ","NM"], fact:"Also called cougar or puma; it cannot roar, but it can purr."},
    {id:"gray-wolf", name:"Gray wolf", sci:"Canis lupus", group:"mammal", rarity:"rare", states:["MT","WY","ID","WA","OR","CA","CO"], fact:"Reintroduced to Yellowstone in 1995 after decades of absence."},
    {id:"coyote", name:"Coyote", sci:"Canis latrans", group:"mammal", rarity:"common", states:["WA","OR","CA","NV","ID","MT","WY","UT","CO","AZ","NM"], fact:"Thrives everywhere from deserts to downtown Los Angeles."},
    {id:"bison", name:"American bison", sci:"Bison bison", group:"mammal", rarity:"uncommon", states:["WY","MT","UT"], fact:"The national mammal of the United States, and its heaviest land animal."},
    {id:"elk", name:"Elk", sci:"Cervus canadensis", group:"mammal", rarity:"common", states:["WA","OR","CA","NV","ID","MT","WY","UT","CO","AZ","NM"], fact:"Bulls 'bugle' in autumn with a high whistle that carries for miles."},
    {id:"mule-deer", name:"Mule deer", sci:"Odocoileus hemionus", group:"mammal", rarity:"common", states:["WA","OR","CA","NV","ID","MT","WY","UT","CO","AZ","NM"], fact:"Named for its large, mule-like ears; it bounds on all four feet at once."},
    {id:"pronghorn", name:"Pronghorn", sci:"Antilocapra americana", group:"mammal", rarity:"uncommon", states:["OR","CA","NV","ID","MT","WY","UT","CO","AZ","NM"], fact:"The fastest land mammal in North America, able to top 50 mph."},
    {id:"bighorn-sheep", name:"Bighorn sheep", sci:"Ovis canadensis", group:"mammal", rarity:"uncommon", states:["WA","OR","CA","NV","ID","MT","WY","UT","CO","AZ","NM"], fact:"A ram's curled horns can weigh as much as the rest of its skeleton."},
    {id:"mountain-goat", name:"Mountain goat", sci:"Oreamnos americanus", group:"mammal", rarity:"uncommon", states:["WA","ID","MT","WY","CO","UT"], fact:"Not a true goat; split hooves with grippy pads let it climb near-vertical rock."},
    {id:"moose", name:"Moose", sci:"Alces alces", group:"mammal", rarity:"uncommon", states:["WA","ID","MT","WY","UT","CO"], fact:"The largest member of the deer family, and a strong swimmer."},
    {id:"pika", name:"American pika", sci:"Ochotona princeps", group:"mammal", rarity:"uncommon", states:["WA","OR","CA","NV","ID","MT","WY","UT","CO","NM"], fact:"A tiny cousin of rabbits that dries 'haypiles' of plants for winter."},
    {id:"bobcat", name:"Bobcat", sci:"Lynx rufus", group:"mammal", rarity:"uncommon", states:["WA","OR","CA","NV","ID","MT","WY","UT","CO","AZ","NM"], fact:"Named for its short, 'bobbed' tail."},
    {id:"jackrabbit", name:"Black-tailed jackrabbit", sci:"Lepus californicus", group:"mammal", rarity:"common", states:["WA","OR","CA","NV","ID","WY","UT","CO","AZ","NM"], fact:"Its huge ears shed heat, helping it stay cool in the desert."},
    {id:"javelina", name:"Javelina", sci:"Pecari tajacu", group:"mammal", rarity:"common", states:["AZ","NM"], fact:"Looks like a pig but belongs to a separate family, the peccaries."},
    {id:"ringtail", name:"Ringtail", sci:"Bassariscus astutus", group:"mammal", rarity:"rare", states:["OR","CA","NV","UT","CO","AZ","NM"], fact:"Arizona's state mammal, a nimble night climber related to raccoons."},
    {id:"sea-otter", name:"Sea otter", sci:"Enhydra lutris", group:"mammal", rarity:"uncommon", states:["CA","WA"], fact:"Has the densest fur of any animal and uses rocks to crack open shellfish."},
    {id:"sea-lion", name:"California sea lion", sci:"Zalophus californianus", group:"mammal", rarity:"common", states:["CA","OR","WA"], fact:"Unlike seals, it can turn its rear flippers forward to walk on land."},
    {id:"gray-whale", name:"Gray whale", sci:"Eschrichtius robustus", group:"mammal", rarity:"uncommon", states:["CA","OR","WA"], fact:"Makes one of the longest migrations of any mammal, along the whole Pacific coast."},

    // Birds
    {id:"bald-eagle", name:"Bald eagle", sci:"Haliaeetus leucocephalus", group:"bird", rarity:"uncommon", states:["WA","OR","CA","NV","ID","MT","WY","UT","CO","AZ","NM"], fact:"The national bird; it builds some of the largest nests of any bird."},
    {id:"golden-eagle", name:"Golden eagle", sci:"Aquila chrysaetos", group:"bird", rarity:"uncommon", states:["WA","OR","CA","NV","ID","MT","WY","UT","CO","AZ","NM"], fact:"Named for the golden feathers on the back of its head and neck."},
    {id:"condor", name:"California condor", sci:"Gymnogyps californianus", group:"bird", rarity:"rare", states:["CA","AZ","UT"], fact:"Only 27 were left in 1987; with a wingspan near 10 feet, it is North America's largest land bird."},
    {id:"roadrunner", name:"Greater roadrunner", sci:"Geococcyx californianus", group:"bird", rarity:"uncommon", states:["CA","NV","UT","CO","AZ","NM"], fact:"A ground-running cuckoo that can catch and eat rattlesnakes."},
    {id:"stellers-jay", name:"Steller's jay", sci:"Cyanocitta stelleri", group:"bird", rarity:"common", states:["WA","OR","CA","NV","ID","MT","WY","UT","CO","AZ","NM"], fact:"A crested blue-and-black jay of conifer forests and campgrounds."},
    {id:"meadowlark", name:"Western meadowlark", sci:"Sturnella neglecta", group:"bird", rarity:"common", states:["WA","OR","CA","NV","ID","MT","WY","UT","CO","AZ","NM"], fact:"State bird of Oregon, Montana and Wyoming, known for its flute-like song."},
    {id:"annas-hummingbird", name:"Anna's hummingbird", sci:"Calypte anna", group:"bird", rarity:"common", states:["WA","OR","CA","NV","AZ"], fact:"Males flash a rose-pink throat and dive at high speed in courtship."},
    {id:"sage-grouse", name:"Greater sage-grouse", sci:"Centrocercus urophasianus", group:"bird", rarity:"rare", states:["WA","OR","CA","NV","ID","MT","WY","UT","CO"], fact:"Males gather on 'leks' at dawn, puffing out air sacs on their chests."},
    {id:"burrowing-owl", name:"Burrowing owl", sci:"Athene cunicularia", group:"bird", rarity:"uncommon", states:["WA","OR","CA","NV","ID","MT","WY","UT","CO","AZ","NM"], fact:"A long-legged owl that nests underground, often in old squirrel burrows."},
    {id:"great-horned-owl", name:"Great horned owl", sci:"Bubo virginianus", group:"bird", rarity:"common", states:["WA","OR","CA","NV","ID","MT","WY","UT","CO","AZ","NM"], fact:"Its 'horns' are just tufts of feathers, not ears."},
    {id:"california-quail", name:"California quail", sci:"Callipepla californica", group:"bird", rarity:"common", states:["WA","OR","CA","NV","ID","UT"], fact:"California's state bird, with a comma-shaped plume on its forehead."},
    {id:"gambels-quail", name:"Gambel's quail", sci:"Callipepla gambelii", group:"bird", rarity:"common", states:["CA","NV","UT","CO","AZ","NM"], fact:"Desert coveys scurry under brush rather than fly."},
    {id:"acorn-woodpecker", name:"Acorn woodpecker", sci:"Melanerpes formicivorus", group:"bird", rarity:"common", states:["OR","CA","AZ","NM"], fact:"Families store thousands of acorns in holes drilled into a single 'granary' tree."},
    {id:"mountain-bluebird", name:"Mountain bluebird", sci:"Sialia currucoides", group:"bird", rarity:"common", states:["WA","OR","CA","NV","ID","MT","WY","UT","CO","AZ","NM"], fact:"State bird of Idaho and Nevada; males are entirely sky blue."},
    {id:"western-tanager", name:"Western tanager", sci:"Piranga ludoviciana", group:"bird", rarity:"uncommon", states:["WA","OR","CA","NV","ID","MT","WY","UT","CO","AZ","NM"], fact:"Its red face comes from pigments in the insects it eats."},
    {id:"magpie", name:"Black-billed magpie", sci:"Pica hudsonia", group:"bird", rarity:"common", states:["WA","OR","CA","NV","ID","MT","WY","UT","CO","NM"], fact:"A long-tailed, noisy relative of crows and jays."},
    {id:"cactus-wren", name:"Cactus wren", sci:"Campylorhynchus brunneicapillus", group:"bird", rarity:"common", states:["CA","NV","AZ","NM"], fact:"Arizona's state bird, nesting safely among cholla spines."},
    {id:"tufted-puffin", name:"Tufted puffin", sci:"Fratercula cirrhata", group:"bird", rarity:"rare", states:["WA","OR","CA"], fact:"Grows golden head plumes and a bright orange bill each breeding season."},
    {id:"brown-pelican", name:"Brown pelican", sci:"Pelecanus occidentalis", group:"bird", rarity:"common", states:["CA","OR","WA"], fact:"Plunge-dives from the air to scoop fish into its throat pouch."},

    // Reptiles & amphibians
    {id:"gila-monster", name:"Gila monster", sci:"Heloderma suspectum", group:"herp", rarity:"rare", states:["CA","NV","UT","AZ","NM"], fact:"One of very few venomous lizards; it may spend 90% of its life underground."},
    {id:"diamondback", name:"Western diamondback rattlesnake", sci:"Crotalus atrox", group:"herp", rarity:"uncommon", states:["CA","AZ","NM"], fact:"Its black-and-white banded tail gives it the nickname 'coon tail'."},
    {id:"desert-tortoise", name:"Desert tortoise", sci:"Gopherus agassizii", group:"herp", rarity:"rare", states:["CA","NV","UT","AZ"], fact:"Can live 50 years or more and spends most of the year in burrows."},
    {id:"horned-lizard", name:"Desert horned lizard", sci:"Phrynosoma platyrhinos", group:"herp", rarity:"uncommon", states:["OR","CA","NV","ID","UT","AZ"], fact:"Flattens itself into the sand to vanish against the ground."},
    {id:"chuckwalla", name:"Chuckwalla", sci:"Sauromalus ater", group:"herp", rarity:"uncommon", states:["CA","NV","UT","AZ"], fact:"Wedges into rock cracks and puffs up so predators can't pull it out."},
    {id:"fence-lizard", name:"Western fence lizard", sci:"Sceloporus occidentalis", group:"herp", rarity:"common", states:["WA","OR","CA","NV","ID","UT"], fact:"Nicknamed 'blue-belly' for the bright patches males show off with push-ups."},
    {id:"rough-skinned-newt", name:"Rough-skinned newt", sci:"Taricha granulosa", group:"herp", rarity:"common", states:["WA","OR","CA"], fact:"Its skin carries a powerful toxin; look, but don't handle it."},
    {id:"chorus-frog", name:"Pacific chorus frog", sci:"Pseudacris regilla", group:"herp", rarity:"common", states:["WA","OR","CA","NV","ID","MT"], fact:"Its 'ribbit' is the classic frog call used in countless films."},
    {id:"pond-turtle", name:"Western pond turtle", sci:"Actinemys marmorata", group:"herp", rarity:"rare", states:["WA","OR","CA","NV"], fact:"The only native freshwater turtle across much of the Pacific coast."},

    // Fish
    {id:"chinook-salmon", name:"Chinook salmon", sci:"Oncorhynchus tshawytscha", group:"fish", rarity:"uncommon", states:["WA","OR","CA","ID"], fact:"The largest Pacific salmon, returning hundreds of miles upriver to spawn."},
    {id:"cutthroat-trout", name:"Cutthroat trout", sci:"Oncorhynchus clarkii", group:"fish", rarity:"uncommon", states:["WA","OR","CA","NV","ID","MT","WY","UT","CO","NM"], fact:"Named for the red-orange slash under its jaw."},
    {id:"rainbow-trout", name:"Rainbow trout", sci:"Oncorhynchus mykiss", group:"fish", rarity:"common", states:["WA","OR","CA","NV","ID","MT","WY","UT","CO","AZ","NM"], fact:"Sea-run rainbow trout are called steelhead."},
    {id:"garibaldi", name:"Garibaldi", sci:"Hypsypops rubicundus", group:"fish", rarity:"common", states:["CA"], fact:"California's bright-orange state marine fish, often seen around kelp forests."},
    {id:"devils-hole-pupfish", name:"Devils Hole pupfish", sci:"Cyprinodon diabolis", group:"fish", rarity:"rare", states:["NV"], fact:"Lives in a single water-filled cave pool, one of the smallest ranges of any vertebrate."},

    // Insects & other invertebrates
    {id:"monarch", name:"Monarch butterfly", sci:"Danaus plexippus", group:"invert", rarity:"uncommon", states:["WA","OR","CA","NV","ID","MT","WY","UT","CO","AZ","NM"], fact:"Western monarchs cluster by the thousands in coastal California groves each winter."},
    {id:"tarantula-hawk", name:"Tarantula hawk", sci:"Pepsis spp.", group:"invert", rarity:"uncommon", states:["CA","NV","UT","AZ","NM"], fact:"A giant wasp that hunts tarantulas; New Mexico's state insect."},
    {id:"desert-tarantula", name:"Desert tarantula", sci:"Aphonopelma chalcodes", group:"invert", rarity:"uncommon", states:["CA","AZ","NM"], fact:"Gentle and slow; males wander in search of mates in late summer."},
    {id:"banana-slug", name:"Pacific banana slug", sci:"Ariolimax columbianus", group:"invert", rarity:"common", states:["WA","OR","CA"], fact:"Can grow to around 9 inches long on damp coastal forest floors."},
    {id:"dungeness-crab", name:"Dungeness crab", sci:"Metacarcinus magister", group:"invert", rarity:"common", states:["WA","OR","CA"], fact:"Named after the town of Dungeness, Washington."},
    {id:"ochre-sea-star", name:"Ochre sea star", sci:"Pisaster ochraceus", group:"invert", rarity:"common", states:["WA","OR","CA"], fact:"Comes in orange or purple and pries open mussels with its tube feet."}
  ]
};
