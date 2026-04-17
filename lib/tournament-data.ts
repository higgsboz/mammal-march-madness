// March Mammal Madness Tournament Data
// Based on https://libguides.asu.edu/MarchMammalMadness

export interface Animal {
  id: string
  name: string
  seed: number
  scientificName: string
  habitat: string
  weight: string // e.g., "150-200 kg"
  description: string
}

export interface Matchup {
  id: string
  round: number
  region: string
  animal1Id: string
  animal2Id: string
  winnerId?: string
}

export type Region = 'Tundra' | 'Savanna' | 'Rainforest' | 'Ocean'

export const ROUNDS = {
  ROUND_OF_64: 1,
  ROUND_OF_32: 2,
  SWEET_16: 3,
  ELITE_8: 4,
  FINAL_4: 5,
  CHAMPIONSHIP: 6,
}

// 64 Animals organized by region (16 per region)
export const animals: Animal[] = [
  // TUNDRA REGION (Seeds 1-16)
  { id: 'tundra-1', name: 'Polar Bear', seed: 1, scientificName: 'Ursus maritimus', habitat: 'Arctic', weight: '350-700 kg', description: 'Apex predator of the Arctic' },
  { id: 'tundra-2', name: 'Walrus', seed: 2, scientificName: 'Odobenus rosmarus', habitat: 'Arctic Ocean', weight: '800-1700 kg', description: 'Massive tusked marine mammal' },
  { id: 'tundra-3', name: 'Arctic Wolf', seed: 3, scientificName: 'Canis lupus arctos', habitat: 'Arctic', weight: '45-80 kg', description: 'Pack hunter of the frozen north' },
  { id: 'tundra-4', name: 'Musk Ox', seed: 4, scientificName: 'Ovibos moschatus', habitat: 'Arctic Tundra', weight: '180-410 kg', description: 'Shaggy Arctic herbivore' },
  { id: 'tundra-5', name: 'Wolverine', seed: 5, scientificName: 'Gulo gulo', habitat: 'Boreal Forest', weight: '9-25 kg', description: 'Fierce and fearless predator' },
  { id: 'tundra-6', name: 'Arctic Fox', seed: 6, scientificName: 'Vulpes lagopus', habitat: 'Arctic Tundra', weight: '3-8 kg', description: 'Adaptable Arctic survivor' },
  { id: 'tundra-7', name: 'Snowy Owl', seed: 7, scientificName: 'Bubo scandiacus', habitat: 'Arctic Tundra', weight: '1.6-3 kg', description: 'Silent Arctic hunter' },
  { id: 'tundra-8', name: 'Caribou', seed: 8, scientificName: 'Rangifer tarandus', habitat: 'Arctic Tundra', weight: '80-240 kg', description: 'Migratory Arctic ungulate' },
  { id: 'tundra-9', name: 'Beluga Whale', seed: 9, scientificName: 'Delphinapterus leucas', habitat: 'Arctic Ocean', weight: '1000-1600 kg', description: 'White Arctic whale' },
  { id: 'tundra-10', name: 'Narwhal', seed: 10, scientificName: 'Monodon monoceros', habitat: 'Arctic Ocean', weight: '800-1600 kg', description: 'Unicorn of the sea' },
  { id: 'tundra-11', name: 'Ermine', seed: 11, scientificName: 'Mustela erminea', habitat: 'Tundra', weight: '0.1-0.3 kg', description: 'Small but fierce hunter' },
  { id: 'tundra-12', name: 'Lemming', seed: 12, scientificName: 'Lemmus lemmus', habitat: 'Arctic Tundra', weight: '0.03-0.11 kg', description: 'Small Arctic rodent' },
  { id: 'tundra-13', name: 'Arctic Hare', seed: 13, scientificName: 'Lepus arcticus', habitat: 'Arctic Tundra', weight: '4-7 kg', description: 'Fast Arctic herbivore' },
  { id: 'tundra-14', name: 'Ptarmigan', seed: 14, scientificName: 'Lagopus muta', habitat: 'Arctic Tundra', weight: '0.4-0.9 kg', description: 'Camouflaged Arctic bird' },
  { id: 'tundra-15', name: 'Ringed Seal', seed: 15, scientificName: 'Pusa hispida', habitat: 'Arctic Ocean', weight: '50-100 kg', description: 'Small Arctic seal' },
  { id: 'tundra-16', name: 'Hooded Seal', seed: 16, scientificName: 'Cystophora cristata', habitat: 'Arctic Ocean', weight: '145-300 kg', description: 'Inflatable nose seal' },

  // SAVANNA REGION (Seeds 1-16)
  { id: 'savanna-1', name: 'African Lion', seed: 1, scientificName: 'Panthera leo', habitat: 'African Savanna', weight: '120-250 kg', description: 'King of the savanna' },
  { id: 'savanna-2', name: 'African Elephant', seed: 2, scientificName: 'Loxodonta africana', habitat: 'African Savanna', weight: '4000-7000 kg', description: 'Largest land mammal' },
  { id: 'savanna-3', name: 'Cape Buffalo', seed: 3, scientificName: 'Syncerus caffer', habitat: 'African Savanna', weight: '500-900 kg', description: 'Dangerous herbivore' },
  { id: 'savanna-4', name: 'Spotted Hyena', seed: 4, scientificName: 'Crocuta crocuta', habitat: 'African Savanna', weight: '40-90 kg', description: 'Powerful scavenger and hunter' },
  { id: 'savanna-5', name: 'Leopard', seed: 5, scientificName: 'Panthera pardus', habitat: 'African Savanna', weight: '30-90 kg', description: 'Stealthy tree climber' },
  { id: 'savanna-6', name: 'Cheetah', seed: 6, scientificName: 'Acinonyx jubatus', habitat: 'African Savanna', weight: '35-72 kg', description: 'Fastest land animal' },
  { id: 'savanna-7', name: 'Hippopotamus', seed: 7, scientificName: 'Hippopotamus amphibius', habitat: 'African Rivers', weight: '1500-4000 kg', description: 'Aggressive river giant' },
  { id: 'savanna-8', name: 'Rhinoceros', seed: 8, scientificName: 'Diceros bicornis', habitat: 'African Savanna', weight: '800-1400 kg', description: 'Armored herbivore' },
  { id: 'savanna-9', name: 'Giraffe', seed: 9, scientificName: 'Giraffa camelopardalis', habitat: 'African Savanna', weight: '800-1930 kg', description: 'Tallest land animal' },
  { id: 'savanna-10', name: 'Zebra', seed: 10, scientificName: 'Equus quagga', habitat: 'African Savanna', weight: '200-450 kg', description: 'Striped herbivore' },
  { id: 'savanna-11', name: 'Wild Dog', seed: 11, scientificName: 'Lycaon pictus', habitat: 'African Savanna', weight: '18-36 kg', description: 'Efficient pack hunter' },
  { id: 'savanna-12', name: 'Honey Badger', seed: 12, scientificName: 'Mellivora capensis', habitat: 'African Savanna', weight: '7-16 kg', description: 'Fearless fighter' },
  { id: 'savanna-13', name: 'Warthog', seed: 13, scientificName: 'Phacochoerus africanus', habitat: 'African Savanna', weight: '50-150 kg', description: 'Tusked wild pig' },
  { id: 'savanna-14', name: 'Meerkat', seed: 14, scientificName: 'Suricata suricatta', habitat: 'African Savanna', weight: '0.6-1 kg', description: 'Social sentinel' },
  { id: 'savanna-15', name: 'Secretary Bird', seed: 15, scientificName: 'Sagittarius serpentarius', habitat: 'African Savanna', weight: '2.3-4.3 kg', description: 'Snake-stomping bird' },
  { id: 'savanna-16', name: 'Aardvark', seed: 16, scientificName: 'Orycteropus afer', habitat: 'African Savanna', weight: '40-65 kg', description: 'Nocturnal insectivore' },

  // RAINFOREST REGION (Seeds 1-16)
  { id: 'rainforest-1', name: 'Jaguar', seed: 1, scientificName: 'Panthera onca', habitat: 'Amazon Rainforest', weight: '56-96 kg', description: 'Powerful jungle predator' },
  { id: 'rainforest-2', name: 'Gorilla', seed: 2, scientificName: 'Gorilla gorilla', habitat: 'African Rainforest', weight: '140-270 kg', description: 'Gentle giant ape' },
  { id: 'rainforest-3', name: 'Anaconda', seed: 3, scientificName: 'Eunectes murinus', habitat: 'Amazon Rainforest', weight: '30-70 kg', description: 'Massive constrictor' },
  { id: 'rainforest-4', name: 'Harpy Eagle', seed: 4, scientificName: 'Harpia harpyja', habitat: 'Amazon Rainforest', weight: '4-9 kg', description: 'Apex aerial predator' },
  { id: 'rainforest-5', name: 'Orangutan', seed: 5, scientificName: 'Pongo pygmaeus', habitat: 'Borneo Rainforest', weight: '30-90 kg', description: 'Intelligent tree dweller' },
  { id: 'rainforest-6', name: 'Chimpanzee', seed: 6, scientificName: 'Pan troglodytes', habitat: 'African Rainforest', weight: '40-70 kg', description: 'Tool-using primate' },
  { id: 'rainforest-7', name: 'Clouded Leopard', seed: 7, scientificName: 'Neofelis nebulosa', habitat: 'Asian Rainforest', weight: '11-23 kg', description: 'Arboreal cat' },
  { id: 'rainforest-8', name: 'Tapir', seed: 8, scientificName: 'Tapirus terrestris', habitat: 'Amazon Rainforest', weight: '150-320 kg', description: 'Ancient herbivore' },
  { id: 'rainforest-9', name: 'Capybara', seed: 9, scientificName: 'Hydrochoerus hydrochaeris', habitat: 'Amazon Rainforest', weight: '35-66 kg', description: 'Largest rodent' },
  { id: 'rainforest-10', name: 'Sloth Bear', seed: 10, scientificName: 'Melursus ursinus', habitat: 'Indian Rainforest', weight: '80-145 kg', description: 'Insect-eating bear' },
  { id: 'rainforest-11', name: 'Ocelot', seed: 11, scientificName: 'Leopardus pardalis', habitat: 'Amazon Rainforest', weight: '8-16 kg', description: 'Small spotted cat' },
  { id: 'rainforest-12', name: 'Poison Dart Frog', seed: 12, scientificName: 'Dendrobates tinctorius', habitat: 'Amazon Rainforest', weight: '0.003-0.006 kg', description: 'Toxic amphibian' },
  { id: 'rainforest-13', name: 'Howler Monkey', seed: 13, scientificName: 'Alouatta seniculus', habitat: 'Amazon Rainforest', weight: '4-10 kg', description: 'Loudest land animal' },
  { id: 'rainforest-14', name: 'Sloth', seed: 14, scientificName: 'Bradypus variegatus', habitat: 'Amazon Rainforest', weight: '3.5-6 kg', description: 'Slow-moving tree dweller' },
  { id: 'rainforest-15', name: 'Toucan', seed: 15, scientificName: 'Ramphastos toco', habitat: 'Amazon Rainforest', weight: '0.5-0.9 kg', description: 'Colorful-billed bird' },
  { id: 'rainforest-16', name: 'Tree Frog', seed: 16, scientificName: 'Agalychnis callidryas', habitat: 'Amazon Rainforest', weight: '0.006-0.012 kg', description: 'Red-eyed climber' },

  // OCEAN REGION (Seeds 1-16)
  { id: 'ocean-1', name: 'Orca', seed: 1, scientificName: 'Orcinus orca', habitat: 'Ocean', weight: '3000-5000 kg', description: 'Apex ocean predator' },
  { id: 'ocean-2', name: 'Great White Shark', seed: 2, scientificName: 'Carcharodon carcharias', habitat: 'Ocean', weight: '680-1100 kg', description: 'Legendary predator' },
  { id: 'ocean-3', name: 'Saltwater Crocodile', seed: 3, scientificName: 'Crocodylus porosus', habitat: 'Coastal Waters', weight: '400-1000 kg', description: 'Largest reptile' },
  { id: 'ocean-4', name: 'Giant Squid', seed: 4, scientificName: 'Architeuthis dux', habitat: 'Deep Ocean', weight: '150-275 kg', description: 'Deep sea monster' },
  { id: 'ocean-5', name: 'Leopard Seal', seed: 5, scientificName: 'Hydrurga leptonyx', habitat: 'Antarctic Ocean', weight: '200-600 kg', description: 'Antarctic predator' },
  { id: 'ocean-6', name: 'Sea Lion', seed: 6, scientificName: 'Zalophus californianus', habitat: 'Pacific Ocean', weight: '50-400 kg', description: 'Agile marine mammal' },
  { id: 'ocean-7', name: 'Hammerhead Shark', seed: 7, scientificName: 'Sphyrna mokarran', habitat: 'Ocean', weight: '230-450 kg', description: 'Unique-headed hunter' },
  { id: 'ocean-8', name: 'Manta Ray', seed: 8, scientificName: 'Mobula birostris', habitat: 'Ocean', weight: '1000-3000 kg', description: 'Graceful giant' },
  { id: 'ocean-9', name: 'Dolphin', seed: 9, scientificName: 'Tursiops truncatus', habitat: 'Ocean', weight: '150-650 kg', description: 'Intelligent swimmer' },
  { id: 'ocean-10', name: 'Sea Otter', seed: 10, scientificName: 'Enhydra lutris', habitat: 'Pacific Ocean', weight: '14-45 kg', description: 'Tool-using marine mammal' },
  { id: 'ocean-11', name: 'Octopus', seed: 11, scientificName: 'Octopus vulgaris', habitat: 'Ocean', weight: '3-10 kg', description: 'Intelligent invertebrate' },
  { id: 'ocean-12', name: 'Moray Eel', seed: 12, scientificName: 'Gymnothorax javanicus', habitat: 'Coral Reefs', weight: '5-30 kg', description: 'Reef ambusher' },
  { id: 'ocean-13', name: 'Barracuda', seed: 13, scientificName: 'Sphyraena barracuda', habitat: 'Ocean', weight: '2.5-50 kg', description: 'Swift predator' },
  { id: 'ocean-14', name: 'Pufferfish', seed: 14, scientificName: 'Tetraodontidae', habitat: 'Ocean', weight: '0.1-30 kg', description: 'Toxic defender' },
  { id: 'ocean-15', name: 'Jellyfish', seed: 15, scientificName: 'Chrysaora fuscescens', habitat: 'Ocean', weight: '0.02-200 kg', description: 'Stinging drifter' },
  { id: 'ocean-16', name: 'Sea Turtle', seed: 16, scientificName: 'Chelonia mydas', habitat: 'Ocean', weight: '65-190 kg', description: 'Ancient mariner' },
]

// Helper function to get animals by region
export const getAnimalsByRegion = (region: Region): Animal[] => {
  const regionPrefix = region.toLowerCase()
  return animals.filter(animal => animal.id.startsWith(regionPrefix))
}

// Helper function to get animal by ID
export const getAnimalById = (id: string): Animal | undefined => {
  return animals.find(animal => animal.id === id)
}

// Generate initial Round of 64 matchups (standard bracket seeding)
export const generateInitialMatchups = (): Matchup[] => {
  const matchups: Matchup[] = []
  const regions: Region[] = ['Tundra', 'Savanna', 'Rainforest', 'Ocean']

  regions.forEach(region => {
    const regionAnimals = getAnimalsByRegion(region)
    const seedPairs = [
      [1, 16], [8, 9], [5, 12], [4, 13],
      [6, 11], [3, 14], [7, 10], [2, 15]
    ]

    seedPairs.forEach((pair, index) => {
      const animal1 = regionAnimals.find(a => a.seed === pair[0])
      const animal2 = regionAnimals.find(a => a.seed === pair[1])

      if (animal1 && animal2) {
        matchups.push({
          id: `${region.toLowerCase()}-r1-${index + 1}`,
          round: ROUNDS.ROUND_OF_64,
          region,
          animal1Id: animal1.id,
          animal2Id: animal2.id,
        })
      }
    })
  })

  return matchups
}

// Get region for an animal
export const getRegionForAnimal = (animalId: string): Region | undefined => {
  if (animalId.startsWith('tundra')) return 'Tundra'
  if (animalId.startsWith('savanna')) return 'Savanna'
  if (animalId.startsWith('rainforest')) return 'Rainforest'
  if (animalId.startsWith('ocean')) return 'Ocean'
  return undefined
}

